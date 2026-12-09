import "server-only";
import { execute, queryOne } from "./db";

/** Cache simples no MySQL (respostas de APIs públicas: câmbio, geocodificação, rotas). */
export async function cached<T>(key: string, ttlSeconds: number, fn: () => Promise<T>): Promise<T> {
  const k = key.slice(0, 190);
  try {
    const hit = await queryOne<{ v: string }>(`SELECT v FROM kv_cache WHERE k = ? AND expires_at > UTC_TIMESTAMP()`, [k]);
    if (hit) return JSON.parse(hit.v) as T;
  } catch {
    // sem banco: segue sem cache
  }
  const value = await fn();
  try {
    await execute(
      `INSERT INTO kv_cache (k, v, expires_at) VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL ? SECOND)
       ON DUPLICATE KEY UPDATE v = VALUES(v), expires_at = VALUES(expires_at)`,
      [k, JSON.stringify(value), ttlSeconds],
    );
  } catch {}
  return value;
}

const UA = "Rota/1.0 (app pessoal de viagens)";

/** fetch com tempo-limite e User-Agent (Nominatim e Overpass exigem). */
export async function fetchJson<T>(url: string, init: RequestInit & { timeoutMs?: number } = {}): Promise<T> {
  const { timeoutMs = 12000, ...rest } = init;
  const res = await fetch(url, {
    ...rest,
    headers: { "User-Agent": UA, Accept: "application/json", ...(rest.headers ?? {}) },
    signal: AbortSignal.timeout(timeoutMs),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${new URL(url).host} respondeu ${res.status}`);
  return (await res.json()) as T;
}
