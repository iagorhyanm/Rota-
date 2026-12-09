import "server-only";
import { execute, query } from "./db";
import { newId } from "./ids";
import { saveFile } from "./media";

// EXPERIMENTAL (NEXT_PUBLIC_FEATURE_ICLOUD_ALBUM=true): lê um álbum compartilhado PÚBLICO do iCloud
// pelo endpoint "sharedstreams" que a própria página do álbum usa. Não é API oficial da Apple e pode mudar.

type Deriv = { checksum: string; width: string; height: string; fileSize: string };
type Photo = {
  photoGuid: string;
  dateCreated?: string;
  contributorFullName?: string;
  mediaAssetType?: string;
  caption?: string;
  derivatives: Record<string, Deriv>;
  videoDuration?: string;
};

const B62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const b62 = (s: string) => [...s].reduce((n, ch) => n * 62 + B62.indexOf(ch), 0);

export function albumToken(url: string) {
  const m = /#([A-Za-z0-9]+)/.exec(url) ?? /sharedalbum\/([A-Za-z0-9]+)/.exec(url);
  return m?.[1] ?? null;
}

async function post<T>(host: string, token: string, path: string, body: unknown): Promise<{ status: number; data: T }> {
  const res = await fetch(`https://${host}/${token}/sharedstreams/${path}`, {
    method: "POST",
    headers: { "Content-Type": "text/plain", Origin: "https://www.icloud.com" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
    cache: "no-store",
  });
  return { status: res.status, data: (await res.json().catch(() => ({}))) as T };
}

export async function syncAlbum(tripId: string, url: string) {
  const token = albumToken(url);
  if (!token) throw new Error("Link de álbum inválido.");
  const part = token[0] === "A" ? b62(token[1]) : b62(token.slice(1, 3));
  let host = `p${String(part).padStart(2, "0")}-sharedstreams.icloud.com`;
  let r = await post<{ "X-Apple-MMe-Host"?: string; streamName?: string; photos?: Photo[] }>(host, token, "webstream", { streamCtag: null });
  if (r.status === 330 && r.data["X-Apple-MMe-Host"]) {
    host = r.data["X-Apple-MMe-Host"];
    r = await post(host, token, "webstream", { streamCtag: null });
  }
  if (r.status !== 200 || !r.data.photos) throw new Error("Não consegui ler o álbum. Ele precisa ser um site público (Compartilhar → Site Público).");
  const photos = r.data.photos;
  const known = new Set(
    (await query<{ external_id: string }>(`SELECT external_id FROM media WHERE trip_id = ? AND external_id IS NOT NULL`, [tripId])).map((x) => x.external_id),
  );
  const fresh = photos.filter((p) => !known.has(p.photoGuid)).slice(0, 40);
  if (fresh.length === 0) return { name: r.data.streamName ?? "Álbum", added: 0, total: photos.length };

  const urls = await post<{ items?: Record<string, { url_location: string; url_path: string }> }>(host, token, "webasseturls", { photoGuids: fresh.map((p) => p.photoGuid) });
  const items = urls.data.items ?? {};
  const days = await query<{ number: number; date: string }>(`SELECT number, date FROM days WHERE trip_id = ?`, [tripId]);
  let added = 0;
  for (const p of fresh) {
    const ds = Object.entries(p.derivatives).map(([k, d]) => ({ k, ...d, w: Number(d.width) || 0 }));
    const isVideo = p.mediaAssetType === "video";
    const playable = isVideo ? ds.filter((d) => /^\d+p$|720p|360p/i.test(d.k)).sort((a, b) => b.w - a.w)[0] : null;
    const stills = ds.filter((d) => !/^\d+p$/i.test(d.k)).sort((a, b) => a.w - b.w);
    const full = isVideo ? playable : stills.filter((d) => d.w <= 2100).at(-1) ?? stills.at(-1);
    const thumb = stills.find((d) => d.w >= 300) ?? stills.at(-1);
    const get = async (d?: { checksum: string }) => {
      const it = d && items[d.checksum];
      if (!it) return null;
      const res = await fetch(`https://${it.url_location}${it.url_path}`, { signal: AbortSignal.timeout(60000) });
      return res.ok ? Buffer.from(await res.arrayBuffer()) : null;
    };
    const [fb, tb] = await Promise.all([get(full ?? undefined), get(thumb)]);
    if (!fb) continue;
    const id = newId();
    const fileName = `${id}.${isVideo ? "mp4" : "jpg"}`;
    await saveFile(tripId, fileName, fb);
    let thumbName: string | null = null;
    if (tb) {
      thumbName = `${id}_t.jpg`;
      await saveFile(tripId, thumbName, tb);
    }
    const taken = p.dateCreated ? new Date(p.dateCreated).toISOString().slice(0, 19).replace("T", " ") : null;
    const day = taken ? days.find((d) => d.date === taken.slice(0, 10))?.number ?? null : null;
    await execute(
      `INSERT IGNORE INTO media (id, trip_id, day_number, kind, file_name, thumb_name, width, height, duration_s, taken_at, origin, external_id, caption)
       VALUES (?,?,?,?,?,?,?,?,?,?, 'icloud', ?, ?)`,
      [id, tripId, day, isVideo ? "video" : "photo", fileName, thumbName, full ? Number(full.width) || null : null, full ? Number(full.height) || null : null,
       p.videoDuration ? Number(p.videoDuration) : null, taken, p.photoGuid, (p.contributorFullName ?? "").slice(0, 200) || null],
    );
    added++;
  }
  return { name: r.data.streamName ?? "Álbum", added, total: photos.length };
}
