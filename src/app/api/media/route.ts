import { getUser } from "@/server/auth";
import { execute, queryOne } from "@/server/db";
import { newId } from "@/server/ids";
import { saveFile } from "@/server/media";

const MAX_PHOTO = 15 * 1024 * 1024;
const MAX_VIDEO = 150 * 1024 * 1024;
const OK_EXT = new Set(["jpg", "jpeg", "png", "webp", "mp4", "mov", "m4v", "webm"]);

/** Recebe uma foto/vídeo (já reduzida no navegador) + miniatura. */
export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return Response.json({ error: "Entre de novo." }, { status: 401 });
  const f = await req.formData().catch(() => null);
  if (!f) return Response.json({ error: "Envio inválido." }, { status: 400 });
  const tripId = String(f.get("trip_id") ?? "");
  const member = await queryOne(`SELECT id FROM trip_members WHERE trip_id = ? AND user_id = ?`, [tripId, user.id]);
  if (!member) return Response.json({ error: "Viagem não encontrada." }, { status: 404 });

  const file = f.get("file");
  const thumb = f.get("thumb");
  if (!(file instanceof File)) return Response.json({ error: "Falta o arquivo." }, { status: 400 });
  const kind = file.type.startsWith("video/") ? "video" : "photo";
  const ext = (file.name.split(".").pop() ?? (kind === "video" ? "mp4" : "jpg")).toLowerCase();
  if (!OK_EXT.has(ext)) return Response.json({ error: "Formato não suportado." }, { status: 415 });
  if (file.size > (kind === "video" ? MAX_VIDEO : MAX_PHOTO)) return Response.json({ error: "Arquivo grande demais." }, { status: 413 });

  const id = newId();
  const fileName = `${id}.${ext}`;
  await saveFile(tripId, fileName, Buffer.from(await file.arrayBuffer()));
  let thumbName: string | null = null;
  if (thumb instanceof File && thumb.size > 0 && thumb.size < 2 * 1024 * 1024) {
    thumbName = `${id}_t.jpg`;
    await saveFile(tripId, thumbName, Buffer.from(await thumb.arrayBuffer()));
  }
  const num = (k: string) => {
    const v = Number(f.get(k));
    return Number.isFinite(v) && String(f.get(k) ?? "") !== "" ? v : null;
  };
  const takenRaw = String(f.get("taken_at") ?? "");
  const taken = /^\d{4}-\d{2}-\d{2}T/.test(takenRaw) ? takenRaw.slice(0, 19).replace("T", " ") : null;
  let day = num("day_number");
  if (taken) {
    const d = await queryOne<{ number: number }>(`SELECT number FROM days WHERE trip_id = ? AND date = ?`, [tripId, taken.slice(0, 10)]);
    if (d) day = d.number;
  }
  await execute(
    `INSERT INTO media (id, trip_id, day_number, author_user_id, kind, file_name, thumb_name, mime, width, height, duration_s, taken_at, lat, lng, origin)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?, 'upload')`,
    [id, tripId, day, user.id, kind, fileName, thumbName, file.type || null, num("width"), num("height"), num("duration"), taken, num("lat"), num("lng")],
  );
  return Response.json({ id, day_number: day });
}
