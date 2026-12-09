import "server-only";
import { cached, fetchJson } from "./cache";
import { execute, queryOne } from "./db";
import type { Currency } from "@/lib/types";

export type FxQuote = { rate: number; weekAgo: number | null; changePct: number | null };

/** Cotação em reais (AwesomeAPI, cache de 1 h) e variação de 7 dias. */
export async function quote(currency: Currency): Promise<FxQuote | null> {
  if (currency === "BRL") return { rate: 1, weekAgo: 1, changePct: 0 };
  try {
    return await cached(`fx:${currency}`, 3600, async () => {
      let rate = 0;
      let weekAgo: number | null = null;
      try {
        const rows = await fetchJson<{ bid: string }[]>(`https://economia.awesomeapi.com.br/json/daily/${currency}-BRL/8`);
        rate = Number(rows[0]?.bid);
        weekAgo = rows.length > 1 ? Number(rows[rows.length - 1].bid) : null;
      } catch {
        // reserva: open.er-api.com (só a cotação de hoje; a de 7 dias vem do histórico que guardamos)
        const d = await fetchJson<{ rates?: Record<string, number> }>(`https://open.er-api.com/v6/latest/${currency}`);
        rate = Number(d.rates?.BRL);
      }
      if (!rate) throw new Error("sem cotação");
      const today = new Date().toISOString().slice(0, 10);
      const past = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
      await execute(
        `INSERT INTO kv_cache (k, v, expires_at) VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL 30 DAY) ON DUPLICATE KEY UPDATE v = VALUES(v)`,
        [`fxday:${currency}:${today}`, String(rate)],
      ).catch(() => {});
      if (weekAgo == null) {
        const h = await queryOne<{ v: string }>(`SELECT v FROM kv_cache WHERE k = ?`, [`fxday:${currency}:${past}`]).catch(() => null);
        weekAgo = h ? Number(h.v) : null;
      }
      return { rate, weekAgo, changePct: weekAgo ? ((rate - weekAgo) / weekAgo) * 100 : null };
    });
  } catch {
    return null;
  }
}

/** Centavos na moeda → centavos em reais. */
export function toBRL(cents: number, rate: number) {
  return Math.round(cents * rate);
}
