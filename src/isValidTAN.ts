/**
 * Check whether a TAN has four letters, five digits, and a final letter.
 *
 * @example
 *   isValidTAN("MUMA12345B") // true
 *   isValidTAN("MUM12345B") // false
 */
export function isValidTAN(value: string): boolean {
  return typeof value === "string" && /^[a-z]{4}[0-9]{5}[a-z]$/i.test(value);
}
