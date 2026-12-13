import { getUser } from "@/lib/auth";
import { chat } from "@/lib/anel/agent";
import { query } from "@/lib/db";

export async function GET() {
  const u = await getUser();
  if (!u) return Response.json({ error: "login" }, { status: 401 });
  const rows = await query<{ role: string; text: string; created_at: Date }>(`SELECT role, text, created_at FROM anel_chat WHERE user_id = ? ORDER BY id DESC LIMIT 60`, [u.id]);
  return Response.json({ messages: rows.reverse() });
}

export async function POST(req: Request) {
  const u = await getUser();
  if (!u) return Response.json({ error: "login" }, { status: 401 });
  const text = String((await req.json().catch(() => ({})))?.text ?? "").trim().slice(0, 1500);
  if (!text) return Response.json({ error: "mensagem vazia" }, { status: 400 });
  return Response.json(await chat(u.id, text));
}
