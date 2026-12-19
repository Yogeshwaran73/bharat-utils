import { compact } from "./internal/text";
import { verhoeffValid } from "./internal/verhoeff";

/**
 * Checks that an Aadhaar Virtual ID (VID) is well formed: 16 digits, not
 * starting with 0 or 1, with a correct Verhoeff check digit — the same
 * scheme UIDAI uses for Aadhaar numbers, applied to the VID's last digit.
 * A VID is a temporary, revocable 16-digit number mapped to an Aadhaar
 * number, so this can't tell you whether the VID was actually issued (or
 * is still the resident's one active VID).
 *
 * @example
 *   isValidAadhaarVID("2345 6789 0123 4565") // true (a made-up number)
 *   isValidAadhaarVID("2345678901234560")    // false, check digit is wrong
 */
export function isValidAadhaarVID(value: string): boolean {
  const digits = compact(value);
  return digits !== null && /^[2-9]\d{15}$/.test(digits) && verhoeffValid(digits);
}
