import { compact } from "./internal/text";

/**
 * Checks the shape of an LLPIN (LLP Identification Number): three letters, a
 * hyphen and four digits, as allotted by the MCA on an LLP's incorporation.
 * The hyphen, spaces and case are ignored, so "AAA-1234", "aaa1234" and
 * "AAA 1234" all pass.
 *
 * @example
 *   isValidLLPIN("AAA-1234") // true
 *   isValidLLPIN("AAA1234")  // true
 *   isValidLLPIN("AA-1234")  // false
 */
export function isValidLLPIN(value: string): boolean {
  const llpin = compact(value);
  return llpin !== null && /^[A-Z]{3}\d{4}$/.test(llpin);
}
