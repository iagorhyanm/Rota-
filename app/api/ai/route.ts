import Anthropic from "@anthropic-ai/sdk";

// IA do jogo: o cliente chama AI.json(prompt) e recebe o JSON que o prompt pede.
// Se isto falhar, o jogo segue com o conteúdo local (é assim que o protótipo funciona).

const MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
const MAX_PROMPT = 60_000;
const PER_IP_DAY = 400;
const ALL_DAY = 4000;

const client = process.env.ANTHROPIC_API_KEY ? new Anthropic() : null;

let day = "";
let total = 0;
const perIp = new Map<string, number>();

function allow(ip: string): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    total = 0;
    perIp.clear();
  }
  const n = perIp.get(ip) ?? 0;
  if (n >= PER_IP_DAY || total >= ALL_DAY) return false;
  perIp.set(ip, n + 1);
  total++;
  return true;
}

function extractJson(text: string): unknown {
  const t = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  try {
    return JSON.parse(t);
  } catch {}
  const starts = [t.indexOf("{"), t.indexOf("[")].filter((i) => i >= 0);
  if (!starts.length) throw new Error("sem JSON");
  const s = Math.min(...starts);
  const e = Math.max(t.lastIndexOf("}"), t.lastIndexOf("]"));
  return JSON.parse(t.slice(s, e + 1));
}

const SYSTEM =
  "Você gera conteúdo para o jogo \"Do Quarto ao Mundo\". Siga à risca as regras de mundo e o formato pedidos no prompt. " +
  "Responda SOMENTE com o JSON pedido, sem texto antes ou depois e sem cercas de código.";

export async function POST(req: Request) {
  if (!client) return Response.json({ error: "IA desligada" }, { status: 503 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";
  if (!allow(ip)) return Response.json({ error: "limite diário" }, { status: 429 });

  let prompt: unknown;
  try {
    prompt = (await req.json())?.prompt;
  } catch {
    return Response.json({ error: "pedido inválido" }, { status: 400 });
  }
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > MAX_PROMPT) {
    return Response.json({ error: "pedido inválido" }, { status: 400 });
  }

  // Duas tentativas: se a resposta vier cortada ou sem JSON válido, pede de novo, mais curta.
  let last = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const msg = await client.messages.create({
        model: MODEL,
        max_tokens: 6000,
        system: attempt ? SYSTEM + " Seja breve nos textos: a resposta anterior ficou longa demais ou malformada." : SYSTEM,
        messages: [{ role: "user", content: prompt }],
      });
      const text = msg.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
      try {
        return Response.json(extractJson(text));
      } catch {
        last = `JSON inválido (${msg.stop_reason}, ${text.length} caracteres)`;
      }
    } catch (e) {
      last = e instanceof Error ? e.message : String(e);
    }
  }
  console.error("ai:", last);
  return Response.json({ error: "falha na IA" }, { status: 502 });
}
