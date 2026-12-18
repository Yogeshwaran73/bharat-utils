import { byVehicleCode } from "./data/states";
import { calendarDay } from "./internal/dates";
import { compact } from "./internal/text";

/** The parts a driving licence number encodes.
 * @category Identity and tax */
export interface ParsedDrivingLicence {
  /** Normalised to the 15-character form, e.g. "HR0619850034761". */
  licence: string;
  stateCode: string;
  state: string;
  rtoCode: string;
  yearOfIssue: number;
  serial: string;
}

/**
 * Parses a driving licence number in the format used by Sarathi/Parivahan:
 * state code, 2-digit RTO, 4-digit year of issue, 7-digit serial.
 * "HR-0619850034761", "HR06 19850034761" and "HR0619850034761" all work.
 *
 * Older state-specific formats aren't recognised. Parivahan asks holders of
 * those to convert to this layout before searching, so we do the same.
 *
 * @example
 *   parseDrivingLicence("HR-0619850034761")
 *   // { licence: "HR0619850034761", stateCode: "HR", state: "Haryana",
 *   //   rtoCode: "06", yearOfIssue: 1985, serial: "0034761" }
 * @category Identity and tax
 */
export function parseDrivingLicence(value: string): ParsedDrivingLicence | null {
  const licence = compact(value);
  const m = licence && /^([A-Z]{2})(\d{2})(\d{4})(\d{7})$/.exec(licence);
  if (!licence || !m) return null;

  const state = byVehicleCode.get(m[1]);
  const year = Number(m[3]);
  if (!state || year < 1900 || year > calendarDay(new Date()).year) return null;

  return {
    licence,
    stateCode: m[1],
    state: state.name,
    rtoCode: m[2],
    yearOfIssue: year,
    serial: m[4],
  };
}

/**
 * @example
 *   isValidDrivingLicence("MH12 20110012345") // true
 * @category Identity and tax
 */
export function isValidDrivingLicence(value: string): boolean {
  return parseDrivingLicence(value) !== null;
}
