import { requireString } from "./internal/text";

/**
 * Each script's digits are a contiguous Unicode block that starts at its zero.
 */
const ZERO_CODE_POINTS = {
  devanagari: 0x0966,
  bengali: 0x09e6,
  gurmukhi: 0x0a66,
  gujarati: 0x0ae6,
  odia: 0x0b66,
  tamil: 0x0be6,
  telugu: 0x0c66,
  kannada: 0x0ce6,
  malayalam: 0x0d66,
} as const;

/** An Indian script that toIndicDigits and fromIndicDigits know.
 * @category Numbers and money */
export type IndicScript = keyof typeof ZERO_CODE_POINTS;

const DIGIT_BY_CHAR = new Map<string, string>();
for (const zero of Object.values(ZERO_CODE_POINTS)) {
  for (let digit = 0; digit <= 9; digit++) {
    DIGIT_BY_CHAR.set(String.fromCharCode(zero + digit), String(digit));
  }
}
const ANY_INDIC_DIGIT = new RegExp(`[${Array.from(DIGIT_BY_CHAR.keys()).join("")}]`, "g");

/**
 * Convert 0-9 to the digits of an Indian script.
 *
 * @example
 *   toIndicDigits("2026", "tamil") // "௨௦௨௬"
 *   toIndicDigits("2026", "bengali") // "২০২৬"
 * @category Numbers and money
 */
export function toIndicDigits(input: string, script: IndicScript): string {
  requireString(input, "input");
  if (!Object.prototype.hasOwnProperty.call(ZERO_CODE_POINTS, script)) {
    throw new RangeError(`unsupported script: ${String(script)}`);
  }
  const zero = ZERO_CODE_POINTS[script];
  return input.replace(/[0-9]/g, (digit) => String.fromCharCode(zero + Number(digit)));
}

/**
 * Turns digits from any supported Indian script into ASCII digits and leaves
 * everything else alone. Scripts may be mixed in one string.
 *
 * @example
 *   fromIndicDigits("২০২৬") // "2026"
 *   fromIndicDigits("௨০২6") // "2026"
 * @category Numbers and money
 */
export function fromIndicDigits(input: string): string {
  return requireString(input, "input").replace(
    ANY_INDIC_DIGIT,
    (char) => DIGIT_BY_CHAR.get(char) ?? char,
  );
}
