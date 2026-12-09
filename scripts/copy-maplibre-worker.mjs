// Copia o worker do MapLibre para public/vendor com a versão no nome (cache longo sem conflito).
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const pkg = require.resolve("maplibre-gl/package.json");
const { version } = JSON.parse(readFileSync(pkg, "utf8"));
const dir = path.join(process.cwd(), "public", "vendor");
mkdirSync(dir, { recursive: true });
for (const f of readdirSync(dir)) if (f.startsWith("maplibre-gl-worker-") && !f.includes(version)) rmSync(path.join(dir, f));
copyFileSync(path.join(path.dirname(pkg), "dist", "maplibre-gl-worker.mjs"), path.join(dir, `maplibre-gl-worker-${version}.mjs`));
console.log(`maplibre worker ${version} copiado`);
