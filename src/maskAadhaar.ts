import { compact, requireString } from "./internal/text";

/**
 * Shows only the last four digits, the way UIDAI's own masked Aadhaar does.
 *
 * @example
 *   maskAadhaar("2345 6789 0124") // "XXXX XXXX 0124"
 * @category Identity and tax
 */
export function maskAadhaar(value: string): string {
  const digits = compact(requireString(value, "Aadhaar number"))!;
  if (!/^\d{12}$/.test(digits)) throw new RangeError("Aadhaar number must be 12 digits");
  return `XXXX XXXX ${digits.slice(-4)}`;
}
