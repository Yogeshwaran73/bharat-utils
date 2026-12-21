import { calendarDay, requireDate, type DateOptions } from "./internal/dates";

/**
 * Quarter of the Indian financial year: April-June is Q1, January-March Q4.
 *
 * @example
 *   getFYQuarter(new Date("2026-12-05")) // "Q3"
 * @category Dates
 */
export function getFYQuarter(date: Date, options: DateOptions = {}): "Q1" | "Q2" | "Q3" | "Q4" {
  const { month } = calendarDay(requireDate(date), options.timeZone);
  // Shift so April is 0, then group into threes.
  const q = Math.floor(((month + 8) % 12) / 3) + 1;
  return `Q${q}` as "Q1" | "Q2" | "Q3" | "Q4";
}
