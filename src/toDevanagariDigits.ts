import { requireString } from "./internal/text";

/**
 * Convert 0-9 to Devanagari digits.
 *
 * @example
 *   toDevanagariDigits("2026") // "२०२६"
 *   toDevanagariDigits("Year 2026") // "Year २०२६"
 * @category Numbers and money
 */
export function toDevanagariDigits(input: string): string {
  return requireString(input, "input").replace(/[0-9]/g, (digit) =>
    String.fromCharCode(0x0966 + Number(digit)),
  );
}
