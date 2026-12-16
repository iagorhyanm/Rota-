"use client";
import { nomeCurto } from "@/lib/anel/nomes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Day = any;
type Summary = { name: string; appName?: string; lastSync: string | null; today: string; days: Day[]; insight: { day: string; insight: any; source: string } | null; symptoms: { day: string; text: string }[] };
type Tab = "hoje" | "sono" | "treinos" | "tend" | "agente" | "config" | "log";

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const fd = (d: string) => { const [, m, dd] = d.split("-").map(Number); return `${dd} ${MESES[m - 1]}`; };
const hm = (h: number | null | undefined) => (h == null ? "–" : `${Math.floor(h)}h${String(Math.round((h % 1) * 60)).padStart(2, "0")}`);
const STATUS: Record<string, string> = { normal: "Normal", atencao: "Atenção", alerta: "Alerta" };
const scoreWord = (s: number | null) => (s == null ? "sem dados" : s >= 85 ? "ótima" : s >= 70 ? "boa" : s >= 60 ? "regular" : "baixa");

// "2026-12-13 08:00:00 -0300" → "2026-12-13T08:00:00-03:00"; ISO e "YYYY-MM-DD HH:MM:SS" (UTC) também.
function toDate(v: string | null | undefined): Date | null {
  if (!v) return null;
  let t = String(v).trim();
  const m = t.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?)\s*(Z|[+-]\d{2}:?\d{2})?$/);
  if (m) t = `${m[1]}T${m[2]}${m[3] ? (m[3] === "Z" ? "Z" : m[3].replace(/^([+-]\d{2}):?(\d{2})$/, "$1:$2")) : "Z"}`;
  const d = new Date(t);
  return isNaN(+d) ? null : d;
}
const belemDay = (d: Date) => d.toLocaleDateString("sv-SE", { timeZone: "America/Belem" });
function quando(v: string | null | undefined): string {
  const d = toDate(v);
  if (!d) return "nunca";
  const min = Math.round((Date.now() - +d) / 60000);
  if (min < 1) return "agora mesmo";
  if (min < 60) return `há ${min} min`;
  const hora = d.toLocaleTimeString("pt-BR", { timeZone: "America/Belem", hour: "2-digit", minute: "2-digit" });
  const hoje = belemDay(new Date()), ontem = belemDay(new Date(Date.now() - 864e5));
  if (belemDay(d) === hoje) return `hoje às ${hora}`;
  if (belemDay(d) === ontem) return `ontem às ${hora}`;
  return `${d.toLocaleDateString("pt-BR", { timeZone: "America/Belem", day: "numeric", month: "short" })} às ${hora}`;
}

async function api(path: string, opts?: RequestInit) {
  const r = await fetch(path, { ...opts, headers: { "content-type": "application/json", ...(opts?.headers ?? {}) } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || "erro"), { status: r.status });
  return j;
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const IC = {
  hoje: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  sono: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  treinos: "M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12",
  tend: "M4 18l5-6 4 3 7-9",
  agente: "M5 5h14v10H9l-4 4z",
  log: "M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4",
  config: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-3a7.4 7.4 0 0 0-.1-1.3l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-2.2-1.3L14.3 3h-4l-.4 2.4a7.6 7.6 0 0 0-2.2 1.3l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.6l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 2.2 1.3l.4 2.4h4l.4-2.4a7.6 7.6 0 0 0 2.2-1.3l2.4 1 2-3.4-2-1.6c.1-.4.1-.9.1-1.3Z",
};

/* ---------- medidor em arco (layout de referência) ---------- */
const MI = {
  prontidao: "M12 21V11M12 13c0-4 3-7 8-7 0 5-3 8-8 7zM12 15c0-3-2.5-5.5-7-5.5 0 4 2.5 6.5 7 5.5z",
  sono: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  atividade: "M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 4 4 0-3 0-5 0-8z",
  estresse: "M3 12h4l2-5 3 10 3-8 2 3h4",
  radar: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
};
const Ico = ({ d, size = 16, sw = 1.6 }: { d: string; size?: number; sw?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
function ArcHero({ value, pct, icon, caps, headline, blurb }: { value: string | number; pct: number | null; icon: string; caps: string; headline: string; blurb?: string }) {
  const cx = 170, cy = 250, r = 180, a0 = 215, a1 = 325;
  const pt = (deg: number, rad: number) => { const t = (deg * Math.PI) / 180; return [cx + rad * Math.cos(t), cy + rad * Math.sin(t)]; };
  const arc = (f: number, t: number) => { const p = pt(f, r), q = pt(t, r); return `M${p[0].toFixed(1)} ${p[1].toFixed(1)} A${r} ${r} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; };
  const v = Math.max(0, Math.min(100, pct ?? 0));
  const end = a0 + ((a1 - a0) * v) / 100, dot = pt(end, r);
  return (
    <div className="hero2">
      <svg role="img" aria-label={`${caps}: ${value}`} width="340" height="190" viewBox="0 0 340 190">
        <path d={arc(pct == null ? a0 : end, a1)} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.4" strokeLinecap="round" />
        {pct != null && v > 0 && <path d={arc(a0, end)} fill="none" stroke="#F6F1E8" strokeWidth="5" strokeLinecap="round" />}
        {pct != null && <circle cx={dot[0]} cy={dot[1]} r="5.5" fill="#fff" />}
        {[235, 255, 285, 305].map((d) => { const p = pt(d, r + 22); return <circle key={d} cx={p[0]} cy={p[1]} r="2.4" fill="rgba(255,255,255,0.85)" />; })}
        <text x="10" y="168" fill="rgba(255,255,255,0.9)" fontSize="13" fontFamily="Inter" transform="rotate(-38 18 160)">0</text>
        <text x="300" y="172" fill="rgba(255,255,255,0.9)" fontSize="13" fontFamily="Inter" transform="rotate(38 312 166)">100</text>
      </svg>
      <div className="hico"><Ico d={icon} size={20} /></div>
      <div className="hval">{value}</div>
      <div className="hcaps">{caps}</div>
      <h1 className="hhead">{headline}</h1>
      {blurb && <p className="hblurb">{blurb}</p>}
    </div>
  );
}

/* ---------- gráfico de tendência (estilo do layout) ---------- */
function TrendCard({ title, note, days, get, base, unit, k = 0, invertBad, fmtV }: { title: string; note?: string; days: Day[]; get: (d: Day) => number | null; base?: (d: Day) => { med: number; mad: number } | undefined; unit: string; k?: number; invertBad?: boolean; fmtV?: (v: number) => string }) {
  const f = fmtV ?? ((v: number) => v.toLocaleString("pt-BR", { minimumFractionDigits: k, maximumFractionDigits: k }));
  const pts = days.map((d, i) => ({ i, v: get(d) })).filter((p): p is { i: number; v: number } => p.v != null);
  const lastDay = [...days].reverse().find((d) => base?.(d));
  const b = lastDay ? base!(lastDay) : undefined;
  const last = pts[pts.length - 1];
  const W = 340, H = 150, L = 4, R = 40, T = 12, Bm = 22;
  const head = (
    <div className="th">
      <div><div className="ctitle">{title}</div>{note && <div className="csub">{note}</div>}</div>
      <div className="tlast">{last ? <><b>{f(last.v)}</b><span>{unit}</span></> : <span>–</span>}</div>
    </div>
  );
  if (pts.length < 2) return <section className="card2">{head}<p className="csub" style={{ marginTop: 14 }}>{pts.length ? "Só um dia com dados neste período." : "Sem dados neste período."}</p></section>;
  const lo0 = b ? b.med - b.mad : Infinity, hi0 = b ? b.med + b.mad : -Infinity;
  let lo = Math.min(...pts.map((p) => p.v), lo0), hi = Math.max(...pts.map((p) => p.v), hi0);
  if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.15; lo -= pad; hi += pad;
  const n = days.length;
  const x = (i: number) => L + (n < 2 ? 0 : (i * (W - L - R)) / (n - 1));
  const y = (v: number) => T + ((hi - v) * (H - T - Bm)) / (hi - lo);
  // curva suave (Catmull-Rom → Bézier)
  const P = pts.map((p) => [x(p.i), y(p.v)]);
  let path = `M${P[0][0].toFixed(1)},${P[0][1].toFixed(1)}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[i - 1] ?? P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    path += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  const area = `${path} L${P[P.length - 1][0].toFixed(1)},${H - Bm} L${P[0][0].toFixed(1)},${H - Bm} Z`;
  const out = (v: number) => b != null && (invertBad ? v < b.med - b.mad * 1.5 : v > b.med + b.mad * 1.5);
  const ticks = b ? [b.med + b.mad, b.med, b.med - b.mad] : [hi - pad, (hi + lo) / 2, lo + pad];
  const gid = `g${title.replace(/\W/g, "")}`;
  const xl = [0, Math.floor((n - 1) / 2), n - 1];
  const dt = last && b ? last.v - b.med : null;
  return (
    <section className="card2">
      {head}
      {dt != null && <div className="tdelta" style={{ color: out(last.v) ? "#F2B48A" : "rgba(255,255,255,.7)" }}>{Math.abs(dt) < 10 ** -k / 2 ? "igual ao seu normal" : `${dt > 0 ? "+" : "−"}${f(Math.abs(dt))} ${unit} vs seu normal (${f(b!.med)})`}</div>}
      <svg className="tchart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}: último ${last ? f(last.v) : "–"} ${unit}`}>
        <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6F1E8" stopOpacity=".22" /><stop offset="1" stopColor="#F6F1E8" stopOpacity="0" /></linearGradient></defs>
        {b && <rect x={L} width={W - L - R} y={y(b.med + b.mad)} height={Math.max(1, y(b.med - b.mad) - y(b.med + b.mad))} rx="6" fill="rgba(191,230,207,.10)" />}
        {ticks.map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,.14)" strokeDasharray={i === 1 && b ? "" : "2 4"} /><text x={W - R + 6} y={y(t) + 4} fontSize="10.5" fill="rgba(255,255,255,.6)">{f(t)}</text></g>)}
        <path d={area} fill={`url(#${gid})`} />
        <path d={path} fill="none" stroke="#F6F1E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p) => (out(p.v) || n <= 14) && p !== last && <circle key={p.i} cx={x(p.i)} cy={y(p.v)} r={out(p.v) ? 3.6 : 2.4} fill={out(p.v) ? "#F2B48A" : "#F6F1E8"} />)}
        <circle cx={x(last.i)} cy={y(last.v)} r="7" fill="rgba(246,241,232,.22)" /><circle cx={x(last.i)} cy={y(last.v)} r="4" fill={out(last.v) ? "#F2B48A" : "#fff"} />
        {xl.map((i, j) => <text key={j} x={x(i)} y={H - 5} fontSize="10.5" fill="rgba(255,255,255,.6)" textAnchor={j === 0 ? "start" : j === 2 ? "end" : "middle"}>{fd(days[i].day)}</text>)}
      </svg>
      {b && <div className="tleg"><i />faixa do seu normal (últimos 28 dias)</div>}
    </section>
  );
}

/* ---------- login ---------- */
function Login({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState(""), [pw, setPw] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const go = async (kind: "login" | "signup") => {
    setBusy(true); setErr("");
    try { await api(`/api/auth/${kind}`, { method: "POST", body: JSON.stringify({ email, password: pw }) }); onDone(); }
    catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  };
  return (
    <div className="app">
      <div className="hero" style={{ backgroundImage: "url(/bg/amanhecer.jpg)" }} />
      <div className="wrap" style={{ paddingTop: "30vh" }}>
        <div className="brand">Anel</div>
        <h1 style={{ margin: "8px 0 18px" }}>Seu corpo,<br />no seu padrão.</h1>
        <form className="card" onSubmit={(e) => { e.preventDefault(); go("login"); }}>
          <label className="small mut" htmlFor="em">E-mail</label>
          <input id="em" className="field" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label className="small mut" htmlFor="pw">Senha</label>
          <input id="pw" className="field" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} />
          {err && <p style={{ color: "var(--bad)" }} className="small">{err}</p>}
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn primary" style={{ flex: 1 }} disabled={busy}>Entrar</button>
            <button type="button" className="btn" style={{ flex: 1 }} disabled={busy} onClick={() => go("signup")}>Criar conta</button>
          </div>
          <p className="small mut" style={{ margin: "12px 0 0" }}>A mesma conta que você já usava neste endereço continua valendo.</p>
        </form>
      </div>
    </div>
  );
}

/* ---------- Hoje ---------- */
type Metric = "prontidao" | "sono" | "atividade" | "estresse" | "radar";
const MLABEL: Record<Metric, string> = { prontidao: "Prontidão", sono: "Sono", atividade: "Atividade", estresse: "Estresse", radar: "Radar" };
const OK = "#BFE6CF", WARN = "#F2C48A", BAD = "#F2A39A";
const num = (x: number, k = 0) => x.toLocaleString("pt-BR", { minimumFractionDigits: k, maximumFractionDigits: k });
const late = (bed?: string | null) => { if (!bed) return false; const [h, m] = bed.split(":").map(Number); const v = (h + 24 - 18) % 24 * 60 + m; return v > 330; }; // depois de 23h30
function deltaTxt(dv: number | undefined, unit: string, k = 0, pct?: number) {
  if (dv == null) return "aprendendo";
  if (pct != null && Math.abs(pct) >= 1) return `${pct > 0 ? "+" : "−"}${Math.abs(Math.round(pct))}% do normal`;
  const r = Number(dv.toFixed(k));
  if (r === 0) return "igual ao normal";
  return `${r > 0 ? "+" : "−"}${num(Math.abs(r), k)} ${unit} do normal`;
}
function heroFor(m: Metric, d: Day, a: any, prev?: Day) {
  const sl = d.sleep;
  if (m === "prontidao") {
    const v = a.readiness;
    const st = a.radar.status;
    const headline = v == null ? "Aprendendo seu padrão" : st === "alerta" ? "Seu corpo pede atenção" : v >= 85 ? "Pode pegar firme" : v >= 70 ? "Bom dia para render" : v >= 60 ? "Vá no seu ritmo" : "Dia de desacelerar";
    const bad = [...a.parts].sort((x: any, y: any) => x.score - y.score)[0];
    const blurb = v == null ? `Com 7 dias de dados o Anel passa a comparar você com você. Faltam ${Math.max(0, 7 - a.nBase)}.`
      : st !== "normal" ? `${a.radar.signals.map((x: any) => x.label).join(", ")} fora do seu normal. Hidrate-se, durma cedo e pegue leve.`
      : v >= 70 ? `Seu corpo recuperou bem durante a noite.${bad && bad.score < 60 ? ` Só ${bad.label.toLowerCase()} puxou a nota para baixo.` : ""}`
      : `A recuperação ficou abaixo do seu normal${bad ? `, principalmente por ${bad.label.toLowerCase()}` : ""}. Priorize descanso e uma noite mais cedo.`;
    return { value: v ?? "–", pct: v, icon: MI.prontidao, caps: "Prontidão", headline, blurb };
  }
  if (m === "sono") {
    const v = a.sleepScore;
    const headline = !sl ? "Sem sono registrado" : late(sl.bed) && (v ?? 0) >= 65 ? "Boa noite, tarde demais" : v >= 85 ? "Noite excelente" : v >= 70 ? "Boa noite de sono" : v >= 60 ? "Noite razoável" : "Noite curta";
    const blurb = sl ? `${hm(sl.total)} dormidas${sl.deep ? ` e ${hm(sl.deep)} de sono profundo` : ""}${sl.bed ? `, você deitou às ${sl.bed}` : ""}.${late(sl.bed) ? " O horário também conta." : ""}` : "A noite de hoje ainda não chegou do anel.";
    return { value: v ?? "–", pct: v, icon: MI.sono, caps: "Sono", headline, blurb };
  }
  if (m === "atividade") {
    const v = a.activity;
    const w = d.workouts ?? [];
    const headline = v == null ? "Sem dados de atividade" : v >= 80 ? "No ritmo certo" : v >= 60 ? "Movimento moderado" : "Dia mais parado";
    const blurb = `${d.steps != null ? `${num(d.steps)} passos` : "Passos sem dados"}${w.length ? ` e ${w.map((x: any) => `${x.name.toLowerCase()} de ${x.min} min`).join(", ")}` : ""}.`;
    return { value: v ?? "–", pct: v, icon: MI.atividade, caps: "Atividade", headline, blurb };
  }
  if (m === "estresse") {
    // De manhã o dia ainda tem poucas horas: usa o de ontem até hoje ter 2 horas paradas medidas.
    const ontem = a.stress == null && prev?.a?.stress != null;
    const v = a.stress ?? prev?.a?.stress ?? null;
    const si = a.stressInfo ?? { hours: d.hrHours ?? 0, calm: 0, base: null };
    const headline = v == null ? "Ainda medindo" : v < 30 ? "Dia tranquilo" : v < 60 ? "Dia moderado" : "Dia puxado";
    const blurb = v == null
      ? `O estresse compara seus batimentos nas horas paradas (entre 8h e 22h, fora do sono e dos treinos) com o seu normal. Hoje: ${si.hours} ${si.hours === 1 ? "hora medida" : "horas medidas"}, ${si.calm} parada${si.calm === 1 ? "" : "s"}; precisa de 2.`
      : `${ontem ? "Valor de ontem; o de hoje aparece depois de 2 horas paradas medidas. " : ""}Mede quanto do dia seus batimentos ficaram acima do seu normal${si.base ? ` (${si.base} bpm parado)` : ""} sem você estar se mexendo.`;
    return { value: v ?? "–", pct: v, icon: MI.estresse, caps: ontem ? "Estresse ontem" : "Estresse", headline, blurb };
  }
  const st = a.radar.status;
  const headline = a.learning ? "Aprendendo seu padrão" : st === "alerta" ? "Pode estar chegando algo" : st === "atencao" ? "Vale ficar de olho" : "Tudo no seu normal";
  const blurb = a.learning ? "O radar liga quando houver 7 dias de dados para comparar."
    : st === "normal" ? "Temperatura, batimentos e VFC da noite estão dentro do seu padrão dos últimos 28 dias."
    : `${a.radar.signals.map((x: any) => x.txt).join("; ")}. Se aparecer febre, falta de ar ou dor forte, procure um médico.`;
  return { value: st === "normal" ? "OK" : "!", pct: st === "normal" ? 90 : st === "atencao" ? 60 : 35, icon: MI.radar, caps: "Radar de sintomas", headline, blurb };
}
const bgFor = (m: Metric, a: any) => {
  if (!a) return "amanhecer";
  if (m === "sono") return "noite";
  if (m === "estresse") return "lago";
  if (a.radar.status === "alerta") return "floresta";
  const r = a.readiness ?? 70;
  return r >= 80 ? "montanha" : r >= 60 ? "amanhecer" : "lago";
};
function Hoje({ s, reload, m, setM, go }: { s: Summary; reload: () => void; m: Metric; setM: (m: Metric) => void; go: (t: Tab) => void }) {
  const d = s.days[s.days.length - 1];
  const prev = s.days[s.days.length - 2];
  const a = d?.a;
  const [busy, setBusy] = useState(false);
  const ins = s.insight?.insight;
  if (!d) return <Empty />;
  const st = a.radar.status;
  const vals: Record<Metric, string | number> = { prontidao: a.readiness ?? "–", sono: a.sleepScore ?? "–", atividade: a.activity ?? "–", estresse: a.stress ?? prev?.a?.stress ?? "–", radar: st === "normal" ? "OK" : "!" };
  const h = heroFor(m, d, a, prev);
  const refresh = async () => { setBusy(true); try { await api("/api/insight", { method: "POST" }); await reload(); } finally { setBusy(false); } };
  const sig = new Set(a.radar.signals.map((x: any) => x.k));
  const B = a.base ?? {}, D = a.delta ?? {};
  const tiles = [
    { k: "temp", label: "Temperatura noturna", v: d.temp != null ? `${num(d.temp, 1)} °C` : "–", dt: deltaTxt(D.temp, "°C", 1) },
    { k: "rhr", label: "FC no sono", v: d.rhr != null ? `${d.rhr} bpm` : "–", dt: deltaTxt(D.rhr, "bpm") },
    { k: "hrv", label: "VFC noturna", v: d.hrv != null ? `${num(d.hrv)} ms` : "–", dt: deltaTxt(D.hrv, "ms", 0, D.hrv != null && B.hrv?.med ? (D.hrv / B.hrv.med) * 100 : undefined) },
    { k: "spo2", label: "Oxigênio", v: d.spo2 != null ? `${num(d.spo2)}%` : "–", dt: deltaTxt(D.spo2, "pts") },
    { k: "resp", label: "Respiração", v: d.resp != null ? `${num(d.resp, 1)} rpm` : "–", dt: deltaTxt(D.resp, "rpm", 1) },
    { k: "sono", label: "Sono", v: d.sleep ? hm(d.sleep.total) : "–", dt: d.sleep ? deltaTxt(D.sleep, "h", 1) : "sem dados" },
  ].map((t) => ({ ...t, color: sig.has(t.k) || (t.k === "spo2" && sig.has("spo2b")) ? WARN : t.dt === "aprendendo" || t.dt === "sem dados" ? "rgba(255,255,255,0.6)" : OK }));
  const word = (x: number) => (x >= 85 ? "Ótima" : x >= 70 ? "Boa" : x >= 60 ? "Regular" : "Baixa");
  return (
    <>
      <div className="chips2" role="tablist" aria-label="Indicadores">
        {(Object.keys(MLABEL) as Metric[]).map((k) => (
          <button key={k} role="tab" aria-selected={m === k} className={`chip2${m === k ? " on" : ""}${k === "radar" && st !== "normal" ? " " + st : ""}`} onClick={() => setM(k)}>
            <span className="disc"><Ico d={MI[k]} /><b>{vals[k]}</b></span>
            <span className="lab">{MLABEL[k]}</span>
          </button>
        ))}
      </div>
      <ArcHero {...h} />
      {a.learning && m !== "radar" && <p className="center small" style={{ opacity: 0.8, marginTop: 10 }}>Aprendendo seu padrão: {a.nBase} de 7 dias para comparar.</p>}

      <div className="stack">
        <section className="card2" aria-label="Seu agente">
          <div className="ahead">
            <span className="aico"><Ico d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" size={18} /></span>
            <span style={{ fontSize: 16, fontWeight: 500 }}>Seu agente</span>
            <span className="when">{fd(d.day)}</span>
          </div>
          {ins ? (
            <>
              <p className="atitle">{ins.titulo}</p>
              <p className="atext">{ins.resumo}</p>
              {ins.destaques?.length > 0 && <ul className="adest">{ins.destaques.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul>}
              {ins.sugestoes?.length > 0 && <div className="sugs">{ins.sugestoes.map((x: string, i: number) => <div key={i} className="sug">{x}</div>)}</div>}
              {ins.comparacao_historica && <p className="hist">{ins.comparacao_historica}</p>}
            </>
          ) : <p className="atext">Sem análise ainda.</p>}
          <button className="cta" onClick={() => go("agente")}>Conversar com o agente</button>
          <div className="afoot">
            <button className="link" onClick={refresh} disabled={busy}>{busy ? "Atualizando…" : "Atualizar análise"}</button>
            {s.insight?.source === "local" && <span> · análise automática</span>}
          </div>
          <p className="small" style={{ color: "rgba(255,255,255,0.6)", margin: "10px 0 0" }}>É um sinal, não um diagnóstico. Febre, falta de ar, dor forte ou SpO2 muito baixa: procure um médico.</p>
        </section>

        <section className="card2" aria-label="Radar de sintomas">
          <div className="rhead">
            <span className="ctitle">Radar de sintomas</span>
            <span className="badge" style={{ background: st === "normal" ? OK : st === "atencao" ? WARN : BAD }}>{STATUS[st]}</span>
          </div>
          <div className="csub">{a.learning ? `Aprendendo: ${a.nBase} de 7 dias com dados` : "Comparado com seus últimos 28 dias"}</div>
          <div className="tiles">
            {tiles.map((t) => (
              <div className="tile" key={t.k}>
                <div className="tl">{t.label}</div>
                <div className="tv">{t.v}</div>
                <div className="td" style={{ color: t.color }}>{t.dt}</div>
              </div>
            ))}
          </div>
          {a.similar?.length > 0 && <p className="small" style={{ margin: "14px 0 0", color: "rgba(255,255,255,0.75)" }}>Parecido com: {a.similar.map((x: any) => fd(x.day)).join(", ")}</p>}
        </section>

        <section className="card2" aria-label="O que pesou na nota">
          <div className="ctitle">O que pesou na nota</div>
          <div style={{ marginTop: 6 }}>
            {a.parts.map((p: any) => (
              <div className="contrib" key={p.k}>
                <div className="crow"><span>{p.label}</span><span className="cnote">{word(p.score)}</span></div>
                <div className="ctrack"><i style={{ width: `${Math.max(3, p.score)}%`, background: p.score < 60 ? "#F2B48A" : "#F6F1E8" }} /></div>
                {p.note && <div className="cdet">{p.note}</div>}
              </div>
            ))}
          </div>
        </section>

        {d.workouts?.length > 0 && <section className="card2"><div className="ctitle">Treinos</div>{d.workouts.map((w: any, i: number) => <div className="sig" key={i}><span>{nomeCurto(w.name)} · {w.start}</span><span className="mut">{w.min} min{w.avg ? ` · FC ${w.avg}` : ""}{w.kcal ? ` · ${w.kcal} kcal` : ""}</span></div>)}</section>}
      </div>
    </>
  );
}

function Empty() {
  return <section className="card" style={{ marginTop: 40 }}><h3>Nenhum dado ainda</h3><p className="mut">Configure o Health Auto Export para enviar seus dados. O endereço e o token estão em <b>Ajustes</b>.</p></section>;
}

/* ---------- Sono ---------- */
const STC: Record<string, string> = { deep: "#5b7cfa", core: "#8fb0ff", light: "#8fb0ff", rem: "#c3a7ff", awake: "#f2c66d", asleep: "#8fb0ff" };
function Sono({ s }: { s: Summary }) {
  const days = s.days.filter((d: Day) => d.sleep);
  const d = days[days.length - 1];
  const last30 = s.days.slice(-30);
  if (!d) return <Empty />;
  const sl = d.sleep;
  const lvl: Record<string, number> = { awake: 0, rem: 1, core: 2, light: 2, asleep: 2, deep: 3 };
  return (
    <>
      <ArcHero value={d.a.sleepScore ?? "–"} pct={d.a.sleepScore} icon={MI.sono} caps={`Sono · ${scoreWord(d.a.sleepScore)}`} headline={`${hm(sl.total)} de sono`} />
      <p className="center small" style={{ opacity: 0.8, marginTop: 10 }}>{fd(d.day)} · dormiu {sl.bed ?? "?"} · acordou {sl.wake ?? "?"} · fonte {/halo/i.test(sl.src) ? "anel HALO" : "Apple Watch"}</p>
      <section className="card">
        <div className="kicker">Hipnograma</div>
        {sl.stages?.length ? (() => {
          const t0 = Date.parse(sl.stages[0].s), t1 = Date.parse(sl.stages[sl.stages.length - 1].e), W = 340, H = 120;
          return <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Fases do sono ao longo da noite">
            {["Acordado", "REM", "Leve", "Profundo"].map((t, i) => <text key={t} x="0" y={14 + i * 30} fill="rgba(232,240,248,.5)" fontSize="9">{t}</text>)}
            {sl.stages.map((x: any, i: number) => { const a = 52 + ((Date.parse(x.s) - t0) / (t1 - t0)) * (W - 56), b = 52 + ((Date.parse(x.e) - t0) / (t1 - t0)) * (W - 56); const L = lvl[x.st] ?? 2; return <rect key={i} x={a} y={4 + L * 30} width={Math.max(1, b - a)} height={18} rx="3" fill={STC[x.st] ?? "#8fb0ff"} />; })}
          </svg>;
        })() : (
          <>
            <div style={{ display: "flex", height: 26, borderRadius: 10, overflow: "hidden", marginTop: 8 }}>
              {(["deep", "core", "rem", "awake"] as const).map((k) => sl[k] ? <div key={k} style={{ flex: sl[k], background: STC[k] }} title={k} /> : null)}
            </div>
            <p className="small mut" style={{ margin: "8px 0 0" }}>Os dados desta noite vieram resumidos (sem estágio por estágio). Com a automação ligada, o hipnograma aparece completo.</p>
          </>
        )}
        <div className="legend">
          <span><i style={{ background: STC.deep }} />Profundo {hm(sl.deep)}</span><span><i style={{ background: STC.core }} />Leve {hm(sl.core)}</span><span><i style={{ background: STC.rem }} />REM {hm(sl.rem)}</span><span><i style={{ background: STC.awake }} />Acordado {hm(sl.awake)}</span>
        </div>
        {sl.eff != null && <p className="small mut" style={{ margin: "8px 0 0" }}>Eficiência {Math.round(sl.eff * 100)}%</p>}
      </section>
      <section className="card">
        <div className="kicker">Últimos 30 dias</div>
        <svg className="chart" viewBox="0 0 340 140" role="img" aria-label="Horas de sono por noite">
          {[6, 8].map((h) => <g key={h}><line x1="0" x2="340" y1={130 - h * 12} y2={130 - h * 12} stroke="rgba(255,255,255,.12)" strokeDasharray="3 4" /><text x="336" y={126 - h * 12} fill="rgba(232,240,248,.5)" fontSize="9" textAnchor="end">{h}h</text></g>)}
          {last30.map((x: Day, i: number) => { const w = 340 / 30, sx = i * w + 1; if (!x.sleep) return null; let y = 130; return <g key={x.day}>{(["deep", "core", "rem"] as const).map((k) => { const v = x.sleep[k]; if (!v) return null; const h = v * 12; y -= h; return <rect key={k} x={sx} y={y} width={w - 2} height={h} fill={STC[k]} />; })}{!x.sleep.deep && !x.sleep.core && <rect x={sx} y={130 - x.sleep.total * 12} width={w - 2} height={x.sleep.total * 12} fill="#8fb0ff" />}</g>; })}
        </svg>
      </section>
      <section className="card">
        <div className="kicker">Horário de dormir</div>
        <svg className="chart" viewBox="0 0 340 120" role="img" aria-label="Horário em que você dormiu a cada noite">
          {[[22, "22h"], [23.5, "23h30"], [1, "1h"], [3, "3h"]].map(([h, t]) => { const yy = 10 + ((((h as number) + 24 - 21) % 24) / 7) * 100; return <g key={String(t)}><line x1="0" x2="340" y1={yy} y2={yy} stroke={t === "23h30" ? "rgba(127,214,176,.45)" : "rgba(255,255,255,.1)"} strokeDasharray="3 4" /><text x="2" y={yy - 3} fill="rgba(232,240,248,.5)" fontSize="9">{t}</text></g>; })}
          {last30.map((x: Day, i: number) => { if (!x.sleep?.bed) return null; const [h, m] = x.sleep.bed.split(":").map(Number); const v = ((h + m / 60 + 24 - 21) % 24); const yy = 10 + (Math.min(7, v) / 7) * 100; return <circle key={x.day} cx={12 + i * (320 / 29)} cy={yy} r="3.5" fill={v > 2.5 + 1.5 ? "#f2c66d" : "#9cc8ff"} />; })}
        </svg>
        <p className="small mut" style={{ margin: "6px 0 0" }}>Linha verde: 23h30. Dormir depois disso pesa na nota do sono, e variar muito o horário também.</p>
      </section>
    </>
  );
}

/* ---------- Tendências ---------- */
function Tend({ s }: { s: Summary }) {
  const [n, setN] = useState(30);
  const days = s.days.slice(-n);
  if (!days.length) return <Empty />;
  const B = (k: string) => (d: Day) => d.a.base[k];
  return (
    <>
      <h1 style={{ marginTop: 26 }}>Tendências</h1>
      <div style={{ marginTop: 14 }} className="seg" role="tablist">{[7, 30, 90].map((x) => <button key={x} role="tab" aria-selected={n === x} className={n === x ? "on" : ""} onClick={() => setN(x)}>{x} dias</button>)}</div>
      <div className="stack" style={{ marginTop: 18 }}>
        <TrendCard title="VFC" note="RMSSD do anel" days={days} get={(d) => d.hrv} base={B("hrv")} unit="ms" invertBad />
        <TrendCard title="FC de repouso" note="média dos 30 min mais baixos do sono" days={days} get={(d) => d.rhr} base={B("rhr")} unit="bpm" />
        <TrendCard title="Temperatura noturna" days={days} get={(d) => d.temp} base={B("temp")} unit="°C" k={2} />
        <TrendCard title="Respiração" days={days} get={(d) => d.resp} base={B("resp")} unit="rpm" k={1} />
        <TrendCard title="Oxigênio (SpO2)" days={days} get={(d) => d.spo2} base={B("spo2")} unit="%" k={1} invertBad />
        <TrendCard title="Sono" days={days} get={(d) => d.sleep?.total ?? null} base={B("sleep")} unit="" invertBad fmtV={hm} />
        <TrendCard title="VFC do Apple Watch" note="SDNN: escala diferente, fica separada" days={days} get={(d) => d.sdnn} base={B("sdnn")} unit="ms" invertBad />
      </div>
    </>
  );
}

/* ---------- Agente ---------- */
function Agente({ s, ask, clearAsk }: { s: Summary; ask?: string; clearAsk?: () => void }) {
  const [msgs, setMsgs] = useState<{ role: string; text: string }[]>([]);
  const [text, setText] = useState(""), [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const sent = useRef(false);
  useEffect(() => { api("/api/chat").then((j) => setMsgs((m) => [...j.messages, ...m])).catch(() => {}); }, []);
  useEffect(() => { requestAnimationFrame(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" })); }, [msgs, busy]);
  const send = async (t = text) => {
    t = t.trim(); if (!t || busy) return;
    setMsgs((m) => [...m, { role: "user", text: t }]); setText(""); setBusy(true);
    try { const r = await api("/api/chat", { method: "POST", body: JSON.stringify({ text: t }) }); setMsgs((m) => [...m, { role: "agent", text: r.reply + (r.registered?.length ? `\n\nRegistrei: ${r.registered.join(", ")}.` : "") }]); }
    catch { setMsgs((m) => [...m, { role: "agent", text: "Não consegui responder agora. Tenta de novo." }]); }
    finally { setBusy(false); }
  };
  useEffect(() => { if (ask && !sent.current) { sent.current = true; clearAsk?.(); send(ask); } }, [ask]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <h1 style={{ marginTop: 26 }}>Agente</h1>
      <p className="mut small">Pergunte sobre seus dados ou registre como está se sentindo. O que você contar entra na análise dos próximos dias.</p>
      {s.symptoms.length > 0 && <section className="card"><div className="kicker">Registros dos últimos 30 dias</div>{s.symptoms.slice(-6).map((x, i) => <div className="sig" key={i}><span>{x.text}</span><span className="mut small">{fd(x.day)}</span></div>)}</section>}
      <div className="chat">
        {msgs.length === 0 && <div className="chips">{["Como estou hoje comparado ao meu normal?", "Estou com dor de garganta", "Posso treinar pesado hoje?", "Como foi meu sono na última semana?"].map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}</div>}
        {msgs.map((m, i) => <div key={i} className={`msg ${m.role === "user" ? "user" : "agent"}`}>{m.text}</div>)}
        {busy && <div className="msg agent"><span className="typing"><i /><i /><i /></span></div>}
        <div ref={end} />
      </div>
      <form className="compose" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <textarea rows={1} value={text} onChange={(e) => setText(e.target.value)} placeholder="Escreva para o Anel" aria-label="Mensagem" onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} />
        <button className="btn primary" disabled={busy || !text.trim()}>Enviar</button>
      </form>
    </>
  );
}

/* ---------- Treinos ---------- */
type TP = { goal: number; z: number[] };
const TP_DEF: TP = { goal: 4, z: [139, 152, 165, 178] };
const loadTP = (): TP => {
  try { const j = JSON.parse(localStorage.getItem("anel.treinos") || "{}"); return { goal: Number(j.goal) > 0 ? Number(j.goal) : TP_DEF.goal, z: Array.isArray(j.z) && j.z.length === 4 && j.z.every((x: any) => Number(x) > 0) ? j.z.map(Number) : TP_DEF.z }; }
  catch { return TP_DEF; }
};
const saveTP = (t: TP) => { try { localStorage.setItem("anel.treinos", JSON.stringify(t)); } catch {} };
const ZCOR = ["#7FB2E5", "#8FD9C8", "#E4E58A", "#F2B48A", "#E58A9A"];
const NA = "—";
const addDay = (day: string, n: number) => new Date(Date.parse(day + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const durTxt = (min: number) => (min < 60 ? `${Math.round(min)} min` : `${Math.floor(min / 60)}h${String(Math.round(min % 60)).padStart(2, "0")}`);
const dataLonga = (iso: string) => new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Belem", day: "numeric", month: "long" });
const hhmm = (iso: string) => new Date(iso).toLocaleTimeString("pt-BR", { timeZone: "America/Belem", hour: "2-digit", minute: "2-digit" });
const pctTxt = (x: number) => `${Math.abs(Math.round(x))}% ${x >= 0 ? "acima" : "abaixo"}`;

function zonas(hr: { t: number; v: number; s: number }[], z: number[]) {
  const sec = [0, 0, 0, 0, 0];
  for (const p of hr) { const i = p.v <= z[0] ? 0 : p.v <= z[1] ? 1 : p.v <= z[2] ? 2 : p.v <= z[3] ? 3 : 4; sec[i] += p.s; }
  const rng = [`até ${z[0]}`, `${z[0] + 1}–${z[1]}`, `${z[1] + 1}–${z[2]}`, `${z[2] + 1}–${z[3]}`, `${z[3] + 1}+`];
  return sec.map((s, i) => ({ name: `Zona ${i + 1}`, range: rng[i], s, color: ZCOR[i] }));
}

function Workout({ w, hr, tp, title }: { w: any; hr: any[] | null; tp: TP; title: string }) {
  const zs = hr ? zonas(hr, tp.z) : null;
  const tot = zs ? zs.reduce((a, z) => a + z.s, 0) : 0;
  const forca = /força|core|funcional/i.test(w.name);
  const note = zs && tot > 0 && forca && zs[0].s / tot > 0.7 ? "Normal pra musculação ficar quase todo em zona 1: o esforço é em séries curtas. O que pesa na carga é a duração e a frequência." : null;
  return (
    <section className="card2" aria-label={title}>
      <div className="wtop"><span className="kick">{title}</span><span className="mut2">{/watch/i.test(w.src) ? "Apple Watch" : w.src || NA}</span></div>
      <div className="wname">{w.name}</div>
      <div className="mut2" style={{ marginTop: 4, fontSize: 14 }}>{dataLonga(w.start)} · {hhmm(w.start)} às {hhmm(w.end)}</div>
      <div className="wgrid">
        <div><span>Duração</span><b>{w.min != null ? `${w.min} min` : NA}</b></div>
        <div><span>Calorias ativas</span><b>{w.kcal != null ? `${w.kcal} kcal` : NA}</b></div>
        <div><span>FC média</span><b>{w.avg != null ? `${w.avg} bpm` : NA}</b></div>
        <div><span>FC máxima</span><b>{w.max != null ? `${w.max} bpm` : NA}</b></div>
      </div>
      <div className="kick" style={{ marginTop: 22 }}>Zonas de frequência</div>
      <div className="zbar">{zs && tot > 0 && zs.map((z, i) => z.s > 0 && <i key={i} style={{ width: `${(z.s / tot) * 100}%`, background: z.color }} />)}</div>
      <div className="zlist">
        {(zs ?? zonas([], tp.z)).map((z, i) => (
          <div key={i}><span className="zdot" style={{ background: z.color }} /><span style={{ flex: 1 }}>{z.name} <span className="mut2">{z.range}</span></span><span className="tab">{hr == null ? "…" : tot > 0 ? mmss(z.s) : NA}</span></div>
        ))}
      </div>
      {hr != null && tot === 0 && <p className="wnote">Este treino chegou sem a FC minuto a minuto, então não dá pra separar as zonas.</p>}
      {note && <p className="wnote">{note}</p>}
    </section>
  );
}

function Treinos({ s, ask }: { s: Summary; ask: (q: string) => void }) {
  const [t, setT] = useState<any>(null), [err, setErr] = useState(false);
  const [sel, setSel] = useState<any>(null), [selHr, setSelHr] = useState<any[] | null>(null);
  const [tp] = useState<TP>(() => loadTP()), [todos, setTodos] = useState(false);
  useEffect(() => { api("/api/treinos").then(setT).catch(() => setErr(true)); }, []);
  const abrir = (w: any) => {
    setSel(w); setSelHr(null); window.scrollTo({ top: 0, behavior: "smooth" });
    api(`/api/treinos?hr=${encodeURIComponent(w.start)}`).then((j) => setSelHr(j.hr)).catch(() => setSelHr([]));
  };

  const d = s.days[s.days.length - 1], a = d?.a;
  const r = a?.readiness as number | null | undefined;
  const D = a?.delta ?? {}, B = a?.base ?? {};
  const hrvP = D.hrv != null && B.hrv?.med ? (D.hrv / B.hrv.med) * 100 : null;
  const partes: string[] = [];
  if (hrvP != null) partes.push(Math.abs(hrvP) < 5 ? "Sua VFC está no seu normal" : `Sua VFC está ${pctTxt(hrvP)} do normal`);
  if (D.rhr != null) partes.push(Math.abs(D.rhr) < 2 ? "a FC de repouso está estável" : `a FC de repouso ${D.rhr < 0 ? "caiu" : "subiu"} ${Math.abs(Math.round(D.rhr))} bpm`);
  const base = partes.length ? partes.join(" e ") + ". " : "";
  const alerta = a?.radar?.status && a.radar.status !== "normal";
  const hero = r == null ? { h: "Esperando a noite de hoje", p: "Sem nota de prontidão hoje. Assim que a noite for medida, eu digo como está seu corpo pra treinar." }
    : alerta ? { h: "Seu corpo pede descanso", p: base + "O radar de sintomas está em atenção: prefira algo leve ou descanse hoje." }
    : r >= 80 ? { h: "Corpo pronto pra treinar", p: base + "Hoje dá pra fazer um treino forte." }
    : r >= 65 ? { h: "Dá pra treinar, sem exagero", p: base + "Treine no seu ritmo, sem buscar recorde hoje." }
    : { h: "Hoje é dia de recuperar", p: base + "Prefira um treino leve, mobilidade ou descanso." };

  const ws: any[] = t?.workouts ?? [];
  const dow = new Date(s.today + "T12:00:00Z").getUTCDay();
  const seg = addDay(s.today, -((dow + 6) % 7));
  const semana = Array.from({ length: 7 }, (_, i) => addDay(seg, i));
  const diaW = (w: any) => belemDay(new Date(w.start));
  const naSemana = ws.filter((w) => diaW(w) >= semana[0] && diaW(w) <= semana[6]);
  const dias = new Set(naSemana.map(diaW));
  const ativo = naSemana.reduce((x, w) => x + (w.min ?? 0), 0);
  const falta = tp.goal - naSemana.length;
  const metaTxt = falta > 0 ? `Meta: ${tp.goal} treinos. ${falta === 1 ? "Falta 1" : `Faltam ${falta}`}${r != null && r >= 80 && !dias.has(s.today) ? ", e hoje é um bom dia: sua prontidão está alta." : "."}` : `Meta de ${tp.goal} treinos batida. Agora é dormir bem pra recuperar.`;

  // Treino × recuperação: noites depois de dias com treino, comparadas com o seu normal.
  const byDay = new Map(s.days.map((x: any) => [x.day, x]));
  const comTreino = new Set(ws.map(diaW));
  const p1: number[] = [], p2: number[] = [], sl: number[] = [];
  for (const day of comTreino) {
    const n1: any = byDay.get(addDay(day, 1));
    const v = n1?.a?.delta?.hrv, b = n1?.a?.base?.hrv?.med;
    if (v != null && b) { p1.push((v / b) * 100); if (n1.a.delta.sleep != null) sl.push(n1.a.delta.sleep); }
    const n2: any = byDay.get(addDay(day, 2));
    if (!comTreino.has(addDay(day, 1)) && n2?.a?.delta?.hrv != null && n2.a.base?.hrv?.med) p2.push((n2.a.delta.hrv / n2.a.base.hrv.med) * 100);
  }
  const mean = (x: number[]) => (x.length ? x.reduce((a2, b2) => a2 + b2, 0) / x.length : null);
  const m1 = mean(p1), m2 = p2.length >= 2 ? mean(p2) : null, ms = mean(sl);
  let rec: { h: string; p: string };
  if (m1 == null || p1.length < 2) rec = { h: "Ainda aprendendo", p: `Preciso de pelo menos 2 noites medidas depois de um treino (tenho ${p1.length}). Com mais alguns treinos eu mostro como seu corpo reage.` };
  else {
    const h = m1 >= -5 ? (m2 != null && m2 >= -5 ? "Depois de treinar, você recupera em uma noite." : "Seus treinos não derrubam sua recuperação.") : m1 >= -12 ? "O treino pesa um pouco na noite seguinte." : "Seus treinos estão pesando na recuperação.";
    let p = `Nas ${p1.length} noites depois de treinar, sua VFC ficou em média ${pctTxt(m1)} do seu normal`;
    if (ms != null && Math.abs(ms) >= 0.1) p += ` e você dormiu ${durTxt(Math.abs(ms) * 60)} ${ms > 0 ? "a mais" : "a menos"}`;
    p += ".";
    if (m2 != null) p += ` Na segunda noite, ficou ${Math.abs(m2) < 5 ? "no normal" : pctTxt(m2) + " do normal"}.`;
    rec = { h, p };
  }

  const last = ws[0];
  const fmtVo2 = t?.vo2?.v != null ? Number(t.vo2.v).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : NA;
  return (
    <>
      <div className="thero">
        <div className="kick">Treinos</div>
        <h1>{hero.h}</h1>
        <p>{hero.p}</p>
      </div>
      <div className="tnums">
        <div><b>{t ? naSemana.length : "…"}</b><span>{naSemana.length === 1 ? "treino" : "treinos"} na semana</span></div>
        <div><b>{t ? (ativo ? durTxt(ativo) : NA) : "…"}</b><span>tempo ativo</span></div>
        <div><b>{t ? fmtVo2 : "…"}</b><span>VO2 máx</span></div>
      </div>
      <div className="stack" style={{ marginTop: 40 }}>
        {err && <section className="card2"><p>Não consegui carregar os treinos agora.</p></section>}
        {sel && (
          <>
            <button className="link" style={{ alignSelf: "flex-start" }} onClick={() => setSel(null)}>← Voltar aos treinos</button>
            <Workout w={sel} hr={selHr} tp={tp} title="Treino" />
          </>
        )}
        {!sel && (
          <>
            <section className="card2" aria-label="Esta semana">
              <div className="ctitle">Esta semana</div>
              <div className="week">
                {semana.map((day, i) => {
                  const done = dias.has(day), hoje = day === s.today;
                  return (
                    <div key={day} aria-label={`${["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"][i]}${done ? ", treinou" : ""}${hoje ? ", hoje" : ""}`}>
                      <span className={`wd${done ? " done" : ""}${hoje ? " today" : ""}`}>{done ? "✓" : ""}</span>
                      <span className="wl">{"STQQSSD"[i]}</span>
                    </div>
                  );
                })}
              </div>
              <p className="wnote">{t ? metaTxt : "…"}</p>
            </section>
            {t && (last ? <Workout w={last} hr={t.lastHr ?? []} tp={tp} title="Último treino" /> : <section className="card2"><div className="ctitle">Último treino</div><p className="wnote">Nenhum treino recebido ainda. Inclua Workouts na automação do Health Auto Export.</p></section>)}
          </>
        )}
        <section className="card2" aria-label="Treino e recuperação">
          <div className="ahead">
            <span className="aico"><Ico d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" size={18} /></span>
            <span style={{ fontSize: 16, fontWeight: 500 }}>Treino × recuperação</span>
          </div>
          <p className="atitle">{t ? rec.h : "…"}</p>
          {t && <p className="atext">{rec.p}</p>}
          <button className="cta" onClick={() => ask("Como meus treinos afetam minha recuperação? Compare minha VFC e meu sono nas noites depois de treinar com o meu normal.")}>Perguntar ao agente</button>
        </section>
        <section className="card2" aria-label="Histórico">
          <div className="ctitle">Histórico</div>
          <div className="hist2">
            {t && ws.length === 0 && <p className="wnote">Sem treinos ainda.</p>}
            {(todos ? ws : ws.slice(0, 8)).map((w) => (
              <button key={w.id} className={sel?.id === w.id ? "on" : ""} onClick={() => abrir(w)}>
                <span className="wico"><Ico d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12" size={20} /></span>
                <span style={{ flex: 1, minWidth: 0, textAlign: "left" }}><span className="hn">{w.name}</span><span className="hs">{dataLonga(w.start)}</span></span>
                <span style={{ textAlign: "right" }}><span className="hn">{w.min != null ? `${w.min} min` : NA}</span><span className="hs">{w.kcal != null ? `${w.kcal} kcal` : NA}</span></span>
              </button>
            ))}
          </div>
          {ws.length > 8 && <button className="link" style={{ marginTop: 12 }} onClick={() => setTodos(!todos)}>{todos ? "Mostrar menos" : `Ver todos (${ws.length})`}</button>}
        </section>
      </div>
    </>
  );
}

/* ---------- Envios e medições ---------- */
const MET: Record<string, [string, string, number]> = {
  heart_rate: ["Frequência cardíaca", "bpm", 0], resting_heart_rate: ["FC de repouso", "bpm", 0],
  heart_rate_variability_rmssd: ["VFC (RMSSD, anel)", "ms", 0], heart_rate_variability: ["VFC (SDNN, Watch)", "ms", 0],
  body_temperature: ["Temperatura corporal", "°C", 2], apple_sleeping_wrist_temperature: ["Temperatura do pulso", "°C", 2],
  blood_oxygen_saturation: ["Oxigênio (SpO2)", "%", 0], respiratory_rate: ["Respiração", "rpm", 1],
  step_count: ["Passos", "", 0], active_energy: ["Energia ativa", "kcal", 0], basal_energy_burned: ["Energia basal", "kcal", 0],
  vo2_max: ["VO2 máx", "", 1], sleep_analysis: ["Sono", "h", 1], sleep_stage: ["Fases do sono", "", 0],
  walking_running_distance: ["Distância", "km", 2], apple_exercise_time: ["Minutos de exercício", "min", 0], apple_stand_hour: ["Horas em pé", "", 0],
};
const metName = (k: string) => MET[k]?.[0] ?? k.replace(/_/g, " ");
const metVal = (k: string, v: number | null) => {
  if (v == null) return "–";
  const [, u, d] = MET[k] ?? ["", "", 1];
  if (k === "sleep_analysis") return hm(v);
  return `${v.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d })}${u ? " " + u : ""}`;
};
const hora = (v: string | null) => { const d = toDate(v); return d ? d.toLocaleTimeString("pt-BR", { timeZone: "America/Belem", hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "–"; };
const diaHora = (v: string | null) => { const d = toDate(v); if (!d) return "–"; const h = hora(v); return belemDay(d) === belemDay(new Date()) ? h : `${d.toLocaleDateString("pt-BR", { timeZone: "America/Belem", day: "numeric", month: "short" })} ${h}`; };
const diaSo = (v: string | null) => { const d = toDate(v); if (!d) return "–"; return belemDay(d) === belemDay(new Date()) ? "hoje (resumo)" : `${d.toLocaleDateString("pt-BR", { timeZone: "UTC", day: "numeric", month: "short" })} (resumo)`; };
const MAIN = ["heart_rate", "heart_rate_variability_rmssd", "heart_rate_variability", "resting_heart_rate", "body_temperature", "apple_sleeping_wrist_temperature", "blood_oxygen_saturation", "respiratory_rate", "sleep_analysis", "step_count", "active_energy"];
const kb = (b: number) => (b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1).replace(".", ",")} KB` : `${(b / 1048576).toFixed(1).replace(".", ",")} MB`);

function Envios() {
  const [d, setD] = useState<any>(null), [open, setOpen] = useState<number | null>(null), [err, setErr] = useState(false), [maisM, setMaisM] = useState(false);
  const load = useCallback(() => api("/api/log").then((j) => { setD(j); setErr(false); }).catch(() => setErr(true)), []);
  useEffect(() => { load(); const t = setInterval(load, 20000); return () => clearInterval(t); }, [load]);
  return (
    <>
      <h1 style={{ marginTop: 26 }}>Envios e medições</h1>
      <p className="small" style={{ color: "rgba(255,255,255,.75)", margin: "8px 0 0" }}>O que o Health Auto Export mandou para cá, com a hora. Atualiza sozinho a cada 20 segundos.</p>
      {err && <p className="small" style={{ color: "var(--bad)" }}>Não consegui carregar agora.</p>}
      {!d ? <p className="mut" style={{ marginTop: 30 }}>Carregando…</p> : (
        <div className="stack" style={{ marginTop: 18 }}>
          <section className="card2">
            <div className="ctitle">Últimas medições</div>
            <div className="csub">O valor mais recente de cada métrica e quando foi medido</div>
            {d.ultimas.length === 0 ? <p className="csub" style={{ marginTop: 12 }}>Nada recebido ainda.</p> : (
              <div style={{ marginTop: 10 }}>
                {d.ultimas.filter((u: any) => MAIN.includes(u.metric) || maisM).sort((a: any, b: any) => (MAIN.indexOf(a.metric) + 1 || 99) - (MAIN.indexOf(b.metric) + 1 || 99)).map((u: any) => (
                  <div className="lrow" key={u.metric}>
                    <div><div>{metName(u.metric)}</div><div className="lsub">{/halo/i.test(u.src) ? "anel HALO" : u.src}{u.agg ? " · resumo do dia" : ""}</div></div>
                    <div style={{ textAlign: "right" }}><div className="lval">{metVal(u.metric, u.v)}</div><div className="lsub">{u.agg ? diaSo(u.ts) : diaHora(u.ts)}</div></div>
                  </div>
                ))}
                {d.ultimas.some((u: any) => !MAIN.includes(u.metric)) && <button className="link" style={{ marginTop: 8 }} onClick={() => setMaisM(!maisM)}>{maisM ? "Mostrar só as principais" : `Ver outras métricas (${d.ultimas.filter((u: any) => !MAIN.includes(u.metric)).length})`}</button>}
              </div>
            )}
          </section>
          <section className="card2">
            <div className="ctitle">Envios recebidos</div>
            <div className="csub">{d.envios.length ? `Os últimos ${d.envios.length}, do mais novo para o mais antigo. Toque para ver as métricas.` : "Nenhum envio registrado ainda. Os envios passam a aparecer aqui a partir desta versão."}</div>
            <div style={{ marginTop: 10 }}>
              {d.envios.map((e: any) => {
                const ks = Object.keys(e.metrics).sort((a, b) => e.metrics[b] - e.metrics[a]);
                return (
                  <button key={e.id} className="lrow lbtn" aria-expanded={open === e.id} onClick={() => setOpen(open === e.id ? null : e.id)}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center", width: "100%" }}>
                      <i className={`ldot${e.ok ? "" : " bad"}`} />
                      <div style={{ flex: 1, textAlign: "left" }}>
                        <div>{diaHora(e.at)}</div>
                        <div className="lsub">{e.ok ? `${e.samples} medições${e.workouts ? ` · ${e.workouts} treinos` : ""} · ${ks.length} métricas` : `erro: ${e.error ?? "falhou"}`}</div>
                      </div>
                      <div className="lsub" style={{ textAlign: "right" }}>{kb(e.bytes)}{e.ms != null ? <><br />{e.ms} ms</> : null}</div>
                    </div>
                    {open === e.id && (
                      <div className="ldet">
                        {e.first && <div className="lsub" style={{ marginBottom: 6 }}>Medições de {diaHora(e.first)} a {diaHora(e.last)}</div>}
                        {ks.length ? ks.map((k) => <div key={k} className="lkv"><span>{metName(k)}</span><span>{e.metrics[k]}</span></div>) : <div className="lsub">Envio vazio (nenhuma medição nova).</div>}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

/* ---------- Ajustes ---------- */
function TreinoCfg() {
  const [tp, setTp] = useState<TP>(TP_DEF), [ok, setOk] = useState("");
  useEffect(() => { setTp(loadTP()); }, []);
  const z = tp.z;
  const valido = tp.goal >= 1 && tp.goal <= 14 && z.every((x, i) => x >= 60 && x <= 230 && (i === 0 || x > z[i - 1]));
  const set = (i: number, v: string) => setTp((t) => ({ ...t, z: t.z.map((x, j) => (j === i ? Number(v) || 0 : x)) }));
  return (
    <section className="card">
      <div className="kicker">Treinos</div>
      <label className="small mut" htmlFor="meta">Meta de treinos por semana</label>
      <input id="meta" className="field" type="number" inputMode="numeric" min={1} max={14} value={tp.goal || ""} onChange={(e) => setTp({ ...tp, goal: Number(e.target.value) || 0 })} />
      <p className="small mut" style={{ margin: "12px 0 0" }}>Zonas de frequência cardíaca: limite de cima de cada zona, em bpm. A zona 5 é tudo acima da zona 4. O padrão é o do Apple Watch.</p>
      <div className="zcfg">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}><label htmlFor={`z${i}`}>Zona {i + 1} até</label><input id={`z${i}`} className="field" type="number" inputMode="numeric" value={z[i] || ""} onChange={(e) => set(i, e.target.value)} /></div>
        ))}
      </div>
      {!valido && <p className="small" style={{ color: "var(--bad)", margin: "8px 0 0" }}>A meta vai de 1 a 14, e cada zona precisa terminar acima da anterior (entre 60 e 230 bpm).</p>}
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <button className="btn" disabled={!valido} onClick={() => { saveTP(tp); setOk("Salvo neste aparelho"); setTimeout(() => setOk(""), 2000); }}>Salvar</button>
        <button className="link" onClick={() => { setTp(TP_DEF); saveTP(TP_DEF); setOk("Voltou ao padrão"); setTimeout(() => setOk(""), 2000); }}>Usar padrão</button>
        {ok && <span className="small" style={{ color: "var(--ok)" }}>{ok}</span>}
      </div>
    </section>
  );
}

function Config({ reload, onLogout }: { reload: () => void; onLogout: () => void }) {
  const [c, setC] = useState<any>(null), [show, setShow] = useState(false), [name, setName] = useState(""), [msg, setMsg] = useState(""), [imp, setImp] = useState("");
  const load = useCallback(() => api("/api/settings").then((j) => { setC(j); setName(j.name); }), []);
  useEffect(() => { load(); }, [load]);
  if (!c) return <p className="mut" style={{ marginTop: 40 }}>Carregando…</p>;
  const copy = async (t: string) => { try { await navigator.clipboard.writeText(t); setMsg("Copiado"); setTimeout(() => setMsg(""), 1500); } catch {} };
  return (
    <>
      <h1 style={{ marginTop: 26 }}>Ajustes</h1>
      <section className="card">
        <div className="kicker">Sincronização</div>
        <p>Última: <b>{quando(c.lastSync)}</b></p>
        <p className="small mut">{c.days} dias com dados{c.first ? ` (${String(c.first).slice(0, 10)} a ${String(c.last).slice(0, 10)})` : ""} · {c.envios} envio(s) recebido(s) · IA {c.ia ? "ligada" : "desligada"}</p>
      </section>
      <section className="card">
        <div className="kicker">Health Auto Export · REST API</div>
        <p className="small mut" style={{ margin: 0 }}>URL</p>
        <div className="code">{c.endpoint}</div>
        <button className="link" onClick={() => copy(c.endpoint)}>Copiar URL</button>
        <p className="small mut" style={{ margin: "12px 0 0" }}>Header</p>
        <div className="code">Authorization: Bearer {show ? c.token : "••••••••••••••••"}</div>
        <div style={{ display: "flex", gap: 14 }}>
          <button className="link" onClick={() => setShow(!show)}>{show ? "Esconder" : "Mostrar token"}</button>
          <button className="link" onClick={() => copy(c.token)}>Copiar token</button>
          <button className="link" style={{ color: "var(--bad)" }} onClick={async () => { if (confirm("Gerar um token novo? O antigo para de funcionar e você precisa trocar no Health Auto Export.")) { await api("/api/settings", { method: "POST", body: JSON.stringify({ action: "token" }) }); load(); } }}>Gerar novo</button>
        </div>
        {msg && <p className="small" style={{ color: "var(--ok)", margin: "8px 0 0" }}>{msg}</p>}
        <ol className="small mut" style={{ paddingLeft: 18, marginBottom: 0 }}>
          <li>No app Health Auto Export: Automações → nova automação → <b>REST API</b>.</li>
          <li>Cole a URL acima. Em Headers, adicione <b>Authorization</b> com o valor <b>Bearer</b> + espaço + token.</li>
          <li>Formato <b>JSON</b>, versão 2. Dados: Health Metrics (e Workouts). Agrupamento: <b>nenhum / padrão</b> (sem agrupar por dia).</li>
          <li>Métricas: VFC, frequência cardíaca, FC de repouso, temperatura corporal, temperatura do pulso, frequência respiratória, oxigênio no sangue, análise do sono, passos, energia ativa, VO2 máx.</li>
          <li>Período: "desde a última sincronização"; frequência: a cada hora.</li>
        </ol>
      </section>
      <section className="card">
        <div className="kicker">Importar arquivo</div>
        <p className="small mut">Para a carga inicial: exporte do Health Auto Export em JSON (30 a 90 dias) e escolha o arquivo aqui.</p>
        <label className="btn" style={{ display: "inline-block" }}>
          {imp || "Escolher arquivo .json"}
          <input type="file" accept=".json,application/json" style={{ display: "none" }} onChange={async (e) => {
            const f = e.target.files?.[0]; if (!f) return;
            setImp("Enviando…");
            try {
              const r = await fetch("/api/ingest", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${c.token}` }, body: await f.text() });
              const j = await r.json();
              setImp(r.ok ? `Importado: ${j.amostras} amostras, ${j.treinos} treinos` : `Erro: ${j.error}`);
              if (r.ok) { load(); reload(); }
            } catch { setImp("Erro ao enviar o arquivo"); }
            e.target.value = "";
          }} />
        </label>
      </section>
      <TreinoCfg />
      <section className="card">
        <div className="kicker">Perfil</div>
        <label className="small mut" htmlFor="nm">Como o agente te chama</label>
        <input id="nm" className="field" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn" onClick={async () => { await api("/api/settings", { method: "POST", body: JSON.stringify({ name }) }); reload(); setMsg("Salvo"); }}>Salvar</button>
        <p className="small mut" style={{ margin: "12px 0 0" }}>Conta: {c.email}</p>
        <button className="btn" style={{ marginTop: 10 }} onClick={onLogout}>Sair</button>
      </section>
      <p className="small mut center" style={{ margin: "20px 0" }}>O Anel mostra sinais, não diagnósticos. Em caso de dúvida sobre sua saúde, fale com um médico.</p>
    </>
  );
}

/* ---------- nome no topo (editável) ---------- */
function Brand({ name, onSave }: { name: string; onSave: (v: string) => Promise<void> }) {
  const [ed, setEd] = useState(false), [v, setV] = useState(name);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (!ed) setV(name); }, [name, ed]);
  useEffect(() => { if (ed) ref.current?.select(); }, [ed]);
  const done = async () => { setEd(false); const t = v.trim(); if (t && t !== name) await onSave(t).catch(() => setV(name)); else setV(name); };
  // Nomes longos: menos espaçamento e recuo, mesma fonte.
  const fit = (n: string) => (n.length <= 6 ? undefined : n.length <= 9 ? { letterSpacing: ".2em", paddingLeft: 40 } : { letterSpacing: ".1em", fontSize: n.length <= 14 ? 18 : 15, paddingLeft: 24 });
  if (!ed) return <button className="mark" style={fit(name)} aria-label={`${name}. Toque para mudar o nome`} onClick={() => setEd(true)}>{name}</button>;
  return (
    <input ref={ref} className="mark markin" value={v} maxLength={24} aria-label="Nome no topo" autoCapitalize="characters" enterKeyHint="done"
      onChange={(e) => setV(e.target.value)} onBlur={done} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); if (e.key === "Escape") { setV(name); setEd(false); } }} />
  );
}

/* ---------- app ---------- */
export default function Page() {
  const [auth, setAuth] = useState<"?" | "in" | "out">("?");
  const [s, setS] = useState<Summary | null>(null);
  const [tab, setTab] = useState<Tab>("hoje");
  const [err, setErr] = useState("");
  const load = useCallback(async () => {
    try { const j = await api("/api/summary"); setS(j); setAuth("in"); setErr(""); return j as Summary; }
    catch (e: any) { if (e.status === 401) setAuth("out"); else { setErr("Não consegui carregar seus dados agora."); setAuth("in"); } }
  }, []);
  useEffect(() => { load(); if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {}); }, [load]);
  useEffect(() => { window.scrollTo(0, 0); }, [tab]);

  const [syncing, setSyncing] = useState(false), [toast, setToast] = useState(""), [menu, setMenu] = useState(false);
  const [m, setM] = useState<Metric>("prontidao");
  const [ask, setAsk] = useState("");
  const bg = useMemo(() => {
    if (tab === "sono") return "noite";
    if (tab === "treinos") return "amanhecer";
    return bgFor(tab === "hoje" ? m : "prontidao", s?.days[s.days.length - 1]?.a);
  }, [s, tab, m]);

  if (auth === "?") return <div className="app"><div className="hero" style={{ backgroundImage: "url(/bg/amanhecer.jpg)" }} /></div>;
  if (auth === "out") return <Login onDone={load} />;
  const sync = async () => {
    setSyncing(true);
    const t0 = Date.now();
    const j = await load();
    await new Promise((r) => setTimeout(r, Math.max(0, 700 - (Date.now() - t0))));
    setSyncing(false);
    setToast(j ? `Atualizado · último envio do iPhone ${quando(j.lastSync)}` : "Não consegui atualizar agora");
    setTimeout(() => setToast(""), 3500);
  };
  const share = async () => {
    const ins = s?.insight?.insight;
    const text = ins ? `${ins.titulo}. ${ins.resumo}` : "Anel";
    try { if (navigator.share) await navigator.share({ title: "Anel", text }); else await navigator.clipboard.writeText(text); } catch {}
  };
  return (
    <div className="app">
      <div className="hero" style={{ backgroundImage: `url(/bg/${bg}.jpg)` }} />
      <div className="wrap">
        <header className="bar2">
          <button aria-label="Menu" aria-expanded={menu} className="ib" onClick={() => setMenu(!menu)}><Ico d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" size={26} sw={1.5} /></button>
          <Brand name={s?.appName ?? "Anel"} onSave={async (v) => { const j = await api("/api/settings", { method: "POST", body: JSON.stringify({ appName: v }) }); setS((x) => (x ? { ...x, appName: j.appName } : x)); }} />
          <div style={{ display: "flex", gap: 2 }}>
            <button aria-label="Compartilhar análise" className="ib" onClick={share}><Ico d="M12 15V4M8 8l4-4 4 4M5 12v7h14v-7" size={24} sw={1.5} /></button>
            <button aria-label="Atualizar dados" className={`ib${syncing ? " spin" : ""}`} disabled={syncing} onClick={sync}><Ico d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4.5h-4.5" size={25} sw={1.6} /></button>
          </div>
        </header>
        {menu && (
          <>
            <div className="scrim" onClick={() => setMenu(false)} />
            <nav className="menu" aria-label="Menu">
              <button onClick={() => { setTab("log"); setMenu(false); }}><Ico d="M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4" size={20} />Envios e medições</button>
              <button onClick={() => { setTab("config"); setMenu(false); }}><Ico d={IC.config} size={20} />Ajustes</button>
            </nav>
          </>
        )}
        {toast && <div className="toast" role="status">{toast}</div>}
        {err && <section className="card"><p>{err}</p><button className="btn" onClick={load}>Tentar de novo</button></section>}
        {s && tab === "hoje" && <Hoje s={s} reload={load} m={m} setM={setM} go={setTab} />}
        {s && tab === "sono" && <Sono s={s} />}
        {s && tab === "treinos" && <Treinos s={s} ask={(q) => { setAsk(q); setTab("agente"); }} />}
        {s && tab === "tend" && <Tend s={s} />}
        {s && tab === "agente" && <Agente s={s} ask={ask} clearAsk={() => setAsk("")} />}
        {tab === "log" && <Envios />}
        {tab === "config" && <Config reload={load} onLogout={async () => { await api("/api/auth/logout", { method: "POST" }).catch(() => {}); setS(null); setAuth("out"); }} />}
      </div>
      <nav className="pill2" aria-label="Navegação principal">
        {([["hoje", "Hoje"], ["sono", "Sono"], ["treinos", "Treinos"], ["tend", "Tendências"], ["agente", "Agente"]] as [Tab, string][]).map(([k, l]) => (
          <button key={k} className={tab === k ? "on" : ""} aria-current={tab === k ? "page" : undefined} onClick={() => setTab(k)}><Icon d={IC[k]} />{l}</button>
        ))}
      </nav>
    </div>
  );
}
