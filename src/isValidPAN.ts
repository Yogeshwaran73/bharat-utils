import { parsePAN } from "./parsePAN";

/**
 * Checks the shape of a PAN: 5 letters, 4 digits, 1 letter, with a valid
 * holder-type letter in 4th place. Spaces, hyphens and case are ignored.
 *
 * @example
 *   isValidPAN("ABCPK1234F") // true
 *   isValidPAN("ABCDE1234F") // false, "D" isn't a holder type
 * @category Identity and tax
 */
export function isValidPAN(value: string): boolean {
  return parsePAN(value) !== null;
}
