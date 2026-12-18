const ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** Words for 0–99, hyphenated for 21–99 (e.g. "fifty-six"). */
function twoDigitWords(n: number): string {
  if (n < 20) return ONES[n];
  const tens = TENS[Math.floor(n / 10)];
  const ones = n % 10;
  return ones === 0 ? tens : `${tens}-${ONES[ones]}`;
}

/**
 * Number to words (Indian system).
 *
 * Converts a whole number from 0 to 99,99,99,999 into lowercase English words
 * using crore, lakh and thousand. Anything else throws a RangeError.
 *
 * @example
 *   numberToWordsIndian(0) // "zero"
 *   numberToWordsIndian(123456) // "one lakh twenty-three thousand four hundred fifty-six"
 *   numberToWordsIndian(10000000) // "one crore"
 * @category Numbers and money
 */
export function numberToWordsIndian(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999999999) {
    throw new RangeError("numberToWordsIndian expects a whole number from 0 to 99,99,99,999");
  }
  if (n === 0) return "zero";

  const parts: string[] = [];
  const crore = Math.floor(n / 1e7);
  const lakh = Math.floor(n / 1e5) % 100;
  const thousand = Math.floor(n / 1000) % 100;
  const hundred = Math.floor(n / 100) % 10;
  const rest = n % 100;

  if (crore) parts.push(`${twoDigitWords(crore)} crore`);
  if (lakh) parts.push(`${twoDigitWords(lakh)} lakh`);
  if (thousand) parts.push(`${twoDigitWords(thousand)} thousand`);
  if (hundred) parts.push(`${ONES[hundred]} hundred`);
  if (rest) parts.push(twoDigitWords(rest));

  return parts.join(" ");
}
