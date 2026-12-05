/**
 * Expresses a number in lakh or crore (Indian numbering system).
 * Rounds to at most 2 decimals and drops trailing zeros.
 * Below 1 lakh, returns the number with Indian comma grouping.
 *
 * @example
 *   toLakhCrore(15000000) // "1.5 crore"
 *   toLakhCrore(10000000) // "1 crore"
 *   toLakhCrore(250000)   // "2.5 lakh"
 *   toLakhCrore(99999)    // "99,999"
 */
export function toLakhCrore(amount: number): string {
  if (!Number.isFinite(amount)) throw new Error("amount must be a finite number");
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);
  if (abs >= 1e7) return `${sign}${Number((abs / 1e7).toFixed(2))} crore`;
  if (abs >= 1e5) return `${sign}${Number((abs / 1e5).toFixed(2))} lakh`;
  return `${sign}${abs.toLocaleString("en-IN")}`;
}