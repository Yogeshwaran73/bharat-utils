import { requireFiniteNumber } from "./internal/text";

/** Options for formatINR: digits after the decimal point and the rupee symbol.
 * @category Numbers and money */
export interface FormatINROptions {
  /** Digits after the decimal point. Defaults to 2. */
  decimals?: number;
  /** Prefix with ₹. Defaults to true. */
  symbol?: boolean;
}

const cache = new Map<string, Intl.NumberFormat>();

function formatter(decimals: number, symbol: boolean): Intl.NumberFormat {
  const key = `${decimals}:${symbol}`;
  let f = cache.get(key);
  if (!f) {
    f = new Intl.NumberFormat("en-IN", {
      ...(symbol ? { style: "currency", currency: "INR" } : {}),
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    cache.set(key, f);
  }
  return f;
}

/**
 * Formats rupees with lakh/crore grouping.
 *
 * @example
 *   formatINR(1234567)                  // "₹12,34,567.00"
 *   formatINR(1234567, { decimals: 0 }) // "₹12,34,567"
 *   formatINR(-1000, { symbol: false }) // "-1,000.00"
 * @category Numbers and money
 */
export function formatINR(amount: number, options: FormatINROptions = {}): string {
  requireFiniteNumber(amount, "amount");
  const { decimals = 2, symbol = true } = options;
  return formatter(decimals, symbol).format(amount);
}
