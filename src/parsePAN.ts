import { compact } from "./internal/text";

/** The kinds of PAN holder the Income Tax Department issues.
 * @category Identity and tax */
export type PANHolderType =
  | "individual"
  | "company"
  | "firm"
  | "hindu-undivided-family"
  | "association-of-persons"
  | "body-of-individuals"
  | "trust"
  | "local-authority"
  | "artificial-juridical-person"
  | "government";

// 4th character of the PAN, as listed by the Income Tax Department.
const HOLDER_TYPES: Record<string, PANHolderType> = {
  P: "individual",
  C: "company",
  F: "firm",
  H: "hindu-undivided-family",
  A: "association-of-persons",
  B: "body-of-individuals",
  T: "trust",
  L: "local-authority",
  J: "artificial-juridical-person",
  G: "government",
};

/** The parts a PAN encodes.
 * @category Identity and tax */
export interface ParsedPAN {
  pan: string;
  holderType: PANHolderType;
  /** First letter of the surname for individuals, of the name otherwise. */
  nameInitial: string;
}

/**
 * Breaks a PAN into what its characters encode. Returns null if it isn't a
 * well-formed PAN, including when the 4th letter isn't a known holder type.
 *
 * @example
 *   parsePAN("ABCPK1234F")
 *   // { pan: "ABCPK1234F", holderType: "individual", nameInitial: "K" }
 * @category Identity and tax
 */
export function parsePAN(value: string): ParsedPAN | null {
  const pan = compact(value);
  if (!pan || !/^[A-Z]{5}\d{4}[A-Z]$/.test(pan)) return null;

  const holderType = HOLDER_TYPES[pan[3]];
  if (!holderType) return null;

  return { pan, holderType, nameInitial: pan[4] };
}
