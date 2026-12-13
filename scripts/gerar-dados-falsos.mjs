// Gera 60 dias de dados falsos no formato do Health Auto Export, com um episódio de "quase gripe".
// Uso: node scripts/gerar-dados-falsos.mjs [saida.json] [--amostras]
//   --amostras: em vez de agregado por dia, gera amostras noturnas (FC a cada 5 min, VFC, temperatura, SpO2)
//               e o sono por estágio, como a automação manda.
import { writeFileSync } from "node:fs";

const out = process.argv.find((a, i) => i > 1 && !a.startsWith("--")) ?? "dados-falsos-60-dias.json";
const samples = process.argv.includes("--amostras");
let seed = 42;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
const pad = (n) => String(n).padStart(2, "0");
// Data local de Belém no formato do app: "2026-12-04 00:00:00 -0300"
const fmt = (ms) => { const d = new Date(ms - 3 * 3600_000); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} -0300`; };
const midnight = (dayIdx) => { const t = new Date(); t.setUTCHours(3, 0, 0, 0); return +t - (59 - dayIdx) * 86400_000; }; // 00:00 Belém

const M = {};
const push = (name, units, row) => ((M[name] ??= { name, units, data: [] }).data.push(row));
const workouts = [];
const FLU = [44, 45, 46, 47]; // dias do episódio (pico no 45-46)

for (let i = 0; i < 60; i++) {
  const day0 = midnight(i);
  const flu = FLU.indexOf(i), f = flu < 0 ? 0 : [0.5, 1, 0.9, 0.4][flu];
  const pre = i === 43 ? 0.25 : 0; // véspera: sinais leves
  const k = Math.max(f, pre);
  const bedH = 23.6 + gauss() * 0.6 + (i % 7 === 5 ? 1.4 : 0) + k * 0.4; // sexta mais tarde
  const sleepH = Math.max(4.5, 7.1 + gauss() * 0.5 - k * 1.2);
  const start = day0 - (24 - bedH) * 3600_000, end = start + (sleepH + 0.4) * 3600_000;
  const deep = sleepH * (0.17 - k * 0.05 + gauss() * 0.02), rem = sleepH * (0.21 + gauss() * 0.02), awake = 0.3 + k * 0.5 + Math.abs(gauss()) * 0.1;
  const hrv = 48 + gauss() * 4 - k * 18, rhr = 56 + gauss() * 1.3 + k * 7, temp = 36.55 + gauss() * 0.08 + k * 0.7;
  const spo2 = 97.3 + gauss() * 0.5 - k * 2, resp = 14.6 + gauss() * 0.4 + k * 2.2;
  const halo = "Apple Watch de Iago |HALO";
  if (!samples) {
    push("sleep_analysis", "hr", { date: fmt(day0), sleepStart: fmt(start), sleepEnd: fmt(end), inBedStart: fmt(start), inBedEnd: fmt(end), totalSleep: sleepH, deep, rem, core: sleepH - deep - rem, awake, source: "HALO" });
    push("heart_rate_variability_rmssd", "ms", { date: fmt(day0), qty: hrv, source: "HALO" });
    push("heart_rate", "count/min", { date: fmt(day0), Min: Math.round(rhr - 2), Avg: 72 + k * 8 + gauss() * 3, Max: 150 + gauss() * 10, source: halo });
    push("body_temperature", "degC", { date: fmt(day0), qty: temp, source: "HALO" });
    push("blood_oxygen_saturation", "%", { date: fmt(day0), qty: spo2, source: "HALO" });
    push("respiratory_rate", "count/min", { date: fmt(day0), qty: resp, source: "Apple Watch de Iago" });
  } else {
    let t = start, left = sleepH + 0.4;
    const cyc = ["core", "deep", "core", "rem", "awake"];
    for (let c = 0; left > 0.05; c++) {
      const st = cyc[c % cyc.length], len = Math.min(left, st === "awake" ? 0.08 : st === "deep" ? deep / 4 : st === "rem" ? rem / 4 : 0.6);
      push("sleep_analysis", "hr", { startDate: fmt(t), endDate: fmt(t + len * 3600_000), value: st === "core" ? "Core" : st === "deep" ? "Deep" : st === "rem" ? "REM" : "Awake", qty: len, source: "HALO" });
      t += len * 3600_000; left -= len;
    }
    for (let x = start; x < end; x += 5 * 60_000) {
      const dip = Math.sin(((x - start) / (end - start)) * Math.PI);
      push("heart_rate", "count/min", { date: fmt(x), Min: rhr + 4 - dip * 5, Avg: rhr + 5 - dip * 5 + gauss(), Max: rhr + 7 - dip * 4, source: "HALO" });
      if ((x - start) % (30 * 60_000) === 0) {
        push("heart_rate_variability_rmssd", "ms", { date: fmt(x), qty: hrv + gauss() * 5, source: "HALO" });
        push("body_temperature", "degC", { date: fmt(x), qty: temp + gauss() * 0.05, source: "HALO" });
        push("blood_oxygen_saturation", "%", { date: fmt(x), qty: Math.min(100, spo2 + gauss() * 0.6), source: "HALO" });
        push("respiratory_rate", "count/min", { date: fmt(x), qty: resp + gauss() * 0.3, source: "Apple Watch de Iago" });
      }
    }
  }
  push("resting_heart_rate", "count/min", { date: fmt(day0), qty: Math.round(rhr + 3), source: "Apple Watch de Iago" });
  push("heart_rate_variability", "ms", { date: fmt(day0), qty: 55 + gauss() * 6 - k * 15, source: "Apple Watch de Iago" });
  push("step_count", "count", { date: fmt(day0), qty: Math.round(Math.max(800, 8500 + gauss() * 2500 - k * 6000)), source: "Apple Watch de Iago |iPhone de Iago " });
  push("active_energy", "kJ", { date: fmt(day0), qty: Math.max(400, 2600 + gauss() * 600 - k * 1800), source: "Apple Watch de Iago " });
  if (i % 10 === 3) push("vo2_max", "ml/(kg·min)", { date: fmt(day0), qty: 37 + i / 60 + gauss() * 0.3, source: "Apple Watch de Iago" });
  if (k < 0.5 && i % 7 !== 6 && rnd() < 0.65) {
    const ws = day0 + (12 + Math.floor(rnd() * 7)) * 3600_000, dur = 2400 + rnd() * 1800, avg = 112 + gauss() * 10;
    workouts.push({ name: rnd() < 0.6 ? "Treinamento de Força Tradicional" : "Interno Correr", start: fmt(ws), end: fmt(ws + dur * 1000), duration: dur, source: { name: "Apple Watch de Iago " }, activeEnergyBurned: { qty: dur * 0.45 * 4.184 / 4, units: "kJ" }, avgHeartRate: { qty: avg, units: "bpm" }, maxHeartRate: { qty: avg + 40, units: "bpm" }, heartRateData: [] });
  }
}
writeFileSync(out, JSON.stringify({ data: { metrics: Object.values(M), workouts } }));
console.log(`Gerado ${out}: 60 dias${samples ? " (amostras)" : " (agregado por dia)"}, episódio de quase gripe nos dias ${FLU[0] + 1} a ${FLU[3] + 1}.`);
