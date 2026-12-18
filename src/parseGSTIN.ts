import { byGstCode, GST_SPECIAL_CODES } from "./data/states";
import { gstinCheckChar } from "./internal/gstin";
import { compact } from "./internal/text";

/** What kind of GST registration a GSTIN is. */
export type GSTRegistrationType = "regular" | "tds" | "tcs" | "uin" | "non-resident" | "oidar";

/** The parts a GSTIN encodes.
 * @category Business */
export interface ParsedGSTIN {
  gstin: string;
  stateCode: string;
  /** State or UT name, or "Other Territory" / "Centre Jurisdiction". */
  state: string;
  /**
   * The holder's PAN, or the TAN of a government office or TDS deductor
   * registered on one. Null for the registrations that embed neither: a UN
   * body or embassy (UIN), a non-resident taxable person and an OIDAR
   * service provider.
   */
  pan: string | null;
  /**
   * 13th character: which registration this is for the PAN in that state
   * (1-9, then A-Z). For the shapes without a PAN it is the first letter of
   * UN / NR / OS.
   */
  entityNumber: string;
  /**
   * The kind of registration: a normal taxpayer, a TDS deductor or TCS
   * collector, or one of the special ones laid out without a PAN.
   */
  registrationType: GSTRegistrationType;
}

const PAN = /^[A-Z]{5}\d{4}[A-Z]$/;
// TAN: four letters, five digits, one letter (e.g. MUMA12345B).
const TAN = /^[A-Z]{4}\d{5}[A-Z]$/;
// Characters 3-12 of the shapes without a PAN: year, country, serial.
const YEAR_COUNTRY_SERIAL = /^\d{2}[A-Z]{3}\d{5}$/;

/**
 * Validates a GSTIN, checksum included, and splits it into parts. Returns
 * null if anything is off.
 *
 * Handles every shape GSTN issues: ordinary taxpayers, TDS deductors and
 * TCS collectors; and the special ones without a PAN, whose characters 3-12
 * are a year, country code and serial - a UN body or embassy (UIN), a
 * non-resident taxable person (NR) and an OIDAR online service provider
 * (OS, normally with state code 99). The check digit is the same scheme in
 * every shape.
 *
 * @example
 *   parseGSTIN("27AAPFU0939F1ZV")
 *   // { gstin: "27AAPFU0939F1ZV", stateCode: "27", state: "Maharashtra",
 *   //   pan: "AAPFU0939F", entityNumber: "1", registrationType: "regular" }
 * @category Business
 */
export function parseGSTIN(value: string): ParsedGSTIN | null {
  const gstin = compact(value);
  if (!gstin || gstin.length !== 15) return null;
  if (gstinCheckChar(gstin) !== gstin[14]) return null;

  const stateCode = gstin.slice(0, 2);
  const state = byGstCode.get(stateCode)?.name ?? GST_SPECIAL_CODES[stateCode];
  if (!state) return null;

  const panOrSerial = gstin.slice(2, 12);
  const entityNumber = gstin[12];
  const typeChar = gstin[13];

  // The shapes without a PAN: 13-14 are UN, NR or OS.
  if (YEAR_COUNTRY_SERIAL.test(panOrSerial)) {
    const registrationType =
      entityNumber === "U" && typeChar === "N"
        ? "uin"
        : entityNumber === "N" && typeChar === "R"
          ? "non-resident"
          : entityNumber === "O" && typeChar === "S"
            ? "oidar"
            : null;
    if (registrationType) {
      return { gstin, stateCode, state, pan: null, entityNumber, registrationType };
    }
  }

  // The shapes with a PAN (or TAN): 13 is the entity number, 14 the type.
  if (!/^[1-9A-Z]$/.test(entityNumber)) return null;
  const registrationType =
    typeChar === "D"
      ? "tds"
      : typeChar === "C"
        ? "tcs"
        : /^[Z1-9A-J]$/.test(typeChar)
          ? "regular"
          : null;
  if (!registrationType) return null;

  const pan = PAN.test(panOrSerial) ? panOrSerial : TAN.test(panOrSerial) ? panOrSerial : null;
  if (!pan) return null;

  return { gstin, stateCode, state, pan, entityNumber, registrationType };
}
