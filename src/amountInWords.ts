import { requireFiniteNumber } from "./internal/text";
import { numberToWordsIndian } from "./numberToWordsIndian";

export interface AmountInWordsOptions {
  case?: "title" | "lower";
}

// Decimal rounding matches the amount printed by formatINR, including half-paisa ties.
const decimalAmount = new Intl.NumberFormat("en-IN", {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Writes a non-negative amount in invoice words, up to 99,99,99,999 whole rupees
 * after rounding to the nearest paisa.
 * @example amountInWords(21.5) // "Rupees Twenty-One and Fifty Paise Only"
 */
export function amountInWords(amount: number, options: AmountInWordsOptions = {}): string {
  requireFiniteNumber(amount, "amount");
  if (amount < 0) throw new RangeError("amount must be non-negative");

  const [rupees, paise] = decimalAmount.format(amount).split(".").map(Number);
  const words = (value: number) => {
    const lower = numberToWordsIndian(value);
    return options.case === "lower" ? lower : lower.replace(/\b[a-z]/g, (c) => c.toUpperCase());
  };

  const fraction = paise ? ` and ${words(paise)} ${paise === 1 ? "Paisa" : "Paise"}` : "";
  const result = `Rupees ${words(rupees)}${fraction} Only`;
  return options.case === "lower" ? result.toLowerCase() : result;
}
