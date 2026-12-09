"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "../auth";
import { execute, query, queryOne, transaction } from "../db";
import { quote, toBRL } from "../fx";
import { newId, token } from "../ids";
import { assertTripAccess } from "../repo";
import type { Currency } from "@/lib/types";
import type { FormState } from "./auth";

const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);

// ---------- pessoas e convites ----------

export async function addMember(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  await assertTripAccess(tripId, { organizer: true });
  const nickname = str(f, "nickname", 40);
  if (!nickname) return { error: "Diga o nome ou apelido." };
  const pos = await queryOne<{ p: number }>(`SELECT COALESCE(MAX(position), 0) + 1 AS p FROM trip_members WHERE trip_id = ?`, [tripId]);
  await execute(`INSERT INTO trip_members (id, trip_id, nickname, position) VALUES (?,?,?,?)`, [newId(), tripId, nickname, pos?.p ?? 1]);
  refresh();
  return { ok: `${nickname} entrou no grupo.` };
}

export async function removeMember(tripId: string, memberId: string) {
  await assertTripAccess(tripId, { organizer: true });
  const m = await queryOne<{ role: string }>(`SELECT role FROM trip_members WHERE id = ? AND trip_id = ?`, [memberId, tripId]);
  if (!m || m.role === "organizer") return;
  const used = await queryOne<{ n: number }>(
    `SELECT (SELECT COUNT(*) FROM expenses WHERE payer_member_id = ?) + (SELECT COUNT(*) FROM settlements WHERE from_member_id = ? OR to_member_id = ?) AS n`,
    [memberId, memberId, memberId],
  );
  if (Number(used?.n) > 0) throw new Error("Essa pessoa tem gastos no grupo; acerte ou apague os gastos antes.");
  await execute(`DELETE FROM trip_members WHERE id = ? AND trip_id = ?`, [memberId, tripId]);
  refresh();
}

/** Link de convite (vale 14 dias). Com memberId, quem aceitar assume aquela pessoa (ex.: "Mãe"). */
export async function createInvite(tripId: string, memberId?: string | null) {
  const { user } = await assertTripAccess(tripId, { organizer: true });
  const t = token(12);
  await execute(
    `INSERT INTO trip_invites (token, trip_id, member_id, created_by, expires_at) VALUES (?,?,?,?, UTC_TIMESTAMP() + INTERVAL 14 DAY)`,
    [t, tripId, memberId ?? null, user.id],
  );
  return `/convite/${t}`;
}

export async function acceptInvite(inviteToken: string) {
  const user = await requireUser(`/convite/${inviteToken}`);
  const inv = await queryOne<{ trip_id: string; member_id: string | null }>(
    `SELECT trip_id, member_id FROM trip_invites WHERE token = ? AND expires_at > UTC_TIMESTAMP()`,
    [inviteToken],
  );
  if (!inv) throw new Error("Convite expirado ou inválido.");
  const already = await queryOne(`SELECT id FROM trip_members WHERE trip_id = ? AND user_id = ?`, [inv.trip_id, user.id]);
  if (!already) {
    await transaction(async (conn) => {
      const target = inv.member_id
        ? await queryOne<{ id: string; user_id: string | null }>(`SELECT id, user_id FROM trip_members WHERE id = ? AND trip_id = ?`, [inv.member_id, inv.trip_id], conn)
        : null;
      if (target && !target.user_id) {
        await execute(`UPDATE trip_members SET user_id = ? WHERE id = ?`, [user.id, target.id], conn);
        await execute(`DELETE FROM trip_invites WHERE token = ?`, [inviteToken], conn); // convite pessoal: uso único
      } else {
        const pos = await queryOne<{ p: number }>(`SELECT COALESCE(MAX(position), 0) + 1 AS p FROM trip_members WHERE trip_id = ?`, [inv.trip_id], conn);
        await execute(`INSERT INTO trip_members (id, trip_id, user_id, nickname, position) VALUES (?,?,?,?,?)`,
          [newId(), inv.trip_id, user.id, user.name.split(" ")[0].slice(0, 40), pos?.p ?? 1], conn);
      }
    });
  }
  redirect(`/viagem/${inv.trip_id}/grupo`);
}

// ---------- votação ----------

export async function createPoll(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  const { trip } = await assertTripAccess(tripId);
  const question = str(f, "question", 200);
  const options = String(f.get("options") ?? "")
    .split(/\n|,/)
    .map((s) => s.trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, 8);
  if (!question) return { error: "Qual é a pergunta?" };
  if (options.length < 2) return { error: "Dê pelo menos duas opções (uma por linha)." };
  const id = newId();
  await transaction(async (conn) => {
    await execute(`INSERT INTO polls (id, trip_id, question, created_by) VALUES (?,?,?,?)`, [id, tripId, question, trip.my_member_id], conn);
    for (const [i, label] of options.entries())
      await execute(`INSERT INTO poll_options (id, poll_id, label, position) VALUES (?,?,?,?)`, [newId(), id, label, i], conn);
  });
  refresh();
  return { ok: "Votação criada." };
}

/** Um voto por pessoa. optionId null tira o voto. asMemberId: quem organiza pode votar por quem não tem conta. */
export async function vote(tripId: string, pollId: string, optionId: string | null, asMemberId?: string) {
  const { trip } = await assertTripAccess(tripId);
  let memberId = trip.my_member_id;
  if (asMemberId && asMemberId !== memberId) {
    if (trip.my_role !== "organizer") throw new Error("Só quem organiza pode votar por outra pessoa.");
    const m = await queryOne<{ user_id: string | null }>(`SELECT user_id FROM trip_members WHERE id = ? AND trip_id = ?`, [asMemberId, tripId]);
    if (!m || m.user_id) throw new Error("Essa pessoa vota pela própria conta.");
    memberId = asMemberId;
  }
  const poll = await queryOne<{ closed: number }>(`SELECT closed FROM polls WHERE id = ? AND trip_id = ?`, [pollId, tripId]);
  if (!poll || poll.closed) return;
  if (!optionId) {
    await execute(`DELETE FROM votes WHERE poll_id = ? AND member_id = ?`, [pollId, memberId]);
  } else {
    const ok = await queryOne(`SELECT id FROM poll_options WHERE id = ? AND poll_id = ?`, [optionId, pollId]);
    if (!ok) return;
    await execute(
      `INSERT INTO votes (poll_id, member_id, option_id) VALUES (?,?,?) ON DUPLICATE KEY UPDATE option_id = VALUES(option_id), created_at = CURRENT_TIMESTAMP`,
      [pollId, memberId, optionId],
    );
  }
  refresh();
}

export async function closePoll(tripId: string, pollId: string, remove = false) {
  await assertTripAccess(tripId, { organizer: true });
  if (remove) await execute(`DELETE FROM polls WHERE id = ? AND trip_id = ?`, [pollId, tripId]);
  else await execute(`UPDATE polls SET closed = 1 WHERE id = ? AND trip_id = ?`, [pollId, tripId]);
  refresh();
}

// ---------- gastos ----------

export async function addExpense(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  await assertTripAccess(tripId);
  const description = str(f, "description", 160);
  const raw = str(f, "amount", 30).replace(/[^\d,.-]/g, "");
  const amount = Math.round(Number(raw.includes(",") ? raw.replace(/\./g, "").replace(",", ".") : raw) * 100);
  const currency = (["BRL", "USD", "EUR"].includes(str(f, "currency")) ? str(f, "currency") : "BRL") as Currency;
  const payer = str(f, "payer", 36);
  const split = f.getAll("split").map(String);
  if (!description) return { error: "Diga com o que foi o gasto." };
  if (!Number.isFinite(amount) || amount <= 0) return { error: "Valor inválido." };
  const members = (await query<{ id: string }>(`SELECT id FROM trip_members WHERE trip_id = ?`, [tripId])).map((m) => m.id);
  if (!members.includes(payer)) return { error: "Quem pagou?" };
  const splitIds = split.filter((s) => members.includes(s));
  if (splitIds.length === 0) return { error: "Escolha quem divide." };
  let amountBrl = amount;
  if (currency !== "BRL") {
    const q = await quote(currency);
    if (!q) return { error: "Sem cotação agora; lance em reais." };
    amountBrl = toBRL(amount, q.rate);
  }
  await execute(
    `INSERT INTO expenses (id, trip_id, payer_member_id, amount, currency, amount_brl, description, split_member_ids) VALUES (?,?,?,?,?,?,?,?)`,
    [newId(), tripId, payer, amount, currency, amountBrl, description, splitIds.length === members.length ? null : JSON.stringify(splitIds)],
  );
  refresh();
  return { ok: "Gasto lançado." };
}

export async function deleteExpense(tripId: string, id: string) {
  await assertTripAccess(tripId);
  await execute(`DELETE FROM expenses WHERE id = ? AND trip_id = ?`, [id, tripId]);
  refresh();
}

/** Registra que `from` pagou `to` (acerto de contas). */
export async function settle(tripId: string, fromId: string, toId: string, amount: number) {
  await assertTripAccess(tripId);
  const ids = (await query<{ id: string }>(`SELECT id FROM trip_members WHERE trip_id = ?`, [tripId])).map((m) => m.id);
  if (!ids.includes(fromId) || !ids.includes(toId) || !(amount > 0)) throw new Error("Acerto inválido.");
  await execute(`INSERT INTO settlements (id, trip_id, from_member_id, to_member_id, amount) VALUES (?,?,?,?,?)`,
    [newId(), tripId, fromId, toId, Math.round(amount)]);
  refresh();
}
