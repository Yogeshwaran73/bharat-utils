import {
  calendarDay,
  financialYearStart,
  requireDate,
  twoDigits,
  type DateOptions,
} from "./internal/dates";

/**
 * Indian financial year (April to March) as "FY 2026-27". Uses the date in
 * India unless you pass another time zone.
 *
 * @example
 *   getFinancialYear(new Date("2026-12-05"))           // "FY 2026-27"
 *   getFinancialYear(new Date("2027-03-31T20:00:00Z")) // "FY 2027-28", already 1 April in India
 * @category Dates
 */
export function getFinancialYear(date: Date, options: DateOptions = {}): string {
  const start = financialYearStart(calendarDay(requireDate(date), options.timeZone));
  return `FY ${start}-${twoDigits(start + 1)}`;
}
