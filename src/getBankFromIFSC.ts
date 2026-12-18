import { BANKS } from "./data/banks";

/**
 * Looks up the bank from an IFSC's first four letters. Returns null for
 * banks we don't list yet, without checking the rest of the code.
 *
 * @example
 *   getBankFromIFSC("UTIB0000001") // "Axis Bank"
 * @category Banking and payments
 */
export function getBankFromIFSC(ifsc: string): string | null {
  if (typeof ifsc !== "string") return null;
  return BANKS[ifsc.trim().toUpperCase().slice(0, 4)] ?? null;
}
