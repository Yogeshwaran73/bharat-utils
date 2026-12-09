export const IST = "Asia/Kolkata";

export interface DateOptions {
  /**
   * IANA time zone used to decide which calendar day a moment falls on.
   * Defaults to India Standard Time, so a server running in UTC still puts
   * 2026-03-31T20:00Z in April (it's 1:30 am on 1 April in India).
   */
  timeZone?: string;
}

export interface CalendarDay {
  year: number;
  /** 1 to 12 */
  month: number;
  day: number;
}

export function requireDate(value: unknown, name = "date"): Date {
  if (!(value instanceof Date)) {
    throw new TypeError(`${name} must be a Date`);
  }
  if (Number.isNaN(value.getTime())) {
    throw new RangeError(`${name} must be a valid Date`);
  }
  return value;
}

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatterFor(timeZone: string): Intl.DateTimeFormat {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    // Throws a RangeError for an unknown zone, which is what we want.
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
    });
    formatters.set(timeZone, formatter);
  }
  return formatter;
}

export function calendarDay(date: Date, timeZone: string = IST): CalendarDay {
  const parts = formatterFor(timeZone).formatToParts(date);
  const pick = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: pick("year"), month: pick("month"), day: pick("day") };
}

/** The year the Indian financial year containing this day starts in. */
export function financialYearStart({ year, month }: CalendarDay): number {
  return month >= 4 ? year : year - 1;
}

export function twoDigits(n: number): string {
  return String(n % 100).padStart(2, "0");
}
