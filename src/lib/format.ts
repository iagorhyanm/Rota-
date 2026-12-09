// Formatos da interface: datas "6 jul 2027", moeda "R$ 1.500,00".

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const DAY_MS = 24 * 60 * 60 * 1000;

/** Lê "2027-07-06" como data local, sem fuso. */
export function parseDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDate(iso: string): string {
  const d = parseDate(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatMonthYear(iso: string): string {
  const d = parseDate(iso);
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function weekdayShort(iso: string): string {
  return WEEKDAYS[parseDate(iso).getDay()];
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Centavos → "R$ 1.500,00" (com espaço comum, não o espaço fino do Intl). */
export function formatBRL(cents: number): string {
  return brl.format(cents / 100).replace(/ /g, " ");
}

/** Dias inteiros entre hoje e a data (0 = hoje). */
export function daysUntil(iso: string, now: Date): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((parseDate(iso).getTime() - today.getTime()) / DAY_MS);
}

/** "209 dias" perto; "~9 meses" quando passa de 90 dias e não é a próxima viagem. */
export function countdownLabel(days: number, preferDays = false): string {
  if (days <= 0) return days === 0 ? "hoje" : "em andamento";
  if (days === 1) return "amanhã";
  if (preferDays || days <= 90) return `${days} dias`;
  return `~${Math.round(days / 30.44)} meses`;
}

export function pendingLabel(n: number): string {
  if (n === 0) return "tudo reservado";
  return n === 1 ? "1 pendente" : `${n} pendências`;
}

export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}
