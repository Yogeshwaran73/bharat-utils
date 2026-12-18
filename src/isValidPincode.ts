/**
 * Checks whether a string is a valid Indian PIN code.
 *
 * A PIN code has 6 digits and the first digit is never 0.
 * One space after the first 3 digits is allowed ("110 001").
 *
 * @example
 *   isValidPincode("110001")  // true
 *   isValidPincode("110 001") // true
 *   isValidPincode("011001")  // false
 *   isValidPincode("11001")   // false
 * @category Places
 */
export function isValidPincode(value: string): boolean {
  if (typeof value !== "string") return false;
  const cleaned = value.trim().replace(/^(\d{3}) (\d{3})$/, "$1$2");
  return /^[1-9]\d{5}$/.test(cleaned);
}
