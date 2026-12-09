import { buildDraft, toEdl } from "@/lib/video-draft";
import { getUser } from "@/server/auth";
import { query, queryOne } from "@/server/db";
import { mediaPath } from "@/server/media";
import { zipStream } from "@/server/zip";

/** Pacote para o DaVinci Resolve: mídias do rascunho + timeline.edl + timeline.json + LEIA-ME. */
export async function GET(_req: Request, ctx: RouteContext<"/api/diario/[tripId]/export">) {
  const user = await getUser();
  if (!user) return new Response("unauthorized", { status: 401 });
  const { tripId } = await ctx.params;
  const trip = await queryOne<{ title: string }>(
    `SELECT t.title FROM trips t JOIN trip_members m ON m.trip_id = t.id AND m.user_id = ? WHERE t.id = ?`,
    [user.id, tripId],
  );
  if (!trip) return new Response("not found", { status: 404 });
  const days = await query<{ number: number; destination: string; date: string }>(`SELECT number, destination, date FROM days WHERE trip_id = ? ORDER BY number`, [tripId]);
  const media = await query<{ id: string; kind: "photo" | "video"; day_number: number | null; taken_at: string | null; duration_s: number | null; file_name: string | null }>(
    `SELECT id, kind, day_number, taken_at, duration_s, file_name FROM media WHERE trip_id = ?`,
    [tripId],
  );
  const { clips, duration } = buildDraft(days.map((d) => ({ number: d.number, place: d.destination, date: d.date })), media);
  if (clips.length === 0) return new Response("Sem fotos ainda.", { status: 404 });

  const enc = new TextEncoder();
  const json = { title: trip.title, fps: 30, duration, clips: clips.map((c) => ({ ...c, file: `media/${c.fileName}` })) };
  const readme = [
    `Rascunho do vídeo: ${trip.title}`,
    "",
    "1. Descompacte esta pasta.",
    "2. No DaVinci Resolve: File > Import > Timeline… e escolha timeline.edl.",
    "3. Quando pedir as mídias, aponte para a pasta media/.",
    "Fotos entram como imagens paradas de 2,5 s; as legendas estão como comentários (* COMMENT) e no timeline.json.",
  ].join("\r\n");
  const unique = [...new Set(clips.map((c) => c.fileName))];
  const stream = zipStream([
    { name: "LEIA-ME.txt", data: enc.encode(readme) },
    { name: "timeline.edl", data: enc.encode(toEdl(trip.title, clips)) },
    { name: "timeline.json", data: enc.encode(JSON.stringify(json, null, 2)) },
    ...unique.map((f) => ({ name: `media/${f}`, file: mediaPath(tripId, f) })),
  ]);
  const slug = trip.title.normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "viagem";
  return new Response(stream, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="rota-${slug}-davinci.zip"`,
      "Cache-Control": "no-store",
    },
  });
}
