import { getUser } from "@/lib/auth";
import { execute, query, queryOne } from "@/lib/db";

// Save na nuvem: um JSON por conta e slot. Quem decide o conflito é o cliente (vence o savedAt maior,
// e o jogo pergunta antes de trocar o save do aparelho pelo da nuvem).

const MAX_BYTES = 8 * 1024 * 1024;

function slotOf(req: Request) {
  const n = Number(new URL(req.url).searchParams.get("slot") ?? 1);
  return Number.isInteger(n) && n >= 1 && n <= 3 ? n : 1;
}

export async function GET(req: Request) {
  const u = await getUser();
  if (!u) return Response.json({ error: "sem login" }, { status: 401 });
  if (new URL(req.url).searchParams.get("list")) {
    // Resumo dos 3 espaços (dia, fãs, dinheiro) sem mandar os saves inteiros.
    const rows = await query<{ slot: number; json: string; saved_at: number | string }>(
      `SELECT slot, json, saved_at FROM dq_saves WHERE user_id = ?`,
      [u.id],
    );
    const slots: Record<number, { D: number; fans: number; money: number; at: number }> = {};
    for (const r of rows) {
      try {
        const x = JSON.parse(r.json);
        slots[r.slot] = { D: Number(x.D) || 1, fans: Number(x.fans) || 0, money: Number(x.money) || 0, at: Number(r.saved_at) };
      } catch {}
    }
    return Response.json({ slots });
  }
  const row = await queryOne<{ json: string; saved_at: number | string }>(
    `SELECT json, saved_at FROM dq_saves WHERE user_id = ? AND slot = ?`,
    [u.id, slotOf(req)],
  );
  return Response.json(row ? { json: row.json, at: Number(row.saved_at) } : { json: null, at: 0 });
}

export async function PUT(req: Request) {
  const u = await getUser();
  if (!u) return Response.json({ error: "sem login" }, { status: 401 });
  const body = await req.text();
  if (body.length > MAX_BYTES) return Response.json({ error: "save grande demais" }, { status: 413 });

  let json: string, at: number, version: number;
  try {
    const b = JSON.parse(body);
    json = String(b.json);
    at = Number(b.at);
    version = Number(JSON.parse(json)?.v);
  } catch {
    return Response.json({ error: "save inválido" }, { status: 400 });
  }
  if (!Number.isFinite(at) || !Number.isInteger(version)) return Response.json({ error: "save inválido" }, { status: 400 });

  // Só grava se for mais novo do que o que está na nuvem (outro aparelho pode ter salvo depois).
  await execute(
    `INSERT INTO dq_saves (user_id, slot, json, saved_at, version) VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       json = IF(VALUES(saved_at) >= saved_at, VALUES(json), json),
       version = IF(VALUES(saved_at) >= saved_at, VALUES(version), version),
       saved_at = GREATEST(saved_at, VALUES(saved_at))`,
    [u.id, slotOf(req), json, at, version],
  );
  return Response.json({ ok: true });
}
