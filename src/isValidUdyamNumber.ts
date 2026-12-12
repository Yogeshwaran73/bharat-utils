import { byCode } from "./data/states";

export interface ParsedUdyamNumber {
  stateCode: string;
  districtCode: string;
  serial: string;
}

/**
 * Parses the registration number format documented by the Ministry of MSME:
 * https://www.udyamregistration.gov.in/Udyam_Login.aspx
 * District and serial are strings to retain their leading zeros.
 */
export function parseUdyamNumber(value: string): ParsedUdyamNumber | null {
  if (typeof value !== "string") return null;
  const match = /^UDYAM-([A-Z]{2})-(\d{2})-(\d{7})$/i.exec(value.replace(/\s/g, ""));
  if (!match) return null;

  const stateCode = match[1].toUpperCase();
  if (!byCode.has(stateCode)) return null;
  return { stateCode, districtCode: match[2], serial: match[3] };
}

/** Checks the format and state code of an Udyam number, without querying the registry. */
export function isValidUdyamNumber(value: string): boolean {
  return parseUdyamNumber(value) !== null;
}
