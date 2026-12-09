"use server";

import { refresh } from "next/cache";
import type { AiAction, AiMessageView, AiProposal } from "@/lib/types";
import { aiErrorMessage, hasAi } from "../claude";
import { execute, query, queryOne } from "../db";
import { newId } from "../ids";
import { assertTripAccess } from "../repo";
import { askRota } from "../rota-ai";
import { applyAction } from "../trip-ops";

export async function sendToRota(tripId: string, form: FormData): Promise<{ error?: string; messages?: AiMessageView[] }> {
  const { user, trip } = await assertTripAccess(tripId);
  const text = String(form.get("text") ?? "").trim().slice(0, 2000);
  const file = form.get("image");
  let image: { data: string; media_type: "image/jpeg" | "image/png" | "image/webp" } | undefined;
  if (file instanceof File && file.size > 0) {
    if (file.size > 3.5 * 1024 * 1024) return { error: "Foto grande demais." };
    const mt = file.type as "image/jpeg" | "image/png" | "image/webp";
    if (!["image/jpeg", "image/png", "image/webp"].includes(mt)) return { error: "Envie uma foto JPG ou PNG." };
    image = { data: Buffer.from(await file.arrayBuffer()).toString("base64"), media_type: mt };
  }
  if (!text && !image) return { error: "Escreva uma pergunta." };
  if (!hasAi()) return { error: "A Rota IA ainda não foi ligada: falta a chave ANTHROPIC_API_KEY no servidor." };

  const history = await query<{ role: "user" | "assistant"; content: string; action_json: string | null; action_status: string | null }>(
    `SELECT role, content, action_json, action_status FROM ai_messages WHERE user_id = ? AND trip_id = ? ORDER BY created_at DESC LIMIT 16`,
    [user.id, tripId],
  );
  const past = history.reverse().map((m) => {
    let content = m.content;
    if (m.action_json) {
      const p = JSON.parse(m.action_json) as AiProposal;
      content += `\n[Proposta: ${p.summary} — ${m.action_status === "applied" ? "aplicada pela pessoa" : m.action_status === "dismissed" ? "recusada" : "ainda não aplicada"}]`;
    }
    return { role: m.role, content };
  });
  // a API exige alternância user/assistant começando por user
  while (past.length && past[0].role !== "user") past.shift();

  try {
    const turn = await askRota({ trip, user, history: past, text: text || "O que diz esta foto?", image });
    const at = (ms: number) => new Date(ms).toISOString().replace("T", " ").replace("Z", "");
    const now = Date.now();
    await execute(`INSERT INTO ai_messages (id, trip_id, user_id, role, content, created_at) VALUES (?,?,?, 'user', ?, ?)`,
      [newId(), tripId, user.id, (image ? "📷 " : "") + (text || "O que diz esta foto?"), at(now)]);
    await execute(
      `INSERT INTO ai_messages (id, trip_id, user_id, role, content, action_json, action_status, created_at) VALUES (?,?,?, 'assistant', ?, ?, ?, ?)`,
      [newId(), tripId, user.id, turn.text, turn.proposal ? JSON.stringify(turn.proposal) : null, turn.proposal ? "proposed" : null, at(now + 1)],
    );
    refresh();
    return {};
  } catch (e) {
    console.error("[rota-ia]", e);
    return { error: aiErrorMessage(e) };
  }
}

async function loadProposal(messageId: string) {
  const row = await queryOne<{ trip_id: string; action_json: string | null; action_status: string | null; user_id: string }>(
    `SELECT trip_id, action_json, action_status, user_id FROM ai_messages WHERE id = ?`,
    [messageId],
  );
  if (!row?.action_json) throw new Error("Proposta não encontrada.");
  const { user } = await assertTripAccess(row.trip_id);
  if (row.user_id !== user.id) throw new Error("Proposta não encontrada.");
  return { ...row, proposal: JSON.parse(row.action_json) as AiProposal };
}

export async function applyProposal(messageId: string): Promise<{ error?: string }> {
  try {
    const row = await loadProposal(messageId);
    if (row.action_status === "applied") return {};
    const action: AiAction = { ...row.proposal.action, trip_id: row.trip_id } as AiAction; // nunca confie no trip_id salvo
    await applyAction(action);
    await execute(`UPDATE ai_messages SET action_status = 'applied' WHERE id = ?`, [messageId]);
    refresh();
    return {};
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Não deu para aplicar." };
  }
}

export async function dismissProposal(messageId: string) {
  await loadProposal(messageId);
  await execute(`UPDATE ai_messages SET action_status = 'dismissed' WHERE id = ? AND action_status = 'proposed'`, [messageId]);
  refresh();
}

export async function clearChat(tripId: string) {
  const { user } = await assertTripAccess(tripId);
  await execute(`DELETE FROM ai_messages WHERE user_id = ? AND trip_id = ?`, [user.id, tripId]);
  refresh();
}
