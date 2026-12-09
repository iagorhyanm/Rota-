"use server";

import { refresh } from "next/cache";
import { execute } from "../db";
import { syncAlbum } from "../icloud";
import { assertTripAccess } from "../repo";

export async function syncICloud(tripId: string): Promise<{ ok?: string; error?: string }> {
  if (process.env.NEXT_PUBLIC_FEATURE_ICLOUD_ALBUM !== "true") return { error: "Recurso desligado." };
  const { trip } = await assertTripAccess(tripId);
  if (!trip.album_url) return { error: "Cole o link do álbum em Editar viagem." };
  try {
    const r = await syncAlbum(tripId, trip.album_url);
    await execute(
      `INSERT INTO kv_cache (k, v, expires_at) VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL 3650 DAY) ON DUPLICATE KEY UPDATE v = VALUES(v)`,
      [`album:${tripId}`, JSON.stringify({ name: r.name, at: new Date().toISOString() })],
    );
    refresh();
    return { ok: r.added ? `${r.added} novas do álbum “${r.name}”.` : `Álbum “${r.name}” em dia.` };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Falha ao ler o álbum." };
  }
}
