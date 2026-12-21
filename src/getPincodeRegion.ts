import { PIN_PREFIXES, ZONES } from "./data/pincodes";
import { byCode } from "./data/states";
import { compact } from "./internal/text";

/** What a PIN code's prefix tells you: the postal zone and the likely state(s).
 * @category Places */
export interface PincodeRegion {
  pincode: string;
  /** "North", "West", "South", "East" or "Army Postal Service". */
  zone: string;
  /**
   * States the prefix is allocated to. Usually one, sometimes two where a
   * circle covers both (Bihar and Jharkhand share 80-85). Empty for Army
   * Postal Service codes and for prefixes India Post hasn't allocated.
   */
  states: string[];
}

/**
 * Tells you roughly where a PIN code is from its first two or three digits.
 * Doesn't need a lookup table of 19,000 PINs, so it can't confirm a PIN
 * actually exists; it's for sanity checks like "this PIN doesn't belong to
 * the state the user picked".
 *
 * @example
 *   getPincodeRegion("560034") // { pincode: "560034", zone: "South", states: ["Karnataka"] }
 *   getPincodeRegion("800001") // { pincode: "800001", zone: "East", states: ["Bihar", "Jharkhand"] }
 * @category Places
 */
export function getPincodeRegion(value: string): PincodeRegion | null {
  const pincode = compact(value);
  if (!pincode || !/^[1-9]\d{5}$/.test(pincode)) return null;

  const codes =
    PIN_PREFIXES.get(pincode.slice(0, 3)) ?? PIN_PREFIXES.get(pincode.slice(0, 2)) ?? [];
  return {
    pincode,
    zone: ZONES[pincode[0]],
    states: codes.map((code) => byCode.get(code)!.name),
  };
}
