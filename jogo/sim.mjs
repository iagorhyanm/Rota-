// npm run sim: joga 2 partidas de 33 anos no jogo de verdade (public/index.html), num navegador sem tela,
// sem IA (o conteúdo local cobre tudo), escolhendo ao acaso em cada evento. Falha se aparecer erro de
// JavaScript, NaN/Infinity no estado ou número absurdo. Precisa do Playwright com o Chromium instalado.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = new URL("../public/", import.meta.url).pathname;
const YEARS = Number(process.env.SIM_YEARS || 33), GAMES = Number(process.env.SIM_GAMES || 2);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };

const srv = createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, "http://x").pathname);
  if (u.startsWith("/api/")) { r.writeHead(503, { "content-type": "application/json" }); return r.end("{}"); }
  const f = join(root, u === "/" ? "index.html" : u);
  if (!f.startsWith(root) || !existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream" });
  r.end(readFileSync(f));
}).listen(0);
const base = `http://127.0.0.1:${srv.address().port}/`;

const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
let failed = false;
for (let g = 1; g <= GAMES; g++) {
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  // espaço 3, vazio: carreira nova do zero (não o save do jogador)
  await p.addInitScript(() => { localStorage.setItem("dqam-slot", "3"); });
  await p.goto(base);
  await p.waitForTimeout(500);
  const t0 = Date.now();
  const res = await p.evaluate(async (years) => {
    const S0 = dqS();
    const bad = [], yearly = [], cats = {};
    const scan = (o, path, depth) => {
      if (depth > 6 || bad.length > 10) return;
      if (typeof o === "number") { if (!Number.isFinite(o)) bad.push(path + "=" + o); return; }
      if (o && typeof o === "object") for (const k in o) scan(o[k], path + "." + k, depth + 1);
    };
    const resolve = () => {
      for (let n = 0; n < 6; n++) {
        const sh = document.getElementById("sheet");
        if (!sh.classList.contains("on")) return;
        const bs = [...document.querySelectorAll("#sbox .ch button, #sbox .list button")].filter((x) => !x.disabled);
        if (!bs.length) { sh.classList.remove("on"); return; }
        bs[Math.floor(Math.random() * bs.length)].click();
      }
      document.getElementById("sheet").classList.remove("on");
    };
    const end = S0.D + years * 365;
    while (dqS().D < end && !dqS().over) {
      const S = dqS();
      if ((S.D - 1) % 7 === 0 && S.D > end - years * 365) { for (const [k, v] of Object.entries(S.L || {})) if (typeof v === 'number') (cats[k] = (cats[k] || 0) + v); }
      if ((S.D - 1) % 7 === 0) {
        // agenda da semana: até 3 atividades possíveis, ao acaso
        // agenda de um empresário razoável: cuida do Iago, compõe, grava, lança, faz show e posta
        const ok = (id) => dqACTS()[id] && dqCan(id);
        for (const [k, t] of Object.entries(dqTEAM())) if (!S.team[k] && S.fans >= t.f && S.money > t.w * 60 && ["canto", "fono", "coach", "bia", "press", "prod"].includes(k)) S.team[k] = true;
        const want = [];
        if (S.energy < 45 || S.mood < 40) want.push("rest", S.mood < 40 ? "bro" : "rest");
        const unrel = S.tracks.filter((t) => !t.out).length, unrec = (S.songs || []).length;
        if (unrel) want.push("rel");
        if (unrec) want.push(S.money > 20000 ? "recp" : "rec");
        want.push("show", "post", Math.random() < 0.5 ? "comp" : "vocal", "palco", "ingles", "bico");
        const plan = [];
        for (const id of want) if (plan.length < 3 && ok(id) && (id === "rest" || !plan.includes(id))) plan.push(id);
        S.plan = plan.length ? plan : ["rest"];
      }
      day(true, false);
      resolve();
      if (S.D % 30 === 0) {
        if (S.fans < 0 || S.money < -5e9 || S.money > 1e12 || S.fans > 9e9) bad.push(`dia ${S.D}: fãs ${S.fans}, caixa ${S.money}`);
        for (const k of ["mood", "energy", "hype", "rep", "bond"]) if (S[k] < -1 || S[k] > 101) bad.push(`dia ${S.D}: ${k}=${S[k]}`);
      }
      if (S.D % 365 === 0) { scan(S, "S", 0); yearly.push({ ano: Math.round(S.D / 365), fas: Math.round(S.fans), caixa: Math.round(S.money), fase: S.phase + 1, cats: Object.entries(cats).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,6).map(([k,v])=>k+' '+(v/1e6).toFixed(1)+'mi').join(', ') }); for (const k in cats) delete cats[k]; await new Promise((r) => setTimeout(r, 0)); }
      if (bad.length > 10) break;
    }
    const S = dqS();
    return { D: S.D, over: S.over, ended: S.ended, last: `humor ${Math.round(S.mood)} energia ${Math.round(S.energy)} relação ${Math.round(S.bond)} · ${S.mls.slice(-8).map(m=>m.t+' '+m.now+'/'+m.v+'x'+m.w).join('; ')} · fx ${S.fx.map(f=>f.t).join(',')}`, fans: S.fans, money: S.money, bad, yearly };
  }, YEARS);
  const anos = (res.D / 365).toFixed(1);
  console.log(`\nPartida ${g}: ${anos} anos em ${((Date.now() - t0) / 1000).toFixed(0)}s${res.over ? ` · terminou: ${res.ended} (${res.last})` : ""}`);
  for (const y of res.yearly) console.log(`  ano ${String(y.ano).padStart(2)} · fase ${y.fase} · ${y.fas.toLocaleString("pt-BR")} fãs · R$ ${y.caixa.toLocaleString("pt-BR")}${process.env.SIM_CATS ? ' · ' + y.cats : ''}`);
  if (errs.length) { failed = true; console.log("  ERROS de JavaScript:", [...new Set(errs)].slice(0, 8)); }
  if (res.bad.length) { failed = true; console.log("  NÚMEROS ESTRANHOS:", res.bad.slice(0, 10)); }
  await p.close();
}
await b.close();
srv.close();
console.log(failed ? "\nsim: FALHOU" : "\nsim: ok, sem erros, NaN ou números absurdos");
process.exit(failed ? 1 : 0);
