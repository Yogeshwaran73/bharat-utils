import { formatIndianNumber } from "./indianNumbers";
import { requireFiniteNumber } from "./internal/text";

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Says an amount in lakh or crore, rounded to two decimals. Below one lakh
 * you get the plain number with Indian grouping.
 *
 * @example
 *   toLakhCrore(15000000) // "1.5 crore"
 *   toLakhCrore(250000)   // "2.5 lakh"
 *   toLakhCrore(9999999)  // "1 crore", since 99.99999 lakh rounds up
 *   toLakhCrore(99999)    // "99,999"
 * @category Numbers and money
 */
export function toLakhCrore(amount: number): string {
  requireFiniteNumber(amount, "amount");
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);

  const lakh = round2(abs / 1e5);
  if (abs >= 1e7 || lakh >= 100) return `${sign}${round2(abs / 1e7)} crore`;
  if (abs >= 1e5) return `${sign}${lakh} lakh`;
  return sign + formatIndianNumber(round2(abs));
}
