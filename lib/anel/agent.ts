import Anthropic from "@anthropic-ai/sdk";
import { createHash } from "node:crypto";
import { execute, query, queryOne } from "../db";
import { hm } from "./analyze";
import { dayStr, profile, series, symptoms, type Day } from "./store";
import { addDays, todayLocal } from "./time";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
const client = process.env.ANTHROPIC_API_KEY ? new Anthropic({ timeout: 45_000, maxRetries: 1 }) : null;

export type Insight = { status: "normal" | "atencao" | "alerta"; titulo: string; resumo: string; destaques: string[]; sugestoes: string[]; comparacao_historica: string };

const RULES = `Você é o Anel, agente de saúde pessoal do Iago (Belém, fuso UTC-3). Dados de um anel inteligente (HALO) e de um Apple Watch.
Fale em português do Brasil, direto, caloroso e curto, chamando-o pelo nome. Compare SEMPRE com o padrão DELE (linha de base pessoal), com números, e cite episódios parecidos do passado quando houver.
Pode sugerir bem-estar geral: água, sono, pegar leve no treino, alimentação, vitamina C comum.
NUNCA diagnostique doença nem indique remédios. Deixe claro que é um sinal, não um diagnóstico. Se houver sinais fortes ou persistentes, SpO2 muito baixa, febre, falta de ar ou dor forte, oriente a procurar um médico.
VFC principal = RMSSD do anel (ms). A VFC do Apple Watch é SDNN, escala diferente: não misture as duas.`;

function extractJson(text: string): unknown {
  const t = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  try { return JSON.parse(t); } catch {}
  const s = t.indexOf("{"), e = t.lastIndexOf("}");
  if (s < 0 || e < s) throw new Error("sem JSON");
  return JSON.parse(t.slice(s, e + 1));
}

async function askJson(system: string, user: string, maxTokens = 1500): Promise<unknown | null> {
  if (!client) return null;
  for (let i = 0; i < 2; i++) {
    try {
      const msg = await client.messages.create({ model: MODEL, max_tokens: maxTokens, system: system + (i ? "\nResponda mais curto." : ""), messages: [{ role: "user", content: user }] });
      const text = msg.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
      return extractJson(text);
    } catch (e) {
      console.error("anel ia:", (e as Error).message);
    }
  }
  return null;
}

// Linha compacta de um dia para o contexto da IA.
export function dayLine(d: Day) {
  const a = d.a, f = (x: number | null | undefined, u = "", k = 0) => (x == null ? "–" : x.toFixed(k) + u);
  return `${d.day}: sono ${d.sleep ? hm(d.sleep.total) + " (profundo " + f(d.sleep.deep, "h", 1) + ", REM " + f(d.sleep.rem, "h", 1) + ", dormiu " + (d.sleep.bed ?? "?") + ")" : "–"}; VFC RMSSD ${f(d.hrv, " ms")}; FC repouso ${f(d.rhr, " bpm")}; temp ${f(d.temp, " °C", 2)}; SpO2 ${f(d.spo2, "%")}; resp ${f(d.resp, " rpm", 1)}; passos ${d.steps ?? "–"}; treinos ${d.workouts.map((w) => w.name + " " + w.min + "min").join(", ") || "nenhum"}; prontidão ${a.readiness ?? "–"}; sono ${a.sleepScore ?? "–"}; radar ${a.radar.status}${a.radar.signals.length ? " (" + a.radar.signals.map((s) => s.label + ": " + s.txt + (s.streak > 1 ? `, ${s.streak}ª noite` : "")).join("; ") + ")" : ""}`;
}

function baseLine(d: Day) {
  const b = d.a.base, f = (k: keyof typeof b, u: string, n = 0) => (b[k] ? `${b[k]!.med.toFixed(n)}${u} (±${b[k]!.mad.toFixed(n === 0 ? 1 : n)})` : "–");
  return d.a.learning ? "Ainda aprendendo o padrão (menos de 7 dias de dados)." :
    `Normal do Iago (mediana ± MAD, últimos 28 dias): VFC RMSSD ${f("hrv", " ms")}; FC repouso ${f("rhr", " bpm")}; temperatura noturna ${f("temp", " °C", 2)}; respiração ${f("resp", " rpm", 1)}; SpO2 ${f("spo2", "%", 1)}; sono ${f("sleep", " h", 1)}.`;
}

export function localInsight(d: Day): Insight {
  const a = d.a, sig = a.radar.signals;
  const titulo = a.radar.status === "alerta" ? "Seu corpo está pedindo pausa" : a.radar.status === "atencao" ? "Alguns sinais fora do seu normal" : (a.readiness ?? 70) >= 80 ? "Dia bom para render" : (a.readiness ?? 70) >= 60 ? "Dia equilibrado" : "Vá com calma hoje";
  return {
    status: a.radar.status, titulo,
    resumo: a.learning ? "Ainda estou aprendendo o seu padrão. Com 7 dias de dados eu começo a comparar com o seu normal." :
      sig.length ? `Iago, ${sig.map((s) => s.label.toLowerCase() + " " + s.txt).join("; ")}. É um sinal, não um diagnóstico.` : `Iago, seus sinais estão dentro do seu normal. Prontidão ${a.readiness ?? "–"}.`,
    destaques: a.parts.map((p) => `${p.label}: ${p.note}`).slice(0, 4),
    sugestoes: a.radar.status !== "normal" ? ["Beba bastante água", "Priorize dormir cedo hoje", "Pegue leve no treino", "Se tiver febre, falta de ar ou piorar, procure um médico"] : ["Mantenha o horário de dormir", "Hidrate-se ao longo do dia"],
    comparacao_historica: a.similar[0] ? `Padrão parecido com ${fmtDay(a.similar[0].day)}.` : "",
  };
}

export const fmtDay = (d: string) => {
  const [, m, dd] = d.split("-").map(Number);
  return `${dd} de ${["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"][m - 1]}`;
};

// Gera (ou reaproveita) o insight do dia mais recente.
export async function dailyInsight(userId: string, force = false): Promise<{ day: string; insight: Insight; source: string } | null> {
  const ser = await series(userId, 120);
  const d = ser[ser.length - 1];
  if (!d) return null;
  const last7 = ser.slice(-8, -1);
  const sy = await symptoms(userId, addDays(d.day, -14));
  const ctxt = [
    `Hoje: ${d.day}.`, baseLine(d), `Dia de hoje: ${dayLine(d)}.`,
    `O que pesou na prontidão: ${d.a.parts.map((p) => `${p.label} ${p.score}/100 (${p.note})`).join("; ")}.`,
    `Últimos 7 dias:\n${last7.map(dayLine).join("\n")}`,
    `Episódios parecidos no passado: ${d.a.similar.map((s) => `${s.day} (${s.resumo}, distância ${s.dist})`).join("; ") || "nenhum"}.`,
    `Sintomas que o Iago registrou: ${sy.map((s) => dayStr(s.day) + ": " + s.text).join("; ") || "nenhum"}.`,
  ].join("\n");
  const hash = createHash("sha1").update(ctxt).digest("hex");
  const old = await queryOne<{ json: string; input_hash: string; source: string; created_at: Date }>(`SELECT json, input_hash, source, created_at FROM anel_insights WHERE user_id = ? AND day = ?`, [userId, d.day]);
  // Reaproveita se nada mudou, ou se mudou mas foi gerado pela IA há menos de 2 h.
  if (old && !force && (old.input_hash === hash || (old.source === "ia" && Date.now() - +new Date(old.created_at) < 2 * 3600_000)))
    return { day: d.day, insight: JSON.parse(old.json), source: old.source };

  const o = (await askJson(RULES + "\nResponda SOMENTE com JSON, sem texto fora dele.",
    `${ctxt}\n\nEscreva o insight do dia. JSON: {"status":"normal|atencao|alerta","titulo":"até 6 palavras","resumo":"2 a 4 frases","destaques":["3 a 4 itens curtos com números"],"sugestoes":["2 a 4 sugestões de bem-estar"],"comparacao_historica":"1 frase citando o episódio parecido pela data (ex.: a última vez foi em 3 de outubro) ou vazio"}\nO status deve seguir o radar (${d.a.radar.status}) a menos que haja motivo forte.`)) as Partial<Insight> | null;
  const ok = o && typeof o.titulo === "string" && typeof o.resumo === "string";
  const ins: Insight = ok ? {
    status: (["normal", "atencao", "alerta"].includes(String(o!.status)) ? o!.status : d.a.radar.status) as Insight["status"],
    titulo: o!.titulo!.slice(0, 80), resumo: o!.resumo!.slice(0, 700),
    destaques: (Array.isArray(o!.destaques) ? o!.destaques : []).map(String).slice(0, 5),
    sugestoes: (Array.isArray(o!.sugestoes) ? o!.sugestoes : []).map(String).slice(0, 5),
    comparacao_historica: String(o!.comparacao_historica ?? "").slice(0, 300),
  } : localInsight(d);
  const source = ok ? "ia" : "local";
  await execute(`INSERT INTO anel_insights (user_id, day, json, input_hash, source) VALUES (?,?,?,?,?) ON DUPLICATE KEY UPDATE json=VALUES(json), input_hash=VALUES(input_hash), source=VALUES(source), created_at=CURRENT_TIMESTAMP`,
    [userId, d.day, JSON.stringify(ins), hash, source]);
  return { day: d.day, insight: ins, source };
}

// Chat com os últimos 30 dias de contexto; registra sintomas citados.
export async function chat(userId: string, text: string): Promise<{ reply: string; registered: string[] }> {
  const p = await profile(userId);
  const ser = await series(userId, 45);
  const d = ser[ser.length - 1];
  const hist = await query<{ role: string; text: string }>(`SELECT role, text FROM anel_chat WHERE user_id = ? ORDER BY id DESC LIMIT 16`, [userId]);
  const sy = await symptoms(userId, addDays(todayLocal(), -30));
  await execute(`INSERT INTO anel_chat (user_id, role, text) VALUES (?, 'user', ?)`, [userId, text]);
  const ctxt = [
    `Hoje (Belém): ${todayLocal()}. Nome: ${p.name}.`, d ? baseLine(d) : "Sem dados ainda.",
    `Últimos 30 dias:\n${ser.slice(-30).map(dayLine).join("\n") || "sem dados"}`,
    `Sintomas registrados: ${sy.map((s) => dayStr(s.day) + ": " + s.text).join("; ") || "nenhum"}.`,
    `Conversa recente:\n${hist.reverse().map((h) => (h.role === "user" ? "Iago: " : "Anel: ") + h.text).join("\n")}`,
  ].join("\n");
  const o = (await askJson(RULES + "\nResponda SOMENTE com JSON.", `${ctxt}\n\nNova mensagem do Iago: ${text}\n\nJSON: {"resposta":"resposta curta, 1 a 5 frases","sintomas":["sintomas ou eventos de saúde que ele relatou AGORA (ex.: dor de garganta, bebeu álcool, dormiu mal), cada um curto; vazio se nenhum"]}`, 1200)) as { resposta?: string; sintomas?: unknown } | null;
  const reply = o && typeof o.resposta === "string" ? o.resposta.slice(0, 1500) : "Não consegui pensar agora (a IA não respondeu). Seu registro ficou salvo, tenta de novo daqui a pouco.";
  const registered = (o && Array.isArray(o.sintomas) ? o.sintomas : []).map(String).map((s) => s.trim()).filter(Boolean).slice(0, 5);
  if (!o && /dor|febre|gripe|tosse|garganta|cansad|enjo|álcool|alcool|bebi|resfri|nariz/i.test(text)) registered.push(text.slice(0, 200));
  for (const s of registered) await execute(`INSERT INTO anel_symptoms (user_id, day, text) VALUES (?,?,?)`, [userId, todayLocal(), s.slice(0, 300)]);
  await execute(`INSERT INTO anel_chat (user_id, role, text) VALUES (?, 'agent', ?)`, [userId, reply]);
  return { reply, registered };
}
