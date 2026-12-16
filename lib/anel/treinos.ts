// Treinos para a tela Treinos. Só leitura: não altera a ingestão nem o banco.
import { gunzipSync } from "node:zlib";
import { query, queryOne } from "../db";
import { nomeCurto } from "./nomes";
import { fromSql, parseDate, sqlTs } from "./time";

export type HrPt = { t: number; v: number; s: number }; // instante (ms), bpm, segundos que o ponto representa
type WRow = { start_ts: Date; end_ts: Date; name: string; src: string; duration_min: number | null; kcal: number | null; avg_hr: number | null; max_hr: number | null; extra: string | null };

const isWatch = (src: string) => /watch/i.test(src);

export async function listWorkouts(userId: string, days = 365) {
  const rows = await query<WRow>(
    `SELECT start_ts, end_ts, name, src, duration_min, kcal, avg_hr, max_hr, extra FROM anel_workouts WHERE user_id = ? AND start_ts >= ? ORDER BY start_ts DESC`,
    [userId, sqlTs(new Date(Date.now() - days * 864e5))],
  );
  const all = rows.map((r) => {
    const s = fromSql(r.start_ts), e = fromSql(r.end_ts);
    let extra: Record<string, unknown> = {};
    try { extra = r.extra ? JSON.parse(r.extra) : {}; } catch {}
    return { s, e, r, extra };
  });
  // O mesmo treino pode chegar pelo Watch e por outro app (ex.: HALO): fica o do Watch.
  const keep = all.filter((w) => isWatch(w.r.src) || !all.some((o) => o !== w && isWatch(o.r.src) && Math.min(+o.e, +w.e) - Math.max(+o.s, +w.s) > 0.5 * Math.min(+o.e - +o.s, +w.e - +w.s)));
  return keep.map(({ s, e, r, extra }) => ({
    id: s.toISOString(), name: nomeCurto(r.name), raw: r.name, src: r.src.trim(), start: s.toISOString(), end: e.toISOString(),
    min: r.duration_min != null ? Math.round(r.duration_min) : Math.round((+e - +s) / 60000),
    kcal: r.kcal != null ? Math.round(r.kcal) : null, avg: r.avg_hr != null ? Math.round(r.avg_hr) : null, max: r.max_hr != null ? Math.round(r.max_hr) : null,
    hrPoints: Number(extra.hrPoints ?? 0),
  }));
}

export async function lastVo2(userId: string) {
  const r = await queryOne<{ ts: Date; v: number }>(`SELECT ts, v FROM anel_samples WHERE user_id = ? AND metric = 'vo2_max' AND v IS NOT NULL ORDER BY ts DESC LIMIT 1`, [userId]);
  return r ? { v: Math.round(r.v * 10) / 10, at: fromSql(r.ts).toISOString() } : null;
}

// FC do treino: 1) medições de FC gravadas durante o treino; 2) heartRateData do JSON original guardado.
export async function workoutHr(userId: string, startIso: string): Promise<HrPt[]> {
  const w = await queryOne<WRow>(`SELECT start_ts, end_ts, name, src, duration_min, kcal, avg_hr, max_hr, extra FROM anel_workouts WHERE user_id = ? AND start_ts = ? ORDER BY src LIKE '%atch%' DESC LIMIT 1`, [userId, sqlTs(new Date(startIso))]);
  if (!w) return [];
  const s = fromSql(w.start_ts), e = fromSql(w.end_ts);
  const durS = (+e - +s) / 1000;
  const fromSamples = await samplesHr(userId, s, e);
  if (fromSamples.reduce((a, p) => a + p.s, 0) >= durS * 0.6) return fromSamples;
  const fromRaw = await rawHr(userId, s);
  return fromRaw.length ? fromRaw : fromSamples;
}

async function samplesHr(userId: string, s: Date, e: Date): Promise<HrPt[]> {
  const rows = await query<{ ts: Date; src: string; v: number }>(
    `SELECT ts, src, v FROM anel_samples WHERE user_id = ? AND metric = 'heart_rate' AND agg = 0 AND v IS NOT NULL AND ts BETWEEN ? AND ? ORDER BY ts`,
    [userId, sqlTs(s), sqlTs(e)],
  );
  const watch = rows.filter((r) => isWatch(r.src));
  const use = watch.length ? watch : rows;
  return use.map((r, i) => {
    const t = +fromSql(r.ts), nx = i + 1 < use.length ? +fromSql(use[i + 1].ts) : +e;
    return { t, v: r.v, s: Math.max(1, Math.min(120, (nx - t) / 1000)) };
  });
}

// Cache por processo: id do envio → (início do treino em ms → pontos).
const g = globalThis as unknown as { __anelHr?: Map<number, Map<number, HrPt[]>> };
const cache = (g.__anelHr ??= new Map());

async function rawHr(userId: string, s: Date): Promise<HrPt[]> {
  // Envios que trouxeram treinos (pelo registro de envios) e, de antes do registro existir, os envios grandes.
  const ids = await query<{ id: number }>(
    `SELECT r.id FROM anel_raw_ingest r
      WHERE r.user_id = ? AND r.received_at >= ? AND (
        EXISTS (SELECT 1 FROM anel_ingest_log l WHERE l.user_id = r.user_id AND l.workouts > 0 AND l.received_at BETWEEN r.received_at - INTERVAL 5 SECOND AND r.received_at + INTERVAL 5 SECOND)
        OR (r.bytes > 8000 AND r.received_at < COALESCE((SELECT MIN(received_at) FROM anel_ingest_log WHERE user_id = r.user_id), '9999-01-01'))
      ) ORDER BY r.id DESC LIMIT 400`,
    [userId, sqlTs(s)],
  );
  const want = +s;
  for (const { id } of ids) {
    let m = cache.get(id);
    if (!m) {
      m = new Map();
      const row = await queryOne<{ body_gz: Buffer }>(`SELECT body_gz FROM anel_raw_ingest WHERE id = ?`, [id]);
      try {
        const j = JSON.parse(gunzipSync(row!.body_gz).toString("utf8"));
        const ws = (j?.data ?? j)?.workouts;
        if (Array.isArray(ws)) for (const w of ws) {
          const st = parseDate(w?.start);
          if (!st || !Array.isArray(w.heartRateData) || !w.heartRateData.length) continue;
          const pts: HrPt[] = [];
          for (const p of w.heartRateData) {
            const t = parseDate(p?.date), v = Number(p?.Avg ?? p?.avg ?? p?.qty);
            if (t && isFinite(v) && v > 0) pts.push({ t: +t, v, s: 60 });
          }
          pts.sort((a, b) => a.t - b.t);
          const en = parseDate(w.end);
          if (en && pts.length) { const last = pts[pts.length - 1]; last.s = Math.max(1, Math.min(60, (+en - last.t) / 1000)); }
          if (pts.length && (!m.has(+st) || isWatch(String(w.source?.name ?? w.source ?? "")))) m.set(+st, pts);
        }
      } catch {}
      cache.set(id, m);
    }
    for (const [k, pts] of m) if (Math.abs(k - want) < 1500) return pts;
  }
  return [];
}
