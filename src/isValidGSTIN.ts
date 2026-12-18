import { parseGSTIN } from "./parseGSTIN";

/**
 * Checks a GSTIN's format, state code and checksum.
 *
 * @example
 *   isValidGSTIN("27AAPFU0939F1ZV") // true
 *   isValidGSTIN("27AAPFU0939F1ZA") // false, wrong checksum
 * @category Business
 */
export function isValidGSTIN(value: string): boolean {
  return parseGSTIN(value) !== null;
}
