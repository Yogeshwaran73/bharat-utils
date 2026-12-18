import { compact } from "./internal/text";

/**
 * Checks a TAN (Tax Deduction and Collection Account Number): 4 letters,
 * 5 digits, 1 letter.
 *
 * @example
 *   isValidTAN("MUMA12345B") // true
 *   isValidTAN("MUM12345B")  // false
 * @category Identity and tax
 */
export function isValidTAN(value: string): boolean {
  const tan = compact(value);
  return tan !== null && /^[A-Z]{4}\d{5}[A-Z]$/.test(tan);
}
