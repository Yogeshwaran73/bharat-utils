import { compact } from "./internal/text";

/**
 * Checks an LLPIN (Limited Liability Partnership Identification Number).
 *
 * MCA allots LLPINs as three letters and four digits, shown as AAA-1234 in
 * its company/LLP master data.
 *
 * @example
 *   isValidLLPIN("AAA-1234") // true
 *   isValidLLPIN("aaa1234")  // true
 *   isValidLLPIN("AA-1234")  // false
 */
export function isValidLLPIN(value: string): boolean {
  const llpin = compact(value);
  return llpin !== null && /^[A-Z]{3}\d{4}$/.test(llpin);
}
