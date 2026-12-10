import { getUser } from "@/lib/auth";
import { execute } from "@/lib/db";
import { getVapid, pushTick, subId } from "@/lib/push";

// GET: chave pública para o navegador assinar. POST: guarda a assinatura. DELETE: remove.

export async function GET(req: Request) {
  // Só em teste local (DQ_PUSH_TEST=1): roda o envio na hora.
  if (process.env.DQ_PUSH_TEST === "1" && new URL(req.url).searchParams.get("tick")) return Response.json(await pushTick());
  try {
    return Response.json({ key: (await getVapid()).publicKey });
  } catch {
    return Response.json({ error: "push indisponível" }, { status: 503 });
  }
}

type Sub = { endpoint?: string; keys?: { p256dh?: string; auth?: string } };

async function readSub(req: Request): Promise<Sub | null> {
  try {
    const b = await req.json();
    const s: Sub = b.sub ?? b;
    if (typeof s.endpoint !== "string" || !/^https:\/\//.test(s.endpoint) || s.endpoint.length > 1000) return null;
    return s;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const u = await getUser();
  if (!u) return Response.json({ error: "sem login" }, { status: 401 });
  const s = await readSub(req);
  if (!s || !s.keys?.p256dh || !s.keys?.auth) return Response.json({ error: "assinatura inválida" }, { status: 400 });
  await execute(
    `INSERT INTO dq_push (id, user_id, sub) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), sub = VALUES(sub)`,
    [subId(s.endpoint!), u.id, JSON.stringify({ endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } })],
  );
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const u = await getUser();
  if (!u) return Response.json({ error: "sem login" }, { status: 401 });
  const s = await readSub(req);
  if (!s) return Response.json({ error: "assinatura inválida" }, { status: 400 });
  await execute(`DELETE FROM dq_push WHERE id = ? AND user_id = ?`, [subId(s.endpoint!), u.id]);
  return Response.json({ ok: true });
}
