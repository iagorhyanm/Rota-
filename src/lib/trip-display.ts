import { formatDate, formatMonthYear, parseDate } from "./format";
import type { Trip } from "./types";

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** "6 jul 2027", "25 out a 8 nov 2027" ou o rótulo livre ("set 2027"). */
export function tripDates(t: Pick<Trip, "start_date" | "end_date" | "date_label">) {
  if (t.date_label) return t.date_label;
  if (t.start_date === t.end_date) return formatDate(t.start_date);
  const a = parseDate(t.start_date), b = parseDate(t.end_date);
  const sameYear = a.getFullYear() === b.getFullYear();
  const left = sameYear ? `${a.getDate()} ${MONTHS[a.getMonth()]}` : formatDate(t.start_date);
  return `${left} a ${formatDate(t.end_date)}`;
}

export function tripLength(t: Pick<Trip, "start_date" | "end_date">) {
  return Math.round((parseDate(t.end_date).getTime() - parseDate(t.start_date).getTime()) / 86400000) + 1;
}

/** Linha embaixo do título da viagem: "6 jul 2027 · bate-volta de avião saindo de Marabá". */
export function tripHeader(t: Trip) {
  return [tripDates(t), t.header_note ?? `${tripLength(t)} dias`].join(" · ");
}

export function tripCardTitle(t: Trip) {
  return t.card_title || t.destination;
}

export function tripMonth(t: Trip) {
  return t.date_label ?? formatMonthYear(t.start_date);
}

export function tripHref(t: Pick<Trip, "id" | "kind">) {
  // Road trip abre direto no roteiro (modo motorhome).
  return t.kind === "road_trip" ? `/viagem/${t.id}/roteiro` : `/viagem/${t.id}`;
}

export function initials(name: string) {
  const n = name.trim();
  if (!n) return "?";
  if (n.length <= 3) return n;
  const parts = n.split(/\s+/);
  return parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : n.slice(0, 3);
}
