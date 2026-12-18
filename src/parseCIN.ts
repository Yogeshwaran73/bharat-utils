import { byVehicleCode } from "./data/states";
import { calendarDay } from "./internal/dates";
import { compact } from "./internal/text";

// ROC state codes mostly match vehicle plates, with a few exceptions.
const ROC_STATE_CODES: Record<string, string> = {
  CT: "Chhattisgarh",
  UR: "Uttarakhand",
};

// Only the classes we could confirm. Others still pass validation, just
// without a label.
const COMPANY_CLASSES: Record<string, string> = {
  PLC: "Public limited company",
  PTC: "Private limited company",
  OPC: "One person company",
  ULL: "Public company with unlimited liability",
  ULT: "Private company with unlimited liability",
  GOI: "Central government company",
  SGC: "State government company",
  NPL: "Not-for-profit company",
  FTC: "Subsidiary of a foreign company",
};

/** The parts a CIN encodes.
 * @category Business */
export interface ParsedCIN {
  cin: string;
  listed: boolean;
  /** Five-digit industry (NIC) code. */
  industryCode: string;
  stateCode: string;
  /** null when we don't recognise the ROC state code. */
  state: string | null;
  yearOfIncorporation: number;
  companyClass: string;
  /** Human-readable class, or null if it's one we haven't mapped. */
  companyClassLabel: string | null;
  registrationNumber: string;
}

/**
 * Parses a 21-character Corporate Identification Number.
 *
 * @example
 *   parseCIN("L17110MH1973PLC019786")
 *   // { cin: "L17110MH1973PLC019786", listed: true, industryCode: "17110",
 *   //   stateCode: "MH", state: "Maharashtra", yearOfIncorporation: 1973,
 *   //   companyClass: "PLC", companyClassLabel: "Public limited company",
 *   //   registrationNumber: "019786" }
 * @category Business
 */
export function parseCIN(value: string): ParsedCIN | null {
  const cin = compact(value);
  const m = cin && /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/.exec(cin);
  if (!cin || !m) return null;

  const year = Number(m[4]);
  // Companies Act registrations go back to the 1850s; nothing is from the future.
  if (year < 1850 || year > calendarDay(new Date()).year) return null;

  const stateCode = m[3];
  return {
    cin,
    listed: m[1] === "L",
    industryCode: m[2],
    stateCode,
    state: ROC_STATE_CODES[stateCode] ?? byVehicleCode.get(stateCode)?.name ?? null,
    yearOfIncorporation: year,
    companyClass: m[5],
    companyClassLabel: COMPANY_CLASSES[m[5]] ?? null,
    registrationNumber: m[6],
  };
}
