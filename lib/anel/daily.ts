// Monta o resumo de cada dia. A noite pertence ao dia em que o Iago acorda.
import { addDays, dayStart, localDay, localHM, localHour } from "./time";

export type Row = { metric: string; ts: Date; src: string; agg: number; v: number | null; vmin: number | null; vmax: number | null; extra: Record<string, unknown> | null };
export type WRow = { start: Date; end: Date; name: string; src: string; duration_min: number | null; kcal: number | null; avg_hr: number | null; max_hr: number | null };
export type Stage = { s: string; e: string; st: string };

// Sobe quando o cálculo muda: dias gravados com versão menor são recalculados.
export const DAILY_VERSION = 2;

export type Daily = {
  v?: number;
  day: string;
  sleep: null | { total: number; deep: number | null; rem: number | null; core: number | null; awake: number | null; eff: number | null; start: string | null; end: string | null; bed: string | null; wake: string | null; src: string; stages: Stage[] };
  rhr: number | null; rhrApple: number | null; hrv: number | null; sdnn: number | null; temp: number | null; wrist: number | null;
  spo2: number | null; spo2min: number | null; resp: number | null; steps: number | null; kcal: number | null; vo2: number | null;
  workouts: { name: string; start: string; min: number; kcal: number | null; avg: number | null; max: number | null }[];
  load: number; hours: { h: number; hr: number; n?: number; steps: number | null }[];
};

const isHalo = (s: string) => /halo/i.test(s);
const mean = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const r1 = (x: number | null, k = 1) => (x == null ? null : Math.round(x * 10 ** k) / 10 ** k);

// Prefere a fonte do anel quando existe.
function preferHalo<T extends { src: string }>(rows: T[]): T[] {
  const h = rows.filter((r) => isHalo(r.src));
  return h.length ? h : rows;
}

// FC de repouso noturna: média dos 30 minutos mais baixos durante o sono.
function lowest30(rows: Row[]): number | null {
  const pts = rows.filter((r) => r.v != null).sort((a, b) => +a.ts - +b.ts);
  if (!pts.length) return null;
  let best: number | null = null;
  for (let i = 0; i < pts.length; i++) {
    const end = +pts[i].ts + 30 * 60_000;
    const w: number[] = [];
    for (let j = i; j < pts.length && +pts[j].ts <= end; j++) w.push(pts[j].vmin != null && pts.length < 4 ? pts[j].vmin! : pts[j].v!);
    const m = mean(w)!;
    if (best == null || m < best) best = m;
  }
  return best;
}

export function buildDaily(day: string, rows: Row[], wrows: WRow[]): Daily | null {
  const by = (m: string) => rows.filter((r) => r.metric === m);
  const dayRows = (m: string) => by(m).filter((r) => localDay(r.ts) === day);
  const aggDay = (m: string) => preferHalo(dayRows(m).filter((r) => r.agg));

  // ---- sono
  let sleep: Daily["sleep"] = null;
  const lo = +dayStart(addDays(day, -1)) + 18 * 3600_000, hi = +dayStart(day) + 15 * 3600_000;
  const stages = by("sleep_stage").filter((r) => {
    const e = Date.parse(String(r.extra?.end));
    return e > lo && e <= hi;
  });
  const stPref = preferHalo(stages);
  if (stPref.length) {
    const tot: Record<string, number> = {};
    for (const r of stPref) tot[String(r.extra?.stage)] = (tot[String(r.extra?.stage)] ?? 0) + (r.v ?? 0);
    const deep = tot.deep ?? null, rem = tot.rem ?? null, core = (tot.core ?? 0) + (tot.light ?? 0) || null, awake = tot.awake ?? null;
    const total = (deep ?? 0) + (rem ?? 0) + (core ?? 0) || tot.asleep || 0;
    const s = new Date(Math.min(...stPref.map((r) => +r.ts))), e = new Date(Math.max(...stPref.map((r) => Date.parse(String(r.extra?.end)))));
    const inBed = (+e - +s) / 3600_000;
    sleep = {
      total, deep, rem, core, awake, eff: inBed > 0 ? Math.min(1, total / inBed) : null, start: s.toISOString(), end: e.toISOString(), bed: localHM(s), wake: localHM(e), src: stPref[0].src,
      stages: stPref.filter((r) => r.extra?.stage !== "in bed" && r.extra?.stage !== "inbed").sort((a, b) => +a.ts - +b.ts).map((r) => ({ s: r.ts.toISOString(), e: String(r.extra?.end), st: String(r.extra?.stage) })),
    };
  } else {
    const ag = by("sleep_analysis").filter((r) => {
      const end = r.extra?.end ? new Date(String(r.extra.end)) : null;
      return localDay(end ?? r.ts) === day;
    });
    // Sono principal: o mais longo; HALO só vence se a noite dele tiver pelo menos 3 h (cochilo não conta).
    const longest = (rs: Row[]) => [...rs].sort((a, b) => (b.v ?? 0) - (a.v ?? 0))[0];
    const h = longest(ag.filter((r) => isHalo(r.src))), o = longest(ag);
    const pick = h && (h.v ?? 0) >= 3 ? h : o;
    if (pick && pick.v) {
      const x = pick.extra ?? {};
      const s = x.start ? new Date(String(x.start)) : null, e = x.end ? new Date(String(x.end)) : null;
      const awake = (x.awake as number) ?? null, inBed = (x.inBed as number) || (s && e ? (+e - +s) / 3600_000 : null);
      sleep = {
        total: pick.v, deep: (x.deep as number) ?? null, rem: (x.rem as number) ?? null, core: (x.core as number) ?? null, awake,
        eff: inBed ? Math.min(1, pick.v / inBed) : awake != null ? pick.v / (pick.v + awake) : null,
        start: s?.toISOString() ?? null, end: e?.toISOString() ?? null, bed: s ? localHM(s) : null, wake: e ? localHM(e) : null, src: pick.src, stages: [],
      };
    }
  }

  // Janela do sono para os sinais noturnos (sem dado de sono: 23h–7h).
  const ws = sleep?.start ? Date.parse(sleep.start) : +dayStart(day) - 3600_000;
  const we = sleep?.end ? Date.parse(sleep.end) : +dayStart(day) + 7 * 3600_000;
  const night = (m: string) => preferHalo(by(m).filter((r) => !r.agg && +r.ts >= ws && +r.ts <= we));
  const nightMean = (m: string) => mean(night(m).map((r) => r.v!).filter((v) => v != null));
  const aggVal = (m: string) => mean(aggDay(m).map((r) => r.v!).filter((v) => v != null));

  const hrN = night("heart_rate");
  const rhrApple = mean(dayRows("resting_heart_rate").map((r) => r.v!).filter((v) => v != null));
  let rhr = hrN.length ? lowest30(hrN) : null;
  if (rhr == null) rhr = rhrApple ?? (aggDay("heart_rate")[0]?.vmin ?? null);

  const hrv = nightMean("heart_rate_variability_rmssd") ?? aggVal("heart_rate_variability_rmssd");
  const sdnn = nightMean("heart_rate_variability") ?? aggVal("heart_rate_variability");
  const temp = nightMean("body_temperature") ?? aggVal("body_temperature");
  const wrist = nightMean("apple_sleeping_wrist_temperature") ?? aggVal("apple_sleeping_wrist_temperature") ?? mean(dayRows("apple_sleeping_wrist_temperature").map((r) => r.v!));
  const spN = night("blood_oxygen_saturation");
  const spo2 = mean(spN.map((r) => r.v!)) ?? aggVal("blood_oxygen_saturation");
  const spo2min = spN.length ? Math.min(...spN.map((r) => r.vmin ?? r.v!)) : aggDay("blood_oxygen_saturation")[0]?.vmin ?? null;
  const resp = nightMean("respiratory_rate") ?? aggVal("respiratory_rate");

  // Totais do dia: soma por fonte, fica com a maior (evita contar Watch + iPhone duas vezes).
  const daySum = (m: string) => {
    const rs = dayRows(m);
    if (!rs.length) return null;
    const per: Record<string, number> = {};
    for (const r of rs) per[r.src] = (per[r.src] ?? 0) + (r.v ?? 0);
    return Math.max(...Object.values(per));
  };
  const steps = daySum("step_count"), kcal = daySum("active_energy");
  const vo2r = by("vo2_max").filter((r) => localDay(r.ts) <= day).sort((a, b) => +b.ts - +a.ts)[0];

  // Treinos do Apple Watch; ignora cópia do HALO no mesmo horário.
  const wd = wrows.filter((w) => localDay(w.start) === day);
  const watch = wd.filter((w) => !isHalo(w.src));
  const keep = wd.filter((w) => !isHalo(w.src) || !watch.some((x) => +x.start < +w.end && +w.start < +x.end));
  const workouts = keep.map((w) => ({ name: w.name, start: localHM(w.start), min: Math.round(w.duration_min ?? 0), kcal: r1(w.kcal, 0), avg: r1(w.avg_hr, 0), max: r1(w.max_hr, 0) }));
  // Carga: minutos × intensidade (pela FC média) + um pouco pelos passos.
  const load = Math.round(keep.reduce((a, w) => a + (w.duration_min ?? 0) * (w.avg_hr ? Math.min(1, Math.max(0.3, (w.avg_hr - 60) / 120)) : 0.5), 0) + (steps ?? 0) / 1000);

  // FC por hora fora do sono e fora dos treinos (para o estresse diurno).
  // Passos por hora: a maior fonte (Watch, iPhone e anel contam a mesma caminhada).
  const inWorkout = (t: number) => wd.some((w) => t >= +w.start - 5 * 60_000 && t <= +w.end + 10 * 60_000);
  const hrDay = by("heart_rate").filter((r) => !r.agg && localDay(r.ts) === day && (+r.ts < ws || +r.ts > we) && !inWorkout(+r.ts));
  const stepSrcHour: Record<string, Record<number, number>> = {};
  for (const r of dayRows("step_count").filter((r) => !r.agg)) {
    const h = Math.floor(localHour(r.ts));
    const per = (stepSrcHour[r.src] ??= {});
    per[h] = (per[h] ?? 0) + (r.v ?? 0);
  }
  const hasStepHours = Object.keys(stepSrcHour).length > 0;
  const stepsAt = (h: number) => Math.max(0, ...Object.values(stepSrcHour).map((p) => p[h] ?? 0));
  const hb: Record<number, number[]> = {};
  for (const r of hrDay) {
    const h = Math.floor(localHour(r.ts));
    if (h < 8 || h > 22 || r.v == null) continue;
    (hb[h] ??= []).push(r.v);
  }
  const hours = Object.keys(hb).map(Number).sort((a, b) => a - b).map((h) => ({ h, hr: Math.round(mean(hb[h])!), n: hb[h].length, steps: hasStepHours ? Math.round(stepsAt(h)) : null }));

  const any = sleep || rhr != null || hrv != null || temp != null || steps != null || spo2 != null || resp != null || workouts.length;
  if (!any) return null;
  return {
    v: DAILY_VERSION,
    day, sleep: sleep && { ...sleep, total: r1(sleep.total, 2)!, deep: r1(sleep.deep, 2), rem: r1(sleep.rem, 2), core: r1(sleep.core, 2), awake: r1(sleep.awake, 2), eff: r1(sleep.eff, 3) },
    rhr: r1(rhr), rhrApple: r1(rhrApple), hrv: r1(hrv), sdnn: r1(sdnn), temp: r1(temp, 2), wrist: r1(wrist, 2), spo2: r1(spo2), spo2min: r1(spo2min), resp: r1(resp),
    steps: steps == null ? null : Math.round(steps), kcal: kcal == null ? null : Math.round(kcal), vo2: r1(vo2r?.v ?? null), workouts, load, hours,
  };
}
