import { compact } from "./internal/text";

/**
 * Checks an HSN or SAC code: 4, 6 or 8 digits. Invoices usually need 4 or 6
 * depending on turnover, and 8 for exports.
 *
 * @example
 *   isValidHSN("8471")     // true
 *   isValidHSN("84713010") // true
 *   isValidHSN("84713")    // false
 * @category Business
 */
export function isValidHSN(value: string): boolean {
  const code = compact(value);
  return code !== null && /^\d{4}(?:\d{2}){0,2}$/.test(code);
}
