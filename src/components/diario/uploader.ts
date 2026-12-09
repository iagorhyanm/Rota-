"use client";

// Prepara a mídia no navegador: lê EXIF (data e GPS), reduz fotos para 2048 px e gera miniatura.
// Assim o servidor (sem sharp) só guarda os arquivos.

export type Prepared = { file: Blob; name: string; thumb: Blob | null; width?: number; height?: number; duration?: number; takenAt?: string; lat?: number; lng?: number };

function canvasBlob(c: HTMLCanvasElement, q = 0.85) {
  return new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", q));
}

function draw(src: CanvasImageSource, w: number, h: number, max: number) {
  const s = Math.min(1, max / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.round(w * s);
  c.height = Math.round(h * s);
  c.getContext("2d")!.drawImage(src, 0, 0, c.width, c.height);
  return c;
}

function localIso(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

export async function preparePhoto(file: File): Promise<Prepared> {
  const exifr = (await import("exifr")).default;
  let takenAt: string | undefined, lat: number | undefined, lng: number | undefined;
  try {
    const meta = await exifr.parse(file, { pick: ["DateTimeOriginal", "CreateDate"], gps: true });
    const dt: Date | undefined = meta?.DateTimeOriginal ?? meta?.CreateDate;
    if (dt instanceof Date && !isNaN(dt.getTime())) takenAt = localIso(dt); // EXIF vem em hora local da câmera
    if (typeof meta?.latitude === "number") { lat = meta.latitude; lng = meta.longitude; }
  } catch {}
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!bmp) return { file, name: file.name, thumb: null, takenAt: takenAt ?? localIso(new Date(file.lastModified)), lat, lng };
  const full = await canvasBlob(draw(bmp, bmp.width, bmp.height, 2048), 0.85);
  const thumb = await canvasBlob(draw(bmp, bmp.width, bmp.height, 480), 0.78);
  const out = { file: full ?? file, name: file.name.replace(/\.[^.]+$/, "") + ".jpg", thumb, width: Math.min(bmp.width, 2048), height: bmp.height, takenAt: takenAt ?? localIso(new Date(file.lastModified)), lat, lng };
  bmp.close();
  return out;
}

export function prepareVideo(file: File): Promise<Prepared> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.src = url;
    const done = (thumb: Blob | null) => {
      URL.revokeObjectURL(url);
      resolve({ file, name: file.name, thumb, width: v.videoWidth || undefined, height: v.videoHeight || undefined, duration: Number.isFinite(v.duration) ? v.duration : undefined, takenAt: localIso(new Date(file.lastModified)) });
    };
    v.onloadeddata = async () => {
      try {
        v.currentTime = Math.min(1, (v.duration || 2) / 2);
        await new Promise((r) => (v.onseeked = r));
        done(await canvasBlob(draw(v, v.videoWidth, v.videoHeight, 480), 0.78));
      } catch {
        done(null);
      }
    };
    v.onerror = () => done(null);
    setTimeout(() => done(null), 8000);
  });
}

export async function uploadOne(tripId: string, dayNumber: number, p: Prepared) {
  const f = new FormData();
  f.set("trip_id", tripId);
  f.set("day_number", String(dayNumber));
  f.set("file", p.file, p.name);
  if (p.thumb) f.set("thumb", p.thumb, "thumb.jpg");
  for (const [k, v] of Object.entries({ width: p.width, height: p.height, duration: p.duration, taken_at: p.takenAt, lat: p.lat, lng: p.lng }))
    if (v !== undefined) f.set(k, String(v));
  const res = await fetch("/api/media", { method: "POST", body: f });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Falha no envio.");
}
