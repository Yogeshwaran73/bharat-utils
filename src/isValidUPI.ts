/**
 * Checks whether a string is a valid UPI ID format.
 *
 * A UPI ID looks like "name@bank":
 * - before the @: 2–256 characters (letters, digits, ".", "_", "-")
 * - after the @: 2–64 letters (the bank / PSP handle)
 *
 * @example
 *   isValidUPI("yogesh@okaxis") // true
 *   isValidUPI("shop.name-1@ybl") // true
 *   isValidUPI("yogesh") // false
 *   isValidUPI("a@b") // false
 * @category Banking and payments
 */
export function isValidUPI(value: string): boolean {
  if (typeof value !== "string") return false;
  return /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(value.trim());
}
