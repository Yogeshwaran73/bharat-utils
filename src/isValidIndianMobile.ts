import { mobileDigits } from "./internal/mobile";

/**
 * Checks for a 10-digit Indian mobile number starting with 6, 7, 8 or 9.
 * A +91, 91 or 0 prefix and any spaces or hyphens are fine.
 *
 * @example
 *   isValidIndianMobile("+91 98765-43210") // true
 *   isValidIndianMobile("5876543210")      // false
 * @category Phone
 */
export function isValidIndianMobile(value: string): boolean {
  return mobileDigits(value) !== null;
}
