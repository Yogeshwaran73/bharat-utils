// Every number from 1 to 99 is its own word in Hindi (7 is सात, 17 is
// सत्रह, 27 is सत्ताईस...), so unlike the English version this is a plain
// lookup table of 0-99. Spellings follow the standard ginti (गिनती) tables;
// variants in common use include उनासी for 79 and चौवालीस for 44.
const WORDS_0_TO_99 = [
  "शून्य",
  "एक",
  "दो",
  "तीन",
  "चार",
  "पाँच",
  "छह",
  "सात",
  "आठ",
  "नौ",
  "दस",
  "ग्यारह",
  "बारह",
  "तेरह",
  "चौदह",
  "पंद्रह",
  "सोलह",
  "सत्रह",
  "अठारह",
  "उन्नीस",
  "बीस",
  "इक्कीस",
  "बाईस",
  "तेईस",
  "चौबीस",
  "पच्चीस",
  "छब्बीस",
  "सत्ताईस",
  "अट्ठाईस",
  "उनतीस",
  "तीस",
  "इकतीस",
  "बत्तीस",
  "तैंतीस",
  "चौंतीस",
  "पैंतीस",
  "छत्तीस",
  "सैंतीस",
  "अड़तीस",
  "उनतालीस",
  "चालीस",
  "इकतालीस",
  "बयालीस",
  "तैंतालीस",
  "चवालीस",
  "पैंतालीस",
  "छियालीस",
  "सैंतालीस",
  "अड़तालीस",
  "उनचास",
  "पचास",
  "इक्यावन",
  "बावन",
  "तिरपन",
  "चौवन",
  "पचपन",
  "छप्पन",
  "सत्तावन",
  "अट्ठावन",
  "उनसठ",
  "साठ",
  "इकसठ",
  "बासठ",
  "तिरसठ",
  "चौंसठ",
  "पैंसठ",
  "छियासठ",
  "सड़सठ",
  "अड़सठ",
  "उनहत्तर",
  "सत्तर",
  "इकहत्तर",
  "बहत्तर",
  "तिहत्तर",
  "चौहत्तर",
  "पचहत्तर",
  "छिहत्तर",
  "सतहत्तर",
  "अठहत्तर",
  "उन्यासी",
  "अस्सी",
  "इक्यासी",
  "बयासी",
  "तिरासी",
  "चौरासी",
  "पचासी",
  "छियासी",
  "सत्तासी",
  "अट्ठासी",
  "नवासी",
  "नब्बे",
  "इक्यानवे",
  "बानवे",
  "तिरानवे",
  "चौरानवे",
  "पचानवे",
  "छियानवे",
  "सत्तानवे",
  "अट्ठानवे",
  "निन्यानवे",
];

/**
 * Number to words (Hindi, Indian system).
 *
 * Converts a whole number from 0 to 99,99,99,999 into Hindi words using
 * करोड़, लाख and हज़ार — always with the nukta (हज़ार, not हजार). Anything
 * else throws a RangeError.
 *
 * @example
 *   numberToWordsHindi(0) // "शून्य"
 *   numberToWordsHindi(123456) // "एक लाख तेईस हज़ार चार सौ छप्पन"
 *   numberToWordsHindi(10000000) // "एक करोड़"
 */
export function numberToWordsHindi(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999999999) {
    throw new RangeError("numberToWordsHindi expects a whole number from 0 to 99,99,99,999");
  }
  if (n === 0) return WORDS_0_TO_99[0];

  const parts: string[] = [];
  const crore = Math.floor(n / 1e7);
  const lakh = Math.floor(n / 1e5) % 100;
  const thousand = Math.floor(n / 1000) % 100;
  const hundred = Math.floor(n / 100) % 10;
  const rest = n % 100;

  if (crore) parts.push(`${WORDS_0_TO_99[crore]} करोड़`);
  if (lakh) parts.push(`${WORDS_0_TO_99[lakh]} लाख`);
  if (thousand) parts.push(`${WORDS_0_TO_99[thousand]} हज़ार`);
  if (hundred) parts.push(`${WORDS_0_TO_99[hundred]} सौ`);
  if (rest) parts.push(WORDS_0_TO_99[rest]);

  return parts.join(" ");
}
