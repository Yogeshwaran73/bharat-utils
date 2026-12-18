import { byCode, byGstCode, STATES, UTGST_REGIONS, type State } from "./data/states";
import { compact, requireFiniteNumber } from "./internal/text";

/** What splitGST needs: an amount, a rate, whether it's tax-inclusive, and both places.
 * @category Business */
export interface GSTInput {
  /** In rupees. */
  amount: number;
  /** Total GST rate in percent, e.g. 18. */
  rate: number;
  /** Set when `amount` already includes GST. Defaults to false. */
  inclusive?: boolean;
  /** Supplier's location: a GSTIN, a GST state code ("27") or a state code ("MH"). */
  supplier: string;
  /** Place of supply, in any of the same forms. */
  placeOfSupply: string;
}

/** The CGST/SGST/UTGST or IGST split of a supply.
 * @category Business */
export interface GSTBreakup {
  supplyType: "intra-state" | "inter-state";
  taxableValue: number;
  cgst: number;
  /** Charged in states and in UTs with a legislature (Delhi, Puducherry, J&K). */
  sgst: number;
  /** Charged instead of SGST in the other UTs. */
  utgst: number;
  igst: number;
  totalTax: number;
  total: number;
}

function resolveState(input: string, field: string): State {
  const value = compact(input) ?? "";
  // A GSTIN starts with the GST state code, so either form ends up here.
  const state = /^\d{2}/.test(value)
    ? byGstCode.get(value.slice(0, 2))
    : (byCode.get(value) ?? STATES.find((s) => s.name.toUpperCase().replace(/\s/g, "") === value));
  if (!state) throw new RangeError(`Can't work out the state for ${field} "${input}"`);
  return state;
}

/**
 * Works out the CGST/SGST/UTGST or IGST split for a supply. Same state or UT
 * means intra-state (CGST plus SGST or UTGST, half each); anything else is
 * inter-state and gets IGST. Figures are rounded to the paisa, and the two
 * halves always add up to the total tax.
 *
 * It doesn't know rates; pass the one that applies to your goods or service.
 *
 * @example
 *   splitGST({ amount: 1000, rate: 18, supplier: "27AAPFU0939F1ZV", placeOfSupply: "MH" })
 *   // { supplyType: "intra-state", taxableValue: 1000, cgst: 90, sgst: 90, utgst: 0,
 *   //   igst: 0, totalTax: 180, total: 1180 }
 * @category Business
 */
export function splitGST(input: GSTInput): GSTBreakup {
  const amount = requireFiniteNumber(input?.amount, "amount");
  const rate = requireFiniteNumber(input.rate, "rate");
  if (amount < 0) throw new RangeError("amount can't be negative");
  if (rate < 0 || rate > 100) throw new RangeError("rate must be between 0 and 100");

  const from = resolveState(input.supplier, "supplier");
  const to = resolveState(input.placeOfSupply, "placeOfSupply");

  // Work in paise so the parts can't drift from the total.
  const gross = Math.round(amount * 100);
  const taxable = input.inclusive ? Math.round((gross * 100) / (100 + rate)) : gross;
  const tax = input.inclusive ? gross - taxable : Math.round((taxable * rate) / 100);

  const breakup: GSTBreakup = {
    supplyType: from === to ? "intra-state" : "inter-state",
    taxableValue: taxable / 100,
    cgst: 0,
    sgst: 0,
    utgst: 0,
    igst: 0,
    totalTax: tax / 100,
    total: (taxable + tax) / 100,
  };

  if (from !== to) {
    breakup.igst = tax / 100;
  } else {
    const central = Math.round(tax / 2);
    breakup.cgst = central / 100;
    breakup[UTGST_REGIONS.has(to.code) ? "utgst" : "sgst"] = (tax - central) / 100;
  }
  return breakup;
}
