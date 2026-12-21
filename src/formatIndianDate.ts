import { calendarDay, requireDate, type DateOptions } from "./internal/dates";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * DD/MM/YYYY, the way dates are written on Indian forms and invoices.
 *
 * @example
 *   formatIndianDate(new Date("2027-01-26T10:00:00+05:30")) // "26/01/2027"
 * @category Dates
 */
export function formatIndianDate(date: Date, options: DateOptions = {}): string {
  const { year, month, day } = calendarDay(requireDate(date), options.timeZone);
  return `${pad(day)}/${pad(month)}/${year}`;
}
