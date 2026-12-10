// Injeta os módulos de jogo/src/ no public/index.html, entre os marcadores /*@mod:arquivo*/ e /*@end:arquivo*/.
// O jogo roda num único bloco { } do protótipo, então os módulos precisam ficar dentro dele.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const page = new URL("../public/index.html", import.meta.url);
const src = new URL("./src/", import.meta.url);
let html = readFileSync(page, "utf8");
for (const name of readdirSync(src)) {
  const a = `/*@mod:${name}*/`, b = `/*@end:${name}*/`;
  const i = html.indexOf(a), j = html.indexOf(b);
  if (i < 0 || j < i) throw new Error(`marcador de ${name} não encontrado em index.html`);
  const body = readFileSync(new URL(name, src), "utf8").replaceAll("</script", "<\\/script");
  html = html.slice(0, i + a.length) + "\n" + body + "\n" + html.slice(j);
}
writeFileSync(page, html);
console.log("módulos do jogo injetados");
