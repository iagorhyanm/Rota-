import { randomBytes } from "node:crypto";
import { gzipSync } from "node:zlib";
import { execute, pool, query, queryOne } from "../db";
import { analyze, type Analysis } from "./analyze";
import { buildDaily, DAILY_VERSION, type Daily, type Row, type WRow } from "./daily";
import type { Sample, Workout } from "./parse";
import { addDays, dayStart, fromSql, localDay, sqlTs, todayLocal } from "./time";

export type Prof = { user_id: string; name: string; ingest_token: string; last_sync: string | null };

export async function profile(userId: string): Promise<Prof> {
  let p = await queryOne<Prof>(`SELECT user_id, name, ingest_token, last_sync FROM anel_users WHERE user_id = ?`, [userId]);
  if (!p) {
    await execute(`INSERT IGNORE INTO anel_users (user_id, ingest_token) VALUES (?, ?)`, [userId, "anel_" + randomBytes(24).toString("base64url")]);
    p = (await queryOne<Prof>(`SELECT user_id, name, ingest_token, last_sync FROM anel_users WHERE user_id = ?`, [userId]))!;
  }
  return p;
}

export async function newToken(userId: string) {
  await profile(userId);
  const t = "anel_" + randomBytes(24).toString("base64url");
  await execute(`UPDATE anel_users SET ingest_token = ? WHERE user_id = ?`, [t, userId]);
  return t;
}

export async function userByToken(token: string): Promise<Prof | null> {
  if (!token || token.length < 20) return null;
  // Opcional: um INGEST_TOKEN fixo no servidor vale para a primeira conta do Anel.
  if (process.env.INGEST_TOKEN && process.env.INGEST_TOKEN.length >= 20 && token === process.env.INGEST_TOKEN)
    return queryOne<Prof>(`SELECT user_id, name, ingest_token, last_sync FROM anel_users ORDER BY created_at LIMIT 1`);
  return queryOne<Prof>(`SELECT user_id, name, ingest_token, last_sync FROM anel_users WHERE ingest_token = ?`, [token]);
}

export async function saveRaw(userId: string, text: string) {
  try {
    const gz = gzipSync(Buffer.from(text));
    await execute(`INSERT INTO anel_raw_ingest (user_id, received_at, bytes, body_gz) VALUES (?, UTC_TIMESTAMP(), ?, ?)`, [userId, text.length, gz]);
  } catch (e) {
    console.error("raw_ingest:", (e as Error).message);
  }
}

// Grava amostras e treinos de forma idempotente (chave: métrica + data + fonte).
export async function upsert(userId: string, samples: Sample[], workouts: Workout[]) {
  for (let i = 0; i < samples.length; i += 400) {
    const ch = samples.slice(i, i + 400);
    await execute(
      `INSERT INTO anel_samples (user_id, metric, ts, src, agg, v, vmin, vmax, extra) VALUES ${ch.map(() => "(?,?,?,?,?,?,?,?,?)").join(",")}
       ON DUPLICATE KEY UPDATE agg=VALUES(agg), v=VALUES(v), vmin=VALUES(vmin), vmax=VALUES(vmax), extra=VALUES(extra)`,
      ch.flatMap((s) => [userId, s.metric, sqlTs(s.ts), s.src, s.agg, s.v, s.vmin, s.vmax, s.extra ? JSON.stringify(s.extra) : null]),
    );
  }
  for (const w of workouts) {
    await execute(
      `INSERT INTO anel_workouts (user_id, start_ts, name, end_ts, src, duration_min, kcal, avg_hr, max_hr, extra) VALUES (?,?,?,?,?,?,?,?,?,?)
       ON DUPLICATE KEY UPDATE end_ts=VALUES(end_ts), src=VALUES(src), duration_min=VALUES(duration_min), kcal=VALUES(kcal), avg_hr=VALUES(avg_hr), max_hr=VALUES(max_hr), extra=VALUES(extra)`,
      [userId, sqlTs(w.start), w.name, sqlTs(w.end), w.src, w.duration_min, w.kcal, w.avg_hr, w.max_hr, JSON.stringify(w.extra)],
    );
  }
  await execute(`UPDATE anel_users SET last_sync = UTC_TIMESTAMP() WHERE user_id = ?`, [userId]);
}

// Recalcula os resumos diários de um intervalo de dias.
export async function recompute(userId: string, fromDay: string, toDay: string) {
  const lo = sqlTs(new Date(+dayStart(fromDay) - 30 * 3600_000)), hi = sqlTs(new Date(+dayStart(addDays(toDay, 1)) + 15 * 3600_000));
  const rows = (await query<{ metric: string; ts: Date; src: string; agg: number; v: number | null; vmin: number | null; vmax: number | null; extra: string | null }>(
    `SELECT metric, ts, src, agg, v, vmin, vmax, extra FROM anel_samples WHERE user_id = ? AND ts BETWEEN ? AND ?`, [userId, lo, hi],
  )).map<Row>((r) => ({ ...r, ts: fromSql(r.ts), extra: r.extra ? JSON.parse(r.extra) : null }));
  // vo2 máx: o último valor antes do intervalo também serve.
  const vo2 = await queryOne<{ ts: Date; v: number; src: string }>(`SELECT ts, v, src FROM anel_samples WHERE user_id = ? AND metric = 'vo2_max' AND ts < ? ORDER BY ts DESC LIMIT 1`, [userId, lo]);
  if (vo2) rows.push({ metric: "vo2_max", ts: fromSql(vo2.ts), src: vo2.src, agg: 1, v: vo2.v, vmin: null, vmax: null, extra: null });
  const wrows = (await query<{ start_ts: Date; end_ts: Date; name: string; src: string; duration_min: number; kcal: number; avg_hr: number; max_hr: number }>(
    `SELECT start_ts, end_ts, name, src, duration_min, kcal, avg_hr, max_hr FROM anel_workouts WHERE user_id = ? AND start_ts BETWEEN ? AND ?`, [userId, lo, hi],
  )).map<WRow>((w) => ({ ...w, start: fromSql(w.start_ts), end: fromSql(w.end_ts) }));

  for (let d = fromDay; d <= toDay; d = addDays(d, 1)) {
    const dl = buildDaily(d, rows, wrows);
    if (dl) await execute(`INSERT INTO anel_daily_metrics (user_id, day, json) VALUES (?,?,?) ON DUPLICATE KEY UPDATE json=VALUES(json)`, [userId, d, JSON.stringify(dl)]);
  }
}

export function affectedRange(samples: Sample[], workouts: Workout[]): [string, string] | null {
  const ds: string[] = [];
  for (const s of samples) {
    ds.push(localDay(s.ts));
    if (s.extra?.end) ds.push(localDay(new Date(String(s.extra.end))));
  }
  for (const w of workouts) ds.push(localDay(w.start));
  if (!ds.length) return null;
  ds.sort();
  const today = todayLocal();
  const end = addDays(ds[ds.length - 1], 1);
  return [addDays(ds[0], -1), end > today ? today : end];
}

export type Day = Daily & { a: Analysis };

export async function series(userId: string, days = 400): Promise<Day[]> {
  const rows = await query<{ day: string | Date; json: string }>(
    `SELECT day, json FROM anel_daily_metrics WHERE user_id = ? AND day >= ? ORDER BY day`, [userId, addDays(todayLocal(), -days)],
  );
  let ser: Daily[] = rows.map((r) => JSON.parse(r.json));
  // Cálculo mudou desde que esses dias foram gravados: recalcula uma vez e relê.
  const old = ser.filter((d) => (d.v ?? 1) < DAILY_VERSION);
  if (old.length) {
    await recompute(userId, old[0].day, old[old.length - 1].day);
    const again = await query<{ json: string }>(`SELECT json FROM anel_daily_metrics WHERE user_id = ? AND day >= ? ORDER BY day`, [userId, addDays(todayLocal(), -days)]);
    ser = again.map((r) => JSON.parse(r.json));
    // Dia que não se refez (sem amostras): marca a versão para não recalcular a cada abertura.
    for (const d of ser.filter((x) => (x.v ?? 1) < DAILY_VERSION)) {
      d.v = DAILY_VERSION;
      await execute(`UPDATE anel_daily_metrics SET json = ? WHERE user_id = ? AND day = ?`, [JSON.stringify(d), userId, d.day]);
    }
  }
  const an = analyze(ser);
  return ser.map((d) => ({ ...d, a: an.get(d.day)! }));
}

export async function symptoms(userId: string, since: string) {
  return query<{ day: string | Date; text: string }>(`SELECT day, text FROM anel_symptoms WHERE user_id = ? AND day >= ? ORDER BY day, id`, [userId, since]);
}

export const dayStr = (d: string | Date) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10));
export { pool };

// Última sincronização = quando o servidor recebeu o último envio (UTC, ISO 8601).
export async function lastSyncIso(userId: string): Promise<string | null> {
  const r = await queryOne<{ t: string | null }>(
    `SELECT DATE_FORMAT(COALESCE((SELECT MAX(received_at) FROM anel_raw_ingest WHERE user_id = ?), (SELECT last_sync FROM anel_users WHERE user_id = ?)), '%Y-%m-%dT%H:%i:%sZ') t`,
    [userId, userId],
  );
  return r?.t ?? null;
}

// Endereço público do site: PUBLIC_URL, senão os headers do proxy. Nunca o host interno.
const INTERNAL = /^(0\.0\.0\.0|127\.|localhost|\[?::1\]?)(:|$)/i;
export function publicOrigin(req: Request): string {
  const env = process.env.PUBLIC_URL?.trim().replace(/\/+$/, "");
  if (env) return env;
  const h = req.headers;
  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "").split(",")[0].trim();
  const proto = (h.get("x-forwarded-proto") ?? "https").split(",")[0].trim();
  if (host && !INTERNAL.test(host)) return `${proto === "http" && !/:\d+$/.test(host) ? "https" : proto}://${host.replace(/:(80|443|3000)$/, "")}`;
  return "https://rota.bylab21.com";
}

// Registro de cada envio recebido (para a tela "Envios e medições").
export async function logIngest(userId: string, x: { bytes: number; ok: boolean; samples?: Sample[]; workouts?: number; ms?: number; error?: string }) {
  try {
    const counts: Record<string, number> = {};
    let a: number | null = null, b: number | null = null;
    for (const s of x.samples ?? []) {
      counts[s.metric] = (counts[s.metric] ?? 0) + 1;
      const t = +s.ts;
      if (a == null || t < a) a = t;
      if (b == null || t > b) b = t;
    }
    await execute(
      `INSERT INTO anel_ingest_log (user_id, received_at, bytes, ok, samples, workouts, metrics, first_ts, last_ts, ms, error) VALUES (?, UTC_TIMESTAMP(), ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, x.bytes, x.ok ? 1 : 0, x.samples?.length ?? 0, x.workouts ?? 0, JSON.stringify(counts), a == null ? null : sqlTs(new Date(a)), b == null ? null : sqlTs(new Date(b)), x.ms ?? null, x.error?.slice(0, 200) ?? null],
    );
  } catch (e) {
    console.error("ingest_log:", (e as Error).message);
  }
}

const ISO = (c: string) => `DATE_FORMAT(${c}, '%Y-%m-%dT%H:%i:%sZ')`;
export async function ingestLog(userId: string, limit = 60) {
  const envios = await query<{ id: number; at: string; bytes: number; ok: number; samples: number; workouts: number; metrics: string | null; first: string | null; last: string | null; ms: number | null; error: string | null }>(
    `SELECT id, ${ISO("received_at")} at, bytes, ok, samples, workouts, metrics, ${ISO("first_ts")} first, ${ISO("last_ts")} last, ms, error FROM anel_ingest_log WHERE user_id = ? ORDER BY id DESC LIMIT ?`,
    [userId, limit],
  );
  // Última medição de cada métrica (a mais recente por horário, de qualquer fonte).
  const ult = await query<{ metric: string; ts: string; v: number | null; src: string; agg: number }>(
    `SELECT s.metric, ${ISO("s.ts")} ts, s.v, s.src, s.agg FROM anel_samples s
       JOIN (SELECT metric, MAX(ts) mts FROM anel_samples WHERE user_id = ? AND metric NOT IN ('sleep_stage') GROUP BY metric) m
         ON m.metric = s.metric AND m.mts = s.ts
      WHERE s.user_id = ? ORDER BY s.ts DESC`,
    [userId, userId],
  );
  const seen = new Set<string>();
  const ultimas = ult.filter((r) => (seen.has(r.metric) ? false : (seen.add(r.metric), true)));
  return { envios: envios.map((e) => ({ ...e, ok: !!e.ok, metrics: e.metrics ? (JSON.parse(e.metrics) as Record<string, number>) : {} })), ultimas };
}

export async function appName(userId: string): Promise<string> {
  const r = await queryOne<{ app_name: string | null }>(`SELECT app_name FROM anel_prefs WHERE user_id = ?`, [userId]);
  return r?.app_name || "Anel";
}
export async function setAppName(userId: string, name: string) {
  const v = name.trim().slice(0, 24) || null;
  await execute(`INSERT INTO anel_prefs (user_id, app_name) VALUES (?, ?) ON DUPLICATE KEY UPDATE app_name = VALUES(app_name)`, [userId, v]);
  return v || "Anel";
}
