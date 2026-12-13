// Importa um arquivo exportado do Health Auto Export (carga inicial).
// Uso: node scripts/importar.mjs <arquivo.json> <URL> <TOKEN>
//  ex.: node scripts/importar.mjs HealthAutoExport.json https://seu-dominio/api/ingest anel_xxxxx
// Arquivos muito grandes são enviados em partes (por métrica), sem perder nada.
import { readFileSync } from "node:fs";

const [file, url, token] = process.argv.slice(2);
if (!file || !url || !token) {
  console.error("Uso: node scripts/importar.mjs <arquivo.json> <URL do /api/ingest> <TOKEN>");
  process.exit(1);
}
const all = JSON.parse(readFileSync(file, "utf8"));
const data = all.data ?? all;
const metrics = data.metrics ?? [];
const workouts = data.workouts ?? [];

async function send(part, label) {
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify({ data: part }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${label}: HTTP ${r.status} ${JSON.stringify(j)}`);
  console.log(`✓ ${label}: ${j.amostras ?? 0} amostras, ${j.treinos ?? 0} treinos · "${j.titulo}"`);
}

const size = Buffer.byteLength(JSON.stringify(all));
if (size < 8 * 1024 * 1024) await send({ metrics, workouts }, `arquivo inteiro (${(size / 1048576).toFixed(1)} MB)`);
else {
  for (const m of metrics) await send({ metrics: [m], workouts: [] }, m.name);
  for (let i = 0; i < workouts.length; i += 50) await send({ metrics: [], workouts: workouts.slice(i, i + 50) }, `treinos ${i + 1}–${Math.min(i + 50, workouts.length)}`);
}
console.log("Pronto.");
