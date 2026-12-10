import { blocked, createSession, hashPassword, ipOf, newId, noteFail, readCreds } from "@/lib/auth";
import { execute, queryOne } from "@/lib/db";

export async function POST(req: Request) {
  const ip = ipOf(req);
  if (blocked(ip)) return Response.json({ error: "Muitas tentativas. Tente de novo em alguns minutos." }, { status: 429 });
  const c = await readCreds(req);
  if (!c) return Response.json({ error: "Use um e-mail válido e uma senha com pelo menos 6 caracteres." }, { status: 400 });

  if (await queryOne(`SELECT id FROM dq_users WHERE email = ?`, [c.email])) {
    noteFail(ip);
    return Response.json({ error: "Esse e-mail já tem conta. Use Entrar." }, { status: 409 });
  }
  const id = newId();
  await execute(`INSERT INTO dq_users (id, email, pass) VALUES (?, ?, ?)`, [id, c.email, await hashPassword(c.password)]);
  await createSession(id);
  return Response.json({ user: { email: c.email } });
}
