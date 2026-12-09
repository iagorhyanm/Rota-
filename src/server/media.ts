import "server-only";
import { createReadStream } from "node:fs";
import { mkdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";

/** Pasta das fotos e vídeos. Na Hostinger fica FORA da pasta do app (não some a cada deploy). */
export function uploadDir() {
  return path.resolve(/* turbopackIgnore: true */ process.env.UPLOAD_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), ".uploads"));
}

export function mediaPath(tripId: string, fileName: string) {
  // nomes são gerados por nós (uuid + extensão); ainda assim, nada de "..".
  const safeTrip = tripId.replace(/[^a-zA-Z0-9-]/g, "");
  const safeName = path.basename(fileName);
  return path.join(/* turbopackIgnore: true */ uploadDir(), safeTrip, safeName);
}

export async function saveFile(tripId: string, fileName: string, data: Buffer | Uint8Array) {
  const p = mediaPath(tripId, fileName);
  await mkdir(path.dirname(p), { recursive: true });
  await writeFile(p, data);
}

export async function removeFiles(tripId: string, names: (string | null)[]) {
  for (const n of names) if (n) await rm(mediaPath(tripId, n), { force: true });
}

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".heic": "image/heic",
  ".mp4": "video/mp4", ".mov": "video/quicktime", ".m4v": "video/x-m4v", ".webm": "video/webm",
};
export const mimeOf = (name: string) => TYPES[path.extname(name).toLowerCase()] ?? "application/octet-stream";

/** Resposta com o arquivo, aceitando Range (necessário para vídeo no Safari). */
export async function fileResponse(file: string, req: Request) {
  const st = await stat(file).catch(() => null);
  if (!st) return new Response("not found", { status: 404 });
  const type = mimeOf(file);
  const headers: Record<string, string> = {
    "Content-Type": type,
    "Cache-Control": "private, max-age=31536000, immutable",
    "Accept-Ranges": "bytes",
  };
  const range = req.headers.get("range");
  const m = range && /bytes=(\d*)-(\d*)/.exec(range);
  if (m) {
    let start = m[1] ? Number(m[1]) : st.size - Number(m[2]);
    let end = m[1] && m[2] ? Number(m[2]) : st.size - 1;
    start = Math.max(0, start);
    end = Math.min(end, st.size - 1);
    if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${st.size}` } });
    const stream = Readable.toWeb(createReadStream(file, { start, end })) as ReadableStream;
    return new Response(stream, {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${st.size}`, "Content-Length": String(end - start + 1) },
    });
  }
  const stream = Readable.toWeb(createReadStream(file)) as ReadableStream;
  return new Response(stream, { headers: { ...headers, "Content-Length": String(st.size) } });
}
