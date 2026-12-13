import { getUser } from "@/lib/auth";
import { lastSyncIso, newToken, profile, publicOrigin, setAppName } from "@/lib/anel/store";
import { execute, queryOne } from "@/lib/db";

export async function GET(req: Request) {
  const u = await getUser();
  if (!u) return Response.json({ error: "login" }, { status: 401 });
  const p = await profile(u.id);
  const c = await queryOne<{ n: number; first: string; last: string }>(`SELECT COUNT(*) n, MIN(day) first, MAX(day) last FROM anel_daily_metrics WHERE user_id = ?`, [u.id]);
  const raw = await queryOne<{ n: number }>(`SELECT COUNT(*) n FROM anel_raw_ingest WHERE user_id = ?`, [u.id]);
  return Response.json({ email: u.email, name: p.name, token: p.ingest_token, endpoint: `${publicOrigin(req)}/api/ingest`, lastSync: await lastSyncIso(u.id), days: c?.n ?? 0, first: c?.first, last: c?.last, envios: raw?.n ?? 0, ia: !!process.env.ANTHROPIC_API_KEY });
}

export async function POST(req: Request) {
  const u = await getUser();
  if (!u) return Response.json({ error: "login" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  if (typeof b?.appName === "string") return Response.json({ appName: await setAppName(u.id, b.appName) });
  if (b?.action === "token") return Response.json({ token: await newToken(u.id) });
  if (typeof b?.name === "string" && b.name.trim()) {
    await profile(u.id);
    await execute(`UPDATE anel_users SET name = ? WHERE user_id = ?`, [b.name.trim().slice(0, 80), u.id]);
  }
  return Response.json({ ok: true });
}
