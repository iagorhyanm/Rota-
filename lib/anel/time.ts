// Fuso fixo de Belém (UTC-3, sem horário de verão).
export const TZ_OFFSET_MIN = -180;

// "2026-12-04 00:00:00 -0300" (Health Auto Export) ou ISO.
export function parseDate(s: unknown): Date | null {
  if (typeof s !== "string" && typeof s !== "number") return null;
  if (typeof s === "number") return new Date(s);
  const m = s.trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*(Z|[+-]\d{2}:?\d{2})?$/);
  if (m) {
    const [, y, mo, d, h, mi, se, tz] = m;
    let off = TZ_OFFSET_MIN;
    if (tz === "Z") off = 0;
    else if (tz) {
      const t = tz.replace(":", "");
      off = (t[0] === "-" ? -1 : 1) * (Number(t.slice(1, 3)) * 60 + Number(t.slice(3, 5)));
    }
    return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +(se ?? 0)) - off * 60_000);
  }
  const d = new Date(s);
  return isNaN(+d) ? null : d;
}

const local = (d: Date) => new Date(+d + TZ_OFFSET_MIN * 60_000);
export const localDay = (d: Date) => local(d).toISOString().slice(0, 10);
export const localHour = (d: Date) => local(d).getUTCHours() + local(d).getUTCMinutes() / 60;
export const localHM = (d: Date) => local(d).toISOString().slice(11, 16);
export const isMidnightLocal = (d: Date) => local(d).toISOString().slice(11, 19) === "00:00:00";
// Data UTC para o MySQL.
export const sqlTs = (d: Date) => d.toISOString().slice(0, 19).replace("T", " ");
export const fromSql = (s: string | Date) => (s instanceof Date ? s : new Date(s.replace(" ", "T") + "Z"));
// Início do dia local (00:00 em Belém) como Date.
export const dayStart = (day: string) => new Date(Date.parse(day + "T00:00:00Z") - TZ_OFFSET_MIN * 60_000);
export const addDays = (day: string, n: number) => new Date(Date.parse(day + "T00:00:00Z") + n * 86400_000).toISOString().slice(0, 10);
export const todayLocal = () => localDay(new Date());
