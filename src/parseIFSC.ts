import { BANKS } from "./data/banks";
import { compact } from "./internal/text";

/** The parts an IFSC encodes.
 * @category Banking and payments */
export interface ParsedIFSC {
  ifsc: string;
  bankCode: string;
  /** null when the bank isn't in our list yet. The code is still valid. */
  bank: string | null;
  branchCode: string;
}

/**
 * Splits an IFSC into bank and branch. The 5th character is always 0,
 * reserved by RBI for future use.
 *
 * @example
 *   parseIFSC("SBIN0001234")
 *   // { ifsc: "SBIN0001234", bankCode: "SBIN", bank: "State Bank of India", branchCode: "001234" }
 * @category Banking and payments
 */
export function parseIFSC(value: string): ParsedIFSC | null {
  const ifsc = compact(value);
  if (!ifsc || !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) return null;

  const bankCode = ifsc.slice(0, 4);
  return { ifsc, bankCode, bank: BANKS[bankCode] ?? null, branchCode: ifsc.slice(5) };
}
