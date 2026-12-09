import "server-only";
import { execute, query } from "./db";
import { countryAt } from "./geo";

/** Lugares antigos (ou de exemplo) ainda sem país: descobre alguns por vez, pelo ponto no mapa. */
export async function fillCountries(userId: string) {
  const rows = await query<{ id: string; lat: number; lng: number }>(
    `SELECT id, lat, lng FROM places WHERE user_id = ? AND country IS NULL AND lat IS NOT NULL LIMIT 3`,
    [userId],
  );
  for (const r of rows) {
    const c = await countryAt({ lat: r.lat, lng: r.lng });
    if (c?.country) await execute(`UPDATE places SET country = ?, country_code = ? WHERE id = ?`, [c.country, c.country_code, r.id]);
  }
}
