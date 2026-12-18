import { requireString } from "./internal/text";

const ZERO = 0x0966;

/**
 * Turns Devanagari digits (०-९) into ASCII digits and leaves everything
 * else alone, so "मूल्य ५००" becomes "मूल्य 500".
 *
 * @example
 *   fromDevanagariDigits("२०२६") // "2026"
 * @category Numbers and money
 */
export function fromDevanagariDigits(input: string): string {
  return requireString(input, "input").replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - ZERO));
}
