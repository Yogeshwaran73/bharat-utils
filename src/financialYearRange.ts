import {
  calendarDay,
  financialYearStart,
  requireDate,
  twoDigits,
  type DateOptions,
} from "./internal/dates";

/** First and last day of a financial year, as calendar dates.
 * @category Dates */
export interface FinancialYearRange {
  label: string;
  /** "YYYY-04-01" */
  startDate: string;
  /** "YYYY-03-31" */
  endDate: string;
}

/**
 * First and last day of the financial year a date falls in, as calendar
 * dates. Handy for filtering transactions or naming reports.
 *
 * @example
 *   getFinancialYearRange(new Date("2026-12-05"))
 *   // { label: "FY 2026-27", startDate: "2026-04-01", endDate: "2027-03-31" }
 * @category Dates
 */
export function getFinancialYearRange(date: Date, options: DateOptions = {}): FinancialYearRange {
  const start = financialYearStart(calendarDay(requireDate(date), options.timeZone));
  return {
    label: `FY ${start}-${twoDigits(start + 1)}`,
    startDate: `${start}-04-01`,
    endDate: `${start + 1}-03-31`,
  };
}

/**
 * Assessment year for income earned on this date: the year after the
 * financial year, which is what ITR forms ask for.
 *
 * @example
 *   getAssessmentYear(new Date("2026-12-05")) // "AY 2027-28"
 * @category Dates
 */
export function getAssessmentYear(date: Date, options: DateOptions = {}): string {
  const start = financialYearStart(calendarDay(requireDate(date), options.timeZone)) + 1;
  return `AY ${start}-${twoDigits(start + 1)}`;
}
