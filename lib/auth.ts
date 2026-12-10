import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { execute, queryOne } from "./db";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

const COOKIE = "dq_session";
const SESSION_DAYS = 180;

export type User = { id: string; email: string };

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString("base64")}$${key.toString("base64")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [alg, saltB64, keyB64] = stored.split("$");
  if (alg !== "scrypt" || !saltB64 || !keyB64) return false;
  const expected = Buffer.from(keyB64, "base64");
  const key = await scrypt(password, Buffer.from(saltB64, "base64"), expected.length);
  return timingSafeEqual(key, expected);
}

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

export const newId = () => randomBytes(12).toString("hex");

export async function createSession(userId: string) {
  const raw = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 86400_000);
  await execute(`INSERT INTO dq_sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)`, [
    sha256(raw),
    userId,
    expires.toISOString().slice(0, 19).replace("T", " "),
  ]);
  (await cookies()).set(COOKIE, raw, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const raw = jar.get(COOKIE)?.value;
  if (raw) await execute(`DELETE FROM dq_sessions WHERE token_hash = ?`, [sha256(raw)]);
  jar.delete(COOKIE);
}

export async function getUser(): Promise<User | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  return queryOne<User>(
    `SELECT u.id, u.email FROM dq_sessions s JOIN dq_users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()`,
    [sha256(raw)],
  );
}

export function ipOf(req: Request) {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";
}

// Freio simples contra tentativa de senha em massa (memória do processo).
const fails = new Map<string, { n: number; until: number }>();
export function blocked(ip: string) {
  const f = fails.get(ip);
  return !!f && f.n >= 10 && f.until > Date.now();
}
export function noteFail(ip: string) {
  const f = fails.get(ip);
  const stale = !f || f.until < Date.now();
  fails.set(ip, { n: stale ? 1 : f.n + 1, until: Date.now() + 15 * 60_000 });
}

export async function readCreds(req: Request): Promise<{ email: string; password: string } | null> {
  try {
    const b = await req.json();
    const email = String(b?.email ?? "").trim().toLowerCase();
    const password = String(b?.password ?? "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 190) return null;
    if (password.length < 6 || password.length > 200) return null;
    return { email, password };
  } catch {
    return null;
  }
}
