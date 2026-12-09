import "server-only";
import { query } from "./db";
import type { TripWithCounts } from "./repo";
import { savingsFor } from "./savings";
import { formatBRL } from "@/lib/format";

export type Insight = { key: string; text: string; when: string; href: string; cta: string };

const CUR = { USD: "dólar", EUR: "euro", BRL: "real" } as const;

/** O aviso mais útil para a tela inicial (câmbio caiu, meta atrasada, reserva pendente perto). */
export async function homeInsights(userId: string, trips: TripWithCounts[], now = new Date()): Promise<Insight[]> {
  const dismissed = new Set((await query<{ k: string }>(`SELECT k FROM dismissals WHERE user_id = ?`, [userId])).map((r) => r.k));
  const out: Insight[] = [];
  const week = `${now.getFullYear()}-${Math.floor((now.getTime() / 86400000 + 4) / 7)}`;
  const upcoming = trips.filter((t) => t.end_date >= now.toISOString().slice(0, 10));

  for (const t of upcoming) {
    if (t.currency === "BRL") continue;
    const s = await savingsFor(t, now);
    const ch = s.fx?.changePct;
    if (ch != null && ch <= -Math.abs(t.fx_alert_pct)) {
      out.push({
        key: `fx:${t.id}:${week}`,
        text: `O ${CUR[t.currency]} caiu ${Math.abs(ch).toFixed(1).replace(".", ",")}% esta semana. Comprando hoje, a meta de ${t.card_title ?? t.destination} adianta.`,
        when: "Agora",
        href: `/viagem/${t.id}/guardar`,
        cta: "Ver plano",
      });
    }
  }
  for (const t of upcoming) {
    const s = await savingsFor(t, now);
    if (s.onTrack === false && s.neededMonthly) {
      out.push({
        key: `meta:${t.id}:${now.getMonth()}`,
        text: `Para fechar a meta de ${t.card_title ?? t.destination} a tempo, guarde ${formatBRL(s.neededMonthly)} por mês.`,
        when: "Este mês",
        href: `/viagem/${t.id}/guardar`,
        cta: "Ver plano",
      });
    }
    if (t.pending > 0) {
      const days = Math.round((Date.parse(`${t.start_date}T12:00:00Z`) - now.getTime()) / 86400000);
      if (days <= 120) {
        out.push({
          key: `pend:${t.id}:${t.pending}`,
          text: `Faltam ${days} dias para ${t.card_title ?? t.destination} e ainda há ${t.pending} ${t.pending === 1 ? "coisa" : "coisas"} para reservar.`,
          when: "Hoje",
          href: `/viagem/${t.id}`,
          cta: "Ver reservas",
        });
      }
    }
  }
  return out.filter((i) => !dismissed.has(i.key));
}
