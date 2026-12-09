import { getUser } from "@/server/auth";
import { execute, queryOne } from "@/server/db";
import { fileResponse, mediaPath, removeFiles } from "@/server/media";

type Row = { trip_id: string; file_name: string | null; thumb_name: string | null; author_user_id: string | null; role: string };

async function load(id: string, userId: string) {
  return queryOne<Row>(
    `SELECT md.trip_id, md.file_name, md.thumb_name, md.author_user_id, m.role FROM media md
     JOIN trip_members m ON m.trip_id = md.trip_id AND m.user_id = ? WHERE md.id = ?`,
    [userId, id],
  );
}

/** Foto/vídeo só para quem é do grupo da viagem. ?v=thumb devolve a miniatura. */
export async function GET(req: Request, ctx: RouteContext<"/api/media/[id]">) {
  const user = await getUser();
  if (!user) return new Response("unauthorized", { status: 401 });
  const { id } = await ctx.params;
  const row = await load(id, user.id);
  if (!row) return new Response("not found", { status: 404 });
  const wantThumb = new URL(req.url).searchParams.get("v") === "thumb";
  const name = wantThumb ? row.thumb_name ?? row.file_name : row.file_name;
  if (!name) return new Response("not found", { status: 404 });
  return fileResponse(mediaPath(row.trip_id, name), req);
}

export async function DELETE(_req: Request, ctx: RouteContext<"/api/media/[id]">) {
  const user = await getUser();
  if (!user) return new Response("unauthorized", { status: 401 });
  const { id } = await ctx.params;
  const row = await load(id, user.id);
  if (!row) return new Response("not found", { status: 404 });
  if (row.author_user_id !== user.id && row.role !== "organizer") return new Response("forbidden", { status: 403 });
  await execute(`DELETE FROM media WHERE id = ?`, [id]);
  await removeFiles(row.trip_id, [row.file_name, row.thumb_name]);
  return new Response(null, { status: 204 });
}
