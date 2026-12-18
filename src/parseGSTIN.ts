import { byGstCode, GST_SPECIAL_CODES } from "./data/states";
import { gstinCheckChar } from "./internal/gstin";
import { compact } from "./internal/text";

/** The parts a GSTIN encodes.
 * @category Business */
export interface ParsedGSTIN {
  gstin: string;
  stateCode: string;
  /** State or UT name, or "Other Territory" / "Centre Jurisdiction". */
  state: string;
  /** The holder's PAN, characters 3 to 12. */
  pan: string;
  /** 13th character: which registration this is for the PAN in that state (1-9, then A-Z). */
  entityNumber: string;
}

/**
 * Validates a regular taxpayer's GSTIN, checksum included, and splits it
 * into parts. Returns null if anything is off.
 *
 * Special registrations that don't embed a PAN (OIDAR, UN bodies) aren't
 * covered yet.
 *
 * @example
 *   parseGSTIN("27AAPFU0939F1ZV")
 *   // { gstin: "27AAPFU0939F1ZV", stateCode: "27", state: "Maharashtra",
 *   //   pan: "AAPFU0939F", entityNumber: "1" }
 * @category Business
 */
export function parseGSTIN(value: string): ParsedGSTIN | null {
  const gstin = compact(value);
  if (!gstin || !/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin)) {
    return null;
  }
  if (gstinCheckChar(gstin) !== gstin[14]) return null;

  const stateCode = gstin.slice(0, 2);
  const state = byGstCode.get(stateCode)?.name ?? GST_SPECIAL_CODES[stateCode];
  if (!state) return null;

  return {
    gstin,
    stateCode,
    state,
    pan: gstin.slice(2, 12),
    entityNumber: gstin[12],
  };
}
