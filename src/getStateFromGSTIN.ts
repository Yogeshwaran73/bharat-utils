import { byGstCode, GST_SPECIAL_CODES } from "./data/states";

/**
 * Reads the state from the first two digits of a GSTIN. It doesn't validate
 * the rest; use parseGSTIN when you need both.
 *
 * @example
 *   getStateFromGSTIN("29AAAAA0000A1Z5") // "Karnataka"
 *   getStateFromGSTIN("00AAAAA0000A1Z5") // null
 * @category Business
 */
export function getStateFromGSTIN(gstin: string): string | null {
  if (typeof gstin !== "string") return null;
  const code = gstin.trim().slice(0, 2);
  return byGstCode.get(code)?.name ?? GST_SPECIAL_CODES[code] ?? null;
}
