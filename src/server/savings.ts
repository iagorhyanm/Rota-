import "server-only";
import { parseDate } from "@/lib/format";
import type { Trip } from "@/lib/types";
import { quote, toBRL, type FxQuote } from "./fx";

export type SavingsView = {
  goalBRL: number | null; // meta em reais (custo estimado convertido)
  saved: number;
  monthly: number;
  months: number; // meses inteiros até a viagem
  projected: number; // guardado + mensal × meses
  onTrack: boolean | null;
  neededMonthly: number | null;
  fx: FxQuote | null;
  doneMonth: string | null; // quando a meta fecha no ritmo atual
};

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** Custo estimado fica na moeda da viagem; guardado e mensal ficam em reais. */
export async function savingsFor(trip: Trip, now = new Date()): Promise<SavingsView> {
  const fx = await quote(trip.currency);
  const goalBRL = fx ? toBRL(trip.estimated_cost, fx.rate) : null;
  const start = parseDate(trip.start_date);
  const months = Math.max(0, (start.getFullYear() - now.getFullYear()) * 12 + start.getMonth() - now.getMonth());
  const projected = trip.saved + trip.monthly_saving * months;
  const onTrack = goalBRL === null ? null : projected >= goalBRL;
  const missing = goalBRL === null ? null : Math.max(0, goalBRL - trip.saved);
  const neededMonthly = missing === null ? null : months > 0 ? Math.ceil(missing / months) : missing;
  let doneMonth: string | null = null;
  if (goalBRL !== null && missing !== null) {
    if (missing === 0) doneMonth = "já";
    else if (trip.monthly_saving > 0) {
      const n = Math.ceil(missing / trip.monthly_saving);
      const d = new Date(now.getFullYear(), now.getMonth() + n, 1);
      doneMonth = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    }
  }
  return { goalBRL, saved: trip.saved, monthly: trip.monthly_saving, months, projected, onTrack, neededMonthly, fx, doneMonth };
}
