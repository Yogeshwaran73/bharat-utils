import { requireFiniteNumber } from "./internal/text";

/**
 * Groups digits the Indian way (last three, then pairs) without a currency
 * symbol. Keeps up to two decimals unless you say otherwise.
 *
 * @example
 *   formatIndianNumber(123456789)       // "12,34,56,789"
 *   formatIndianNumber(1234.5)          // "1,234.5"
 *   formatIndianNumber(1234.5, 2)       // "1,234.50"
 * @category Numbers and money
 */
export function formatIndianNumber(value: number, decimals?: number): string {
  requireFiniteNumber(value, "value");
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals ?? 0,
    maximumFractionDigits: decimals ?? 2,
  }).format(value);
}

const UNITS: [RegExp, number][] = [
  [/^(crores?|cr)$/, 1e7],
  [/^(lakhs?|lacs?|l)$/, 1e5],
  [/^(thousand|k)$/, 1e3],
];

/**
 * Reads amounts the way people type them in India: "₹12,34,567.50",
 * "Rs. 2,500", "1.5 crore", "3 lakh", "45k". Returns null if it can't make
 * sense of the text rather than guessing.
 *
 * @example
 *   parseIndianNumber("₹12,34,567.50") // 1234567.5
 *   parseIndianNumber("-₹1,000.00")    // -1000
 *   parseIndianNumber("1.5 crore")     // 15000000
 *   parseIndianNumber("Rs 2.25 lakhs") // 225000
 *   parseIndianNumber("twelve")        // null
 * @category Numbers and money
 */
export function parseIndianNumber(text: string): number | null {
  if (typeof text !== "string") return null;

  // formatINR puts the minus before the symbol ("-₹1,000.00"), unlike a bare
  // "-1000", which the number regex below already handles. Remember that
  // sign here and apply it to the result at the end.
  const lowered = text.trim().toLowerCase();
  const negative = /^-\s*(₹|rs\.?|inr)/.test(lowered);

  const cleaned = lowered
    .replace(/^-?\s*(₹|rs\.?|inr)\s*/, "")
    .replace(/\/-$/, "") // "Rs. 500/-" on cheques and invoices
    .replace(/,/g, "")
    .trim();

  const m = /^(-?\d+(?:\.\d+)?)\s*([a-z]*)$/.exec(cleaned);
  if (!m) return null;
  if (negative && m[1].startsWith("-")) return null; // "-₹-1000": two minuses
  const applySign = (value: number) => (negative && value !== 0 ? -value : value);

  const n = Number(m[1]);
  if (!m[2]) return applySign(n);

  const unit = UNITS.find(([pattern]) => pattern.test(m[2]));
  if (!unit) return null;
  // 1.1 * 1e7 is 11000000.000000002; nobody means that.
  return applySign(Math.round(n * unit[1] * 100) / 100);
}
