import { blocked, createSession, ipOf, noteFail, readCreds, verifyPassword } from "@/lib/auth";
import { queryOne } from "@/lib/db";

export async function POST(req: Request) {
  const ip = ipOf(req);
  if (blocked(ip)) return Response.json({ error: "Muitas tentativas. Tente de novo em alguns minutos." }, { status: 429 });
  const c = await readCreds(req);
  const u = c && (await queryOne<{ id: string; pass: string }>(`SELECT id, pass FROM dq_users WHERE email = ?`, [c.email]));
  if (!c || !u || !(await verifyPassword(c.password, u.pass))) {
    noteFail(ip);
    return Response.json({ error: "E-mail ou senha não conferem." }, { status: 401 });
  }
  await createSession(u.id);
  return Response.json({ user: { email: c.email } });
}
