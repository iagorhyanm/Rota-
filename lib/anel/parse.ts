// Lê o JSON do Health Auto Export: {"data":{"metrics":[...],"workouts":[...]}}.
// Aceita dados agregados por dia (carga inicial) e amostra por amostra / por hora (automação).
import { isMidnightLocal, parseDate } from "./time";

export type Sample = { metric: string; ts: Date; src: string; agg: 0 | 1; v: number | null; vmin: number | null; vmax: number | null; extra: Record<string, unknown> | null };
export type Workout = { start: Date; end: Date; name: string; src: string; duration_min: number | null; kcal: number | null; avg_hr: number | null; max_hr: number | null; extra: Record<string, unknown> };

type AnyObj = Record<string, unknown>;
const num = (x: unknown): number | null => {
  if (typeof x === "number" && isFinite(x)) return x;
  if (typeof x === "string" && x.trim() && isFinite(+x)) return +x;
  if (x && typeof x === "object" && "qty" in (x as AnyObj)) return num((x as AnyObj).qty);
  return null;
};
const unitOf = (x: unknown) => (x && typeof x === "object" && "units" in (x as AnyObj) ? String((x as AnyObj).units) : "");
const src = (d: AnyObj, m: AnyObj) => String(d.source ?? m.source ?? "desconhecida").trim().slice(0, 120);

// Converte para a unidade que o app usa.
function convert(metric: string, units: string, v: number | null): number | null {
  if (v == null) return null;
  const u = units.toLowerCase();
  if (metric === "active_energy" || metric === "basal_energy_burned") return u.includes("kj") ? v / 4.184 : v;
  if (metric.includes("temperature")) return u.includes("f") && !u.includes("c") ? ((v - 32) * 5) / 9 : v;
  if (metric === "blood_oxygen_saturation") return v <= 1.0001 ? v * 100 : v;
  return v;
}

const hoursOf = (x: unknown, units: string) => {
  const v = num(x);
  if (v == null) return null;
  return units.toLowerCase().startsWith("min") ? v / 60 : v;
};

export function parsePayload(body: unknown): { samples: Sample[]; workouts: Workout[]; metricsSeen: string[] } {
  const root = (body as AnyObj)?.data ?? body;
  const metrics = Array.isArray((root as AnyObj)?.metrics) ? ((root as AnyObj).metrics as AnyObj[]) : [];
  const out: Sample[] = [];
  const seen: string[] = [];
  for (const m of metrics) {
    const name = String(m?.name ?? "").trim();
    const units = String(m?.units ?? "");
    const data = Array.isArray(m?.data) ? (m.data as AnyObj[]) : [];
    if (!name || !data.length) continue;
    seen.push(name);

    if (name === "sleep_analysis") {
      for (const d of data) {
        if (d.startDate && d.endDate && d.value != null) {
          // Por estágio: {startDate, endDate, value: "Core"|"Deep"|"REM"|"Awake"|"In Bed"|"Asleep", qty}
          const s = parseDate(d.startDate), e = parseDate(d.endDate);
          if (!s || !e) continue;
          out.push({ metric: "sleep_stage", ts: s, src: src(d, m), agg: 0, v: (+e - +s) / 3600_000, vmin: null, vmax: null, extra: { end: e.toISOString(), stage: String(d.value).toLowerCase() } });
          continue;
        }
        const st = parseDate(d.sleepStart ?? d.inBedStart), en = parseDate(d.sleepEnd ?? d.inBedEnd);
        const ts = parseDate(d.date) ?? en ?? st;
        if (!ts) continue;
        const deep = hoursOf(d.deep, units), rem = hoursOf(d.rem, units), core = hoursOf(d.core, units), awake = hoursOf(d.awake, units);
        const asleep = hoursOf(d.totalSleep ?? d.asleep, units);
        const total = asleep && asleep > 0 ? asleep : (deep ?? 0) + (rem ?? 0) + (core ?? 0) || null;
        out.push({
          metric: "sleep_analysis", ts, src: src(d, m), agg: 1, v: total, vmin: null, vmax: null,
          extra: { start: st?.toISOString() ?? null, end: en?.toISOString() ?? null, deep, rem, core, awake, inBed: hoursOf(d.inBed, units) },
        });
      }
      continue;
    }

    const rows = data.map((d) => ({ d, ts: parseDate(d.date ?? d.startDate) })).filter((r) => r.ts) as { d: AnyObj; ts: Date }[];
    // Agregado por dia quando todos os pontos caem às 00:00 de Belém.
    const agg: 0 | 1 = rows.length > 0 && rows.every((r) => isMidnightLocal(r.ts)) && new Set(rows.map((r) => +r.ts)).size >= Math.min(rows.length, 2) ? 1 : 0;
    for (const { d, ts } of rows) {
      const avg = num(d.Avg ?? d.avg ?? d.qty);
      const v = convert(name, units, avg);
      const vmin = convert(name, units, num(d.Min ?? d.min));
      const vmax = convert(name, units, num(d.Max ?? d.max));
      if (v == null && vmin == null) continue;
      out.push({ metric: name, ts, src: src(d, m), agg, v: v ?? vmin, vmin, vmax, extra: null });
    }
  }

  const ws = Array.isArray((root as AnyObj)?.workouts) ? ((root as AnyObj).workouts as AnyObj[]) : [];
  const workouts: Workout[] = [];
  for (const w of ws) {
    const s = parseDate(w.start), e = parseDate(w.end);
    if (!s || !e) continue;
    const dur = num(w.duration);
    const en = w.activeEnergyBurned ?? w.activeEnergy ?? w.totalEnergy;
    const kcalRaw = num(en);
    const kcal = kcalRaw == null ? null : unitOf(en).toLowerCase().includes("kj") ? kcalRaw / 4.184 : kcalRaw;
    workouts.push({
      start: s, end: e, name: String(w.name ?? "Treino").slice(0, 120), src: String((w.source && typeof w.source === "object" ? (w.source as AnyObj).name : w.source) ?? "Apple Watch").trim().slice(0, 120),
      duration_min: dur != null ? (Math.abs(dur / 60 - (+e - +s) / 60_000) < Math.abs(dur - (+e - +s) / 60_000) ? dur / 60 : dur) : (+e - +s) / 60_000,
      kcal, avg_hr: num(w.avgHeartRate ?? (w.heartRate as AnyObj)?.avg), max_hr: num(w.maxHeartRate ?? (w.heartRate as AnyObj)?.max),
      extra: { heartRateRecovery: w.heartRateRecovery ?? null, hrPoints: Array.isArray(w.heartRateData) ? (w.heartRateData as unknown[]).length : 0, distance: w.distance ?? null },
    });
  }
  return { samples: out, workouts, metricsSeen: seen };
}
