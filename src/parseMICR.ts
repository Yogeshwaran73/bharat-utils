import { compact } from "./internal/text";

/** The parts of a cheque MICR code.
 * @category Banking and payments */
export interface ParsedMICR {
  micr: string;
  /** First three digits. Usually lines up with the city's PIN prefix. */
  cityCode: string;
  bankCode: string;
  branchCode: string;
}

/**
 * Splits the 9-digit MICR code printed on cheques into city, bank and
 * branch parts, following RBI's cheque processing guidelines.
 *
 * @example
 *   parseMICR("400240071")
 *   // { micr: "400240071", cityCode: "400", bankCode: "240", branchCode: "071" }
 * @category Banking and payments
 */
export function parseMICR(value: string): ParsedMICR | null {
  const micr = compact(value);
  if (!micr || !/^\d{9}$/.test(micr)) return null;

  return {
    micr,
    cityCode: micr.slice(0, 3),
    bankCode: micr.slice(3, 6),
    branchCode: micr.slice(6),
  };
}

/**
 * @example
 *   isValidMICR("400 240 071") // true
 * @category Banking and payments
 */
export function isValidMICR(value: string): boolean {
  return parseMICR(value) !== null;
}
