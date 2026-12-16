// Linha de base pessoal (mediana + MAD dos últimos 28 dias), radar de sintomas e notas.
import type { Daily } from "./daily";

export type Key = "hrv" | "rhr" | "temp" | "resp" | "spo2" | "sleep" | "eff" | "sdnn" | "steps" | "bedMin";
export type Base = { med: number; mad: number; n: number };
export type Signal = { k: string; label: string; txt: string; strong: boolean; streak: number };
export type Analysis = {
  learning: boolean; nBase: number;
  base: Partial<Record<Key, Base>>; z: Partial<Record<Key, number>>; delta: Partial<Record<Key, number>>;
  radar: { status: "normal" | "atencao" | "alerta"; score: number; signals: Signal[] };
  readiness: number | null; sleepScore: number | null; activity: number | null; stress: number | null;
  stressInfo?: { hours: number; calm: number; base: number | null };
  parts: { k: string; label: string; score: number; note: string }[];
  similar: { day: string; dist: number; resumo: string }[];
};

const FLOOR: Record<Key, number> = { hrv: 3, rhr: 1, temp: 0.1, resp: 0.4, spo2: 0.6, sleep: 0.35, eff: 0.03, sdnn: 4, steps: 1500, bedMin: 25 };
const cl = (x: number, a = 0, b = 100) => Math.max(a, Math.min(b, x));
const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
// Horário de dormir em minutos depois das 18h (01:45 → 465).
export function bedMinutes(hm: string | null | undefined): number | null {
  if (!hm) return null;
  const [h, m] = hm.split(":").map(Number);
  return ((h + 24 - 18) % 24) * 60 + m;
}
const val = (d: Daily, k: Key): number | null =>
  k === "sleep" ? d.sleep?.total ?? null : k === "eff" ? d.sleep?.eff ?? null : k === "bedMin" ? bedMinutes(d.sleep?.bed) : (d[k as keyof Daily] as number | null) ?? null;

export function sleepScore(d: Daily, hist: Daily[]): number | null {
  const s = d.sleep;
  if (!s || !s.total) return null;
  const dur = cl(((s.total - 4) / 4) * 100);
  let stg = 70;
  if (s.deep != null && s.rem != null && s.total > 0) {
    const dp = s.deep / s.total, rp = s.rem / s.total;
    stg = cl(100 - Math.max(0, 0.15 - dp) * 400 - Math.max(0, dp - 0.3) * 200 - Math.max(0, 0.2 - rp) * 300);
  }
  const eff = s.eff != null ? cl(((s.eff - 0.75) / 0.17) * 100) : 70;
  // Horário: ideal até 23:30; cada hora depois disso pesa. Regularidade contra a mediana dos últimos 7 dias.
  const bm = bedMinutes(s.bed);
  let tim = 70;
  if (bm != null) {
    tim = cl(100 - Math.max(0, bm - 330) * (25 / 60));
    const prev = hist.slice(-7).map((h) => bedMinutes(h.sleep?.bed)).filter((x): x is number => x != null);
    if (prev.length >= 3) tim = cl(tim - Math.max(0, Math.abs(bm - median(prev)) - 30) * (20 / 60));
  }
  return Math.round(dur * 0.4 + stg * 0.2 + eff * 0.2 + tim * 0.2);
}

export function analyze(series: Daily[]): Map<string, Analysis> {
  const out = new Map<string, Analysis>();
  const keys: Key[] = ["hrv", "rhr", "temp", "resp", "spo2", "sleep", "eff", "sdnn", "steps", "bedMin"];
  for (let i = 0; i < series.length; i++) {
    const d = series[i];
    const prev = series.slice(Math.max(0, i - 28), i);
    const base: Analysis["base"] = {}, z: Analysis["z"] = {}, delta: Analysis["delta"] = {};
    for (const k of keys) {
      const xs = prev.map((p) => val(p, k)).filter((x): x is number => x != null);
      if (xs.length < 7) continue;
      const med = median(xs), mad = median(xs.map((x) => Math.abs(x - med))) * 1.4826;
      base[k] = { med, mad, n: xs.length };
      const x = val(d, k);
      if (x != null) {
        delta[k] = x - med;
        z[k] = (x - med) / Math.max(mad, FLOOR[k]);
      }
    }
    const nBase = Math.max(0, ...Object.values(base).map((b) => b!.n));
    const learning = nBase < 7;

    // ---- radar
    const sig: Signal[] = [];
    const yest = i > 0 ? out.get(series[i - 1].day) : undefined;
    const add = (k: string, label: string, txt: string, strong: boolean) => {
      const prevS = yest?.radar.signals.find((s) => s.k === k);
      sig.push({ k, label, txt, strong, streak: (prevS?.streak ?? 0) + 1 });
    };
    if (!learning) {
      if (delta.temp != null && delta.temp >= 0.3) add("temp", "Temperatura", `+${delta.temp.toFixed(2)} °C acima do seu normal`, delta.temp >= 0.5);
      if (delta.rhr != null && delta.rhr >= 3) add("rhr", "FC de repouso", `+${delta.rhr.toFixed(0)} bpm acima do seu normal`, delta.rhr >= 5);
      if (z.hrv != null && z.hrv <= -1.5) add("hrv", "VFC", `${delta.hrv!.toFixed(0)} ms abaixo do seu normal`, z.hrv <= -2.5);
      if (delta.resp != null && (delta.resp >= 1 || (z.resp ?? 0) >= 2)) add("resp", "Respiração", `+${delta.resp.toFixed(1)} rpm acima do normal`, delta.resp >= 2);
      if (delta.spo2 != null && delta.spo2 <= -2) add("spo2", "SpO2", `${delta.spo2.toFixed(1)} pontos abaixo do normal`, delta.spo2 <= -3);
      if ((z.sleep != null && z.sleep <= -1.5) || (z.eff != null && z.eff <= -1.5)) add("sono", "Sono", "sono bem pior que o seu padrão", false);
    }
    if (d.spo2 != null && d.spo2 < 92) add("spo2b", "SpO2 baixa", `média noturna de ${d.spo2.toFixed(0)}%`, true);
    let score = 0;
    for (const s of sig) score += (s.strong ? 2 : 1) + (s.streak >= 3 ? 1 : s.streak === 2 ? 0.5 : 0);
    const core = sig.filter((s) => ["temp", "rhr", "hrv", "resp"].includes(s.k)).length;
    const status: Analysis["radar"]["status"] = score >= 4.5 || (core >= 3) || sig.some((s) => s.k === "spo2b" && (d.spo2 ?? 100) < 90) ? "alerta" : score >= 2 ? "atencao" : "normal";

    // ---- notas
    const ss = sleepScore(d, prev);
    const parts: Analysis["parts"] = [];
    const pz = (k: Key, inv: boolean) => (z[k] == null ? null : cl(78 + (inv ? -1 : 1) * z[k]! * 12));
    const hrvS = pz("hrv", false), rhrS = pz("rhr", true);
    const tempS = delta.temp == null ? null : cl(95 - Math.max(0, Math.abs(delta.temp) - 0.1) * 120);
    const yLoad = i > 0 ? series[i - 1].load : 0;
    const loads = prev.map((p) => p.load).filter((x) => x > 0);
    const loadMed = loads.length ? median(loads) : 40;
    const loadS = cl(90 - Math.max(0, yLoad - loadMed * 1.3) * 0.6);
    const fmt = (x: number | undefined, u: string, k = 0) => {
      if (x == null) return "";
      const t = Math.abs(x).toFixed(k);
      return `${+t === 0 ? "" : x > 0 ? "+" : "−"}${t} ${u}`;
    };
    if (hrvS != null) parts.push({ k: "hrv", label: "VFC", score: Math.round(hrvS), note: `${d.hrv} ms (${fmt(delta.hrv, "ms")} vs seu normal)` });
    if (rhrS != null) parts.push({ k: "rhr", label: "FC de repouso", score: Math.round(rhrS), note: `${d.rhr} bpm (${fmt(delta.rhr, "bpm")})` });
    if (tempS != null) parts.push({ k: "temp", label: "Temperatura", score: Math.round(tempS), note: fmt(delta.temp, "°C", 2) });
    if (ss != null) parts.push({ k: "sono", label: "Sono", score: ss, note: d.sleep ? `${hm(d.sleep.total)} · dormiu ${d.sleep.bed ?? "?"}` : "" });
    parts.push({ k: "carga", label: "Treino de ontem", score: Math.round(loadS), note: yLoad ? `carga ${yLoad} (normal ${Math.round(loadMed)})` : "sem treino" });
    const W: Record<string, number> = { hrv: 0.3, rhr: 0.2, temp: 0.15, sono: 0.25, carga: 0.1 };
    const wsum = parts.reduce((a, p) => a + W[p.k], 0);
    let readiness = wsum >= 0.45 ? Math.round(parts.reduce((a, p) => a + p.score * W[p.k], 0) / wsum) : ss != null ? Math.round(ss * 0.8 + 10) : null;
    if (readiness != null && status === "alerta") readiness = Math.min(readiness, 55);
    else if (readiness != null && status === "atencao") readiness = Math.min(readiness, 72);

    const activity = d.steps == null && !d.kcal ? null : Math.round(cl(((d.steps ?? 0) / 9000) * 70 + ((d.kcal ?? 0) / 500) * 30));
    // Estresse: FC em horas paradas (poucos passos, fora de treino) acima do SEU normal acordado e parado.
    // Normal = mediana dessas horas nos 14 dias anteriores; sem histórico, FC de repouso + 14.
    // Hora parada = menos de 1000 passos na fonte que mais contou. Precisa de 2 horas assim.
    let stress: number | null = null;
    const isCalm = (h: { steps: number | null }) => h.steps == null || h.steps < 1000;
    const calm = d.hours.filter(isCalm);
    const histCalm = series.slice(Math.max(0, i - 14), i).flatMap((x) => x.hours.filter(isCalm).map((h) => h.hr));
    const rhrRef = base.rhr?.med ?? d.rhr;
    const rb = histCalm.length >= 12 ? median(histCalm) : rhrRef != null ? rhrRef + 14 : null;
    if (rb && calm.length >= 2) {
      // Cada hora conta de 0 (no seu normal) a 1 (15 bpm ou mais acima); a nota é a parte do dia tensa.
      const w = calm.map((h) => Math.min(1, Math.max(0, h.hr - rb - 3) / 12));
      stress = Math.round(cl((w.reduce((a, b) => a + b, 0) / w.length) * 150));
    }
    const stressInfo = { hours: d.hours.length, calm: calm.length, base: rb ? Math.round(rb) : null };

    out.set(d.day, { learning, nBase, base, z, delta, radar: { status, score: Math.round(score * 10) / 10, signals: sig }, readiness, sleepScore: ss, activity, stress, stressInfo, parts, similar: [] });
  }

  // ---- memória de padrões: dias passados com desvios parecidos
  const vk: Key[] = ["temp", "rhr", "hrv", "resp", "spo2", "sleep"];
  const days = series.map((d) => d.day);
  for (let i = 0; i < days.length; i++) {
    const a = out.get(days[i])!;
    // Só procura parecidos quando hoje há desvio claro.
    if (!a.radar.signals.length && !vk.some((k) => Math.abs(a.z[k] ?? 0) >= 1.5)) continue;
    const cand: Analysis["similar"] = [];
    for (let j = 0; j < i - 2; j++) {
      const b = out.get(days[j])!;
      if (!b.radar.signals.length && !vk.some((k) => Math.abs(b.z[k] ?? 0) >= 1.5)) continue;
      let s = 0, n = 0;
      for (const k of vk) {
        if (a.z[k] == null || b.z[k] == null) continue;
        s += (cl(a.z[k]!, -4, 4) - cl(b.z[k]!, -4, 4)) ** 2;
        n++;
      }
      if (n < 3) continue;
      const dist = Math.sqrt(s / n);
      if (dist < 1.2) cand.push({ day: days[j], dist: Math.round(dist * 100) / 100, resumo: b.radar.signals.map((x) => x.label.toLowerCase()).join(", ") || "desvios leves" });
    }
    a.similar = cand.sort((x, y) => x.dist - y.dist).slice(0, 3);
  }
  return out;
}

export const hm = (h: number) => `${Math.floor(h)}h${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
