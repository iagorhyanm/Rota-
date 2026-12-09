// Rascunho do vídeo da viagem: um corte por dia, legendas curtas, ordem cronológica.
// O mesmo plano vira a prévia no app e a timeline (EDL/JSON) para o DaVinci Resolve.

export type DraftMedia = { id: string; kind: "photo" | "video"; day_number: number | null; taken_at: string | null; duration_s: number | null; file_name: string | null };
export type DraftDay = { number: number; place: string; date: string };
export type DraftClip = { mediaId: string; fileName: string; kind: "photo" | "video"; day: number; caption: string | null; in: number; out: number; start: number };

const PHOTO_S = 2.5;
const VIDEO_S = 4;
const PER_DAY = 5;

export function buildDraft(days: DraftDay[], media: DraftMedia[]) {
  const clips: DraftClip[] = [];
  let t = 0;
  for (const d of days) {
    const items = media
      .filter((m) => m.day_number === d.number && m.file_name)
      .sort((a, b) => (a.taken_at ?? "").localeCompare(b.taken_at ?? ""));
    if (items.length === 0) continue;
    // Espalha a escolha pelo dia; vídeos têm preferência na metade das vagas.
    const videos = items.filter((m) => m.kind === "video").slice(0, Math.ceil(PER_DAY / 2));
    const photos = items.filter((m) => m.kind === "photo");
    const step = Math.max(1, Math.floor(photos.length / Math.max(1, PER_DAY - videos.length)));
    const pick = [...videos, ...photos.filter((_, i) => i % step === 0)].slice(0, PER_DAY)
      .sort((a, b) => (a.taken_at ?? "").localeCompare(b.taken_at ?? ""));
    pick.forEach((m, i) => {
      const len = m.kind === "video" ? Math.min(VIDEO_S, Math.max(1, (m.duration_s ?? VIDEO_S) - 0.5)) : PHOTO_S;
      const inPt = m.kind === "video" && (m.duration_s ?? 0) > len + 1 ? Math.min(1, (m.duration_s ?? 0) - len) : 0;
      clips.push({ mediaId: m.id, fileName: m.file_name!, kind: m.kind, day: d.number, caption: i === 0 ? `Dia ${d.number} · ${d.place}` : null, in: inPt, out: inPt + len, start: t });
      t += len;
    });
  }
  return { clips, duration: t };
}

export function formatDuration(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.round(s % 60)).padStart(2, "0")}`;
}

const FPS = 30;
function tc(seconds: number) {
  const f = Math.round(seconds * FPS);
  const hh = Math.floor(f / (3600 * FPS)), mm = Math.floor((f / (60 * FPS)) % 60), ss = Math.floor((f / FPS) % 60), ff = f % FPS;
  return [hh, mm, ss, ff].map((n) => String(n).padStart(2, "0")).join(":");
}

/** EDL CMX 3600 (o DaVinci importa em File → Import → Timeline). Fotos entram como still de 2,5 s. */
export function toEdl(title: string, clips: DraftClip[]) {
  const lines = [`TITLE: ${title.replace(/[^\w\s.-]/g, "").slice(0, 60) || "Rota"}`, "FCM: NON-DROP FRAME", ""];
  clips.forEach((c, i) => {
    const n = String(i + 1).padStart(3, "0");
    const reel = c.fileName.replace(/\.[^.]+$/, "").slice(0, 8).toUpperCase();
    const recIn = 3600 + c.start, recOut = recIn + (c.out - c.in);
    lines.push(`${n}  ${reel} V     C        ${tc(c.in)} ${tc(c.out)} ${tc(recIn)} ${tc(recOut)}`);
    lines.push(`* FROM CLIP NAME: ${c.fileName}`);
    if (c.caption) lines.push(`* COMMENT: ${c.caption}`);
    lines.push("");
  });
  return lines.join("\r\n");
}
