import { compact, requireString } from "./internal/text";

/**
 * Hides all but the last four characters of a PAN, for receipts and UIs.
 * Throws if the input isn't ten characters long.
 *
 * @example
 *   maskPAN("abcpk1234f") // "XXXXXX234F"
 * @category Identity and tax
 */
export function maskPAN(value: string): string {
  const pan = compact(requireString(value, "PAN"))!;
  if (pan.length !== 10) throw new RangeError("PAN must be 10 characters");
  return "XXXXXX" + pan.slice(-4);
}
