import { compact } from "./internal/text";
import { verhoeffValid } from "./internal/verhoeff";

/**
 * Checks that an Aadhaar number is well formed: 12 digits, not starting with
 * 0 or 1, with a correct Verhoeff check digit. It can't tell you whether the
 * number was actually issued.
 *
 * @example
 *   isValidAadhaar("2345 6789 0124") // true (a made-up number)
 *   isValidAadhaar("234567890125")   // false, check digit is wrong
 * @category Identity and tax
 */
export function isValidAadhaar(value: string): boolean {
  const digits = compact(value);
  return digits !== null && /^[2-9]\d{11}$/.test(digits) && verhoeffValid(digits);
}
