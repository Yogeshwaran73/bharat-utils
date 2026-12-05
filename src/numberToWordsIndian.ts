const ONES = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function twoDigits(n: number): string {
  if (n < 20) return ONES[n];
  const tens = TENS[Math.floor(n / 10)];
  const ones = n % 10;
  return ones ? `${tens}-${ONES[ones]}` : tens;
}

/**
 * Converts a whole number (0 to 99,99,99,999) into English words
 * using the Indian numbering system (thousand, lakh, crore).
 *
 * @example
 *   numberToWordsIndian(0)        // "zero"
 *   numberToWordsIndian(123456)   // "one lakh twenty-three thousand four hundred fifty-six"
 *   numberToWordsIndian(10000000) // "one crore"
 */
export function numberToWordsIndian(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999999999) {
    throw new RangeError("n must be a whole number from 0 to 99,99,99,999");
  }
  if (n === 0) return "zero";

  const crore = Math.floor(n / 1e7);
  const lakh = Math.floor((n % 1e7) / 1e5);
  const thousand = Math.floor((n % 1e5) / 1e3);
  const hundred = Math.floor((n % 1e3) / 100);
  const rest = n % 100;

  const parts: string[] = [];
  if (crore) parts.push(`${twoDigits(crore)} crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} thousand`);
  if (hundred) parts.push(`${ONES[hundred]} hundred`);
  if (rest) parts.push(twoDigits(rest));
  return parts.join(" ");
}