/**
 * Validate HSN/SAC code format.
 *
 * An HSN (goods) or SAC (services) code is 4, 6 or 8 digits.
 * This checks the format only, not whether the code exists in the GST tariff.
 *
 * @example
 *   isValidHSN("8471") // true
 *   isValidHSN("847130") // true
 *   isValidHSN("84713010") // true
 *   isValidHSN("84713") // false
 */
export function isValidHSN(value: string): boolean {
  if (typeof value !== "string") return false;
  return /^(\d{4}|\d{6}|\d{8})$/.test(value);
}
