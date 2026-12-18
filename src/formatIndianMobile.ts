import { mobileDigits } from "./internal/mobile";

/**
 * Writes a mobile number the usual way, "+91 98765 43210". Returns null if
 * it isn't a valid Indian mobile number.
 *
 * @example
 *   formatIndianMobile("09876543210") // "+91 98765 43210"
 *   formatIndianMobile("12345")       // null
 * @category Phone
 */
export function formatIndianMobile(value: string): string | null {
  const digits = mobileDigits(value);
  return digits && `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}
