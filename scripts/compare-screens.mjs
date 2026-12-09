// Tira prints do app e das telas de referência em 390 × 844 e monta um HTML lado a lado.
// Uso: com o app rodando (npm run build && npm start), rode `npm run compare`.
// Saída: compare/index.html (fora do git).
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Playwright não é dependência do app: use um instalado globalmente
// (npm i -g playwright && npx playwright install chromium) ou rode `npm i -D playwright`.
const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("Playwright não encontrado. Rode: npm i -D playwright && npx playwright install chromium");
  process.exit(1);
}

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const WIDTH = Number(process.env.WIDTH ?? 390);
const REF_DIR = resolve("rota-handoff/design/screens");
const OUT = resolve("compare");

const SCREENS = [
  ["Início", "/", "Main.html"],
  ["Viagem e reservas", "/viagem/oeste-eua", "Viagem.html"],
  ["Modo família", "/viagem/oeste-eua/grupo", "Grupo.html"],
  ["Modo motorhome", "/viagem/oeste-eua/roteiro", "Motorhome.html"],
  ["Inglês na hora", "/ingles", "Ingles.html"],
  ["Diário", "/diario", "Diario.html"],
  ["Mapa de lugares", "/mapa", "Mapa.html"],
  ["Rota IA", "/ia", "IA.html"],
];

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: WIDTH, height: 844 }, deviceScaleFactor: 1 });
const rows = [];
for (const [i, [name, path, ref]] of SCREENS.entries()) {
  const slug = String(i + 1).padStart(2, "0");
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${OUT}/${slug}-app.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(pathToFileURL(`${REF_DIR}/${ref}`).href, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${slug}-ref.png` });
  await page.setViewportSize({ width: WIDTH, height: 844 });
  rows.push(`<section><h2>${i + 1} · ${name} <code>${path}</code></h2><div><figure><img src="${slug}-ref.png"><figcaption>Referência</figcaption></figure><figure><img src="${slug}-app.png"><figcaption>App (${WIDTH} px)</figcaption></figure></div></section>`);
}
await browser.close();
await writeFile(
  `${OUT}/index.html`,
  `<!doctype html><meta charset="utf-8"><title>Rota · comparação</title><style>body{font-family:system-ui;background:#E9EEEC;margin:24px}section{margin-bottom:32px}div{display:flex;gap:24px}figure{margin:0}img{display:block;border-radius:24px;box-shadow:0 8px 24px rgba(0,0,0,.12)}figcaption{font-size:13px;margin-top:6px;color:#5E6B67}</style>${rows.join("")}`,
);
console.log(`ok: ${OUT}/index.html`);
