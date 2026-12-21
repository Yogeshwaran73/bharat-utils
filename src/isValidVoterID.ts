import { compact } from "./internal/text";

/**
 * Checks a Voter ID (EPIC) number: 3 letters followed by 7 digits.
 *
 * @example
 *   isValidVoterID("abc1234567") // true
 *   isValidVoterID("AB12345678") // false
 * @category Identity and tax
 */
export function isValidVoterID(value: string): boolean {
  const epic = compact(value);
  return epic !== null && /^[A-Z]{3}\d{7}$/.test(epic);
}
