import { parseIFSC } from "./parseIFSC";

/**
 * Checks IFSC format: 4 letters, a zero, then 6 letters or digits.
 *
 * @example
 *   isValidIFSC("hdfc0abc123") // true
 *   isValidIFSC("SBIN1001234") // false
 * @category Banking and payments
 */
export function isValidIFSC(value: string): boolean {
  return parseIFSC(value) !== null;
}
