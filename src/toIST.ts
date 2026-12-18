/**
 * Convert a Date to an IST ISO string without milliseconds, independently of the host timezone.
 * Throws TypeError for non-Date inputs and RangeError for invalid or out-of-range dates.
 *
 * @example
 *   toIST(new Date("2026-12-05T11:37:00Z")) // "2026-12-05T17:07:00+05:30"
 *   toIST(new Date("2026-12-31T20:00:00Z")) // "2027-01-01T01:30:00+05:30"
 * @category Dates
 */
export function toIST(date: Date): string {
  if (!(date instanceof Date)) {
    throw new TypeError("date must be a Date");
  }

  if (Number.isNaN(date.getTime())) {
    throw new RangeError("date must be a valid Date");
  }

  const shifted = new Date(date.getTime() + 330 * 60 * 1000);
  // ISO formatting reads UTC fields, so the host timezone cannot apply the offset a second time.
  return shifted.toISOString().replace(/\.\d{3}Z$/, "+05:30");
}
