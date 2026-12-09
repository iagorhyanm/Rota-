"use server";

import { redirect } from "next/navigation";
import { createSession, destroySession, hashPassword, requireUser, verifyPassword } from "../auth";
import { execute, queryOne } from "../db";
import { newId } from "../ids";
import { migrate } from "../schema";
import { seedExamples } from "../seed";

export type FormState = { error?: string; ok?: string } | undefined;

function safeNext(v: FormDataEntryValue | null) {
  const s = typeof v === "string" ? v : "";
  return s.startsWith("/") && !s.startsWith("//") ? s : "/";
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  await migrate();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const user = await queryOne<{ id: string; password_hash: string }>(`SELECT id, password_hash FROM users WHERE email = ?`, [email]);
  if (!user || !(await verifyPassword(password, user.password_hash))) return { error: "E-mail ou senha não conferem." };
  await createSession(user.id);
  redirect(safeNext(form.get("next")));
}

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  await migrate();
  const name = String(form.get("name") ?? "").trim().slice(0, 80);
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!name) return { error: "Diga como quer ser chamado." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Esse e-mail não parece certo." };
  if (password.length < 8) return { error: "A senha precisa de pelo menos 8 caracteres." };
  // Cadastro aberto só se ALLOW_SIGNUP não for "false" (o app é pessoal; feche depois de criar as contas da família).
  if (process.env.ALLOW_SIGNUP === "false") {
    const invited = safeNext(form.get("next")).startsWith("/convite/");
    if (!invited) return { error: "Cadastro fechado. Peça um convite para quem organiza a viagem." };
  }
  const exists = await queryOne(`SELECT id FROM users WHERE email = ?`, [email]);
  if (exists) return { error: "Já existe uma conta com esse e-mail. Entre com a senha." };
  const id = newId();
  await execute(`INSERT INTO users (id, name, email, password_hash) VALUES (?,?,?,?)`, [id, name, email, await hashPassword(password)]);
  await createSession(id);
  redirect(safeNext(form.get("next")));
}

export async function signOut() {
  await destroySession();
  redirect("/entrar");
}

export async function useExamples() {
  const user = await requireUser();
  const has = await queryOne(`SELECT 1 AS x FROM trips WHERE owner_id = ? LIMIT 1`, [user.id]);
  if (!has) await seedExamples(user);
  redirect("/");
}
