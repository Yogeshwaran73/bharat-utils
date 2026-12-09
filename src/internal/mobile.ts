import { compact } from "./text";

/**
 * The bare 10-digit number from however someone typed it: "+91 98765-43210",
 * "919876543210", "09876543210". Returns null if what's left isn't a
 * mobile number (10 digits starting 6-9).
 */
export function mobileDigits(value: unknown): string | null {
  let digits = compact(value);
  if (!digits) return null;

  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);

  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}
