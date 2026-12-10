import { createHash } from "node:crypto";
import * as webpush from "web-push";
import { execute, query, queryOne } from "./db";

// Notificações push (PWA): o jogo só anda quando está aberto, então o servidor avisa do que ficou
// esperando no último save (mensagens, convites, crise, proposta) depois que o jogador fecha o jogo.

const IDLE_MS = 2 * 3600_000; // só avisa se o save está parado há 2 horas (jogo fechado)
const GAP_MS = 20 * 3600_000; // no máximo um aviso a cada 20 horas por aparelho

let vapid: { publicKey: string; privateKey: string } | null = null;

export async function getVapid() {
  if (vapid) return vapid;
  const row = await queryOne<{ v: string }>(`SELECT v FROM dq_kv WHERE k = 'vapid'`);
  if (row) vapid = JSON.parse(row.v);
  else {
    const k = webpush.generateVAPIDKeys();
    await execute(`INSERT IGNORE INTO dq_kv (k, v) VALUES ('vapid', ?)`, [JSON.stringify(k)]);
    const again = await queryOne<{ v: string }>(`SELECT v FROM dq_kv WHERE k = 'vapid'`);
    vapid = again ? JSON.parse(again.v) : k;
  }
  webpush.setVapidDetails("https://rota.bylab21.com", vapid!.publicKey, vapid!.privateKey);
  return vapid!;
}

export const subId = (endpoint: string) => createHash("sha256").update(endpoint).digest("hex");

const NAMES: Record<string, string> = { iago: "Iago", mae: "Mãe", pai: "Pai", helena: "Helena", victor: "Victor", carla: "Carla" };

type Save = {
  D: number;
  unread?: Record<string, number>;
  th?: Record<string, { f: string; t: string }[]>;
  inv?: { dl?: number }[];
  crisis?: { t: string; until: number } | null;
  iask?: { msgs?: string[] } | null;
  tprop?: { n: string; co: string; dn: number } | null;
  dyn?: { id?: string; n?: string }[];
};

// O que mostrar, a partir do save. Devolve null se não há nada esperando.
export function messageFor(x: Save): { title: string; body: string } | null {
  const cut = (t: string, n = 110) => (t.length > n ? t.slice(0, n - 1) + "…" : t);
  if (x.crisis) return { title: `Crise: ${cut(x.crisis.t, 60)}`, body: `O prazo está correndo (${Math.max(0, x.crisis.until - x.D)} dias no jogo). Abra para mandar um plano.` };
  if (x.iask && x.iask.msgs?.length) return { title: "O Iago quer falar com você", body: cut(x.iask.msgs[0]) };
  if (x.tprop) return { title: "Proposta de turnê", body: `${x.tprop.n} (${x.tprop.co}) quer ${x.tprop.dn} datas com o Iago.` };
  const un = Object.entries(x.unread ?? {}).filter(([, n]) => n > 0);
  const inv = (x.inv ?? []).filter((i) => !i.dl || i.dl >= x.D).length;
  if (un.length) {
    const [cid] = un.sort((a, b) => (a[0] === "iago" ? -1 : b[0] === "iago" ? 1 : b[1] - a[1]))[0];
    const th = x.th?.[cid] ?? [];
    const last = [...th].reverse().find((m) => m.f !== "m");
    const dyn = (x.dyn ?? []).find((d) => d.id === cid);
    const name = NAMES[cid] ?? dyn?.n ?? cid.charAt(0).toUpperCase() + cid.slice(1);
    const total = un.reduce((a, [, n]) => a + n, 0);
    return { title: name, body: (last ? cut(last.t) : "Mensagem nova") + (total > 1 ? ` · ${total} mensagens esperando` : "") + (inv ? ` · ${inv} convite${inv > 1 ? "s" : ""}` : "") };
  }
  if (inv) return { title: "Convites esperando", body: `${inv} convite${inv > 1 ? "s" : ""} para o Iago. Eles expiram.` };
  return null;
}

type Row = { id: string; user_id: string; sub: string; last_sent: number | string; last_save: number | string };

export async function pushTick(now = Date.now()) {
  if (!process.env.DB_USER) return { sent: 0 };
  await getVapid();
  const subs = await query<Row>(`SELECT id, user_id, sub, last_sent, last_save FROM dq_push`);
  let sent = 0;
  for (const s of subs) {
    const save = await queryOne<{ json: string; saved_at: number | string }>(
      `SELECT json, saved_at FROM dq_saves WHERE user_id = ? ORDER BY saved_at DESC LIMIT 1`,
      [s.user_id],
    );
    if (!save) continue;
    const at = Number(save.saved_at);
    if (now - at < IDLE_MS || Number(s.last_save) === at || now - Number(s.last_sent) < GAP_MS) continue;
    let msg = null;
    try {
      msg = messageFor(JSON.parse(save.json));
    } catch {}
    if (!msg) {
      await execute(`UPDATE dq_push SET last_save = ? WHERE id = ?`, [at, s.id]);
      continue;
    }
    try {
      await webpush.sendNotification(JSON.parse(s.sub), JSON.stringify({ ...msg, url: "/" }), { TTL: 86400 });
      await execute(`UPDATE dq_push SET last_save = ?, last_sent = ? WHERE id = ?`, [at, now, s.id]);
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await execute(`DELETE FROM dq_push WHERE id = ?`, [s.id]);
      else console.error("push falhou", code ?? "", (e as Error).message);
    }
  }
  return { sent };
}
