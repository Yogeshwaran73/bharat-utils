/**
 * Validate PAN card format.
 *
 * TODO: Not implemented yet. See GitHub issue #1 and CONTRIBUTING.md.
 *
 * @example
 *   isValidPAN("ABCDE1234F") // true
 *   isValidPAN("abcde1234f") // true
 *   isValidPAN("ABCD1234F") // false
 *   isValidPAN("") // false
 */
export function isValidPAN(value: string): boolean {
  if (typeof value !== "string") return false;
  return /^[A-Z]{5}\d{4}[A-Z]$/.test(value.trim().toUpperCase());
}
