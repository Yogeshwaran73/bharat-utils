# bharat-utils

भारतीय फ़ॉर्मैट के लिए छोटे, zero-dependency हेल्पर, जिनसे हर ऐप को कभी न कभी निपटना पड़ता है: PAN, GSTIN, IFSC, UPI, वाहन और लाइसेंस नंबर, PIN कोड, लाख और करोड़ में रुपये, और अप्रैल से मार्च तक का वित्तीय वर्ष।

अगर आपने कभी Stack Overflow से PAN regex कॉपी किया है, लाख/करोड़ के कॉमा हाथ से लगाए हैं, या अप्रैल में पता चला है कि आपका सर्वर अभी भी मार्च में था, तो यह आपके लिए है।

[![CI](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@yogeshwarans7/bharat-utils)](https://www.npmjs.com/package/@yogeshwarans7/bharat-utils)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

भाषाएँ: [English](README.md) · हिन्दी · [मराठी](README.mr.md) · [বাংলা](README.bn.md)

```bash
npm install @yogeshwarans7/bharat-utils
```

```ts
import { parseGSTIN, splitGST, createUPILink, toLakhCrore } from "@yogeshwarans7/bharat-utils";

parseGSTIN("27AAPFU0939F1ZV");
// { gstin: "27AAPFU0939F1ZV", stateCode: "27", state: "Maharashtra", pan: "AAPFU0939F", entityNumber: "1" }

splitGST({ amount: 1000, rate: 18, supplier: "27AAPFU0939F1ZV", placeOfSupply: "KA" });
// { supplyType: "inter-state", igst: 180, total: 1180, ... }

createUPILink({ payeeAddress: "chai@okicici", payeeName: "Chai Point", amount: 40 });
// "upi://pay?pa=chai%40okicici&pn=Chai%20Point&am=40.00&cu=INR"

toLakhCrore(15000000); // "1.5 crore"
```

Node 18+ और आधुनिक ब्राउज़र में चलता है। ESM और CommonJS बिल्ड, TypeScript टाइप शामिल हैं।

## यह कैसे काम करता है

- **लचीला इनपुट।** वैलिडेटर स्पेस, हाइफ़न और केस को अनदेखा करते हैं, इसलिए `"mh-12 ab 1234"` और `" abcpk1234f "` ठीक हैं।
- **`isValidX` boolean देता है, `parseX` ऑब्जेक्ट या `null`।** जब हाँ/न के साथ हिस्से (राज्य, धारक का प्रकार, बैंक) भी चाहिए हों तो `parseX` इस्तेमाल करें।
- **फ़ॉर्मैटर** ऐसे इनपुट पर `TypeError` या `RangeError` फेंकते हैं जिसे वे फ़ॉर्मैट नहीं कर सकते, खाली स्ट्रिंग देने के बजाय जिसे आप गलती से छाप दें।
- **तारीखें भारत के हिसाब से पढ़ी जाती हैं।** UTC पर चल रहा सर्वर भी `2027-03-31T20:00Z` को 1 अप्रैल मानेगा, क्योंकि भारत में वह 1 अप्रैल ही है। बदलने के लिए किसी भी डेट हेल्पर को `{ timeZone: "..." }` दें।
- **सिर्फ़ फ़ॉर्मैट की जाँच।** यहाँ कुछ भी किसी सरकारी API को कॉल नहीं करता। सही फ़ॉर्मैट वाला PAN या आधार नंबर इस बात का सबूत नहीं है कि वह किसी को जारी हुआ था।

## इसमें क्या है

### पहचान और कर

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `isValidPAN` / `parsePAN` | PAN फ़ॉर्मैट, धारक-प्रकार वाले अक्षर समेत। `parsePAN` बताता है कि यह व्यक्ति, कंपनी, ट्रस्ट, HUF आदि है। |
| `maskPAN` | `"ABCPK1234F"` → `"XXXXXX234F"` |
| `isValidAadhaar` | सही Verhoeff चेक डिजिट के साथ 12 अंक |
| `maskAadhaar` | `"XXXX XXXX 0124"` |
| `isValidVoterID` | EPIC नंबर फ़ॉर्मैट |
| `isValidDrivingLicence` / `parseDrivingLicence` | सारथी फ़ॉर्मैट: राज्य, RTO, जारी होने का वर्ष, सीरियल |
| `isValidTAN` | TAN फ़ॉर्मैट |

### व्यवसाय

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `isValidGSTIN` / `parseGSTIN` | फ़ॉर्मैट, राज्य कोड और चेकसम, हर पंजीकरण आकार के लिए (नियमित, TDS, TCS, UIN, अनिवासी, OIDAR)। राज्य, पंजीकरण प्रकार और अंदर का PAN देता है। |
| `getStateFromGSTIN` | पहले दो अंकों से राज्य |
| `splitGST` | किसी आपूर्ति के लिए CGST + SGST/UTGST या IGST, कर से अलग या कर समेत |
| `isValidCIN` / `parseCIN` | लिस्टिंग स्थिति, उद्योग कोड, राज्य, वर्ष और कंपनी वर्ग |
| `isValidHSN` | HSN/SAC कोड: 4, 6 या 8 अंक |

### बैंकिंग और भुगतान

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `isValidIFSC` / `parseIFSC` | बैंक और शाखा कोड, प्रमुख बैंकों के नाम |
| `getBankFromIFSC` | पहले चार अक्षरों से बैंक का नाम |
| `isValidMICR` / `parseMICR` | चेक MICR कोड के शहर, बैंक और शाखा वाले हिस्से |
| `isValidUPI` | UPI ID (VPA) फ़ॉर्मैट |
| `createUPILink` / `parseUPILink` | `upi://pay` लिंक बनाएँ या पढ़ें, जैसे QR कोड के लिए |

### स्थान

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `STATES` | सभी 28 राज्य और 8 केंद्र शासित प्रदेश, राजधानी, GST कोड और प्लेट कोड के साथ |
| `isValidPincode` | 6 अंकों का PIN फ़ॉर्मैट |
| `getPincodeRegion` | PIN के उपसर्ग से डाक क्षेत्र और संभावित राज्य |
| `isValidVehicleNumber` / `parseVehicleNumber` | राज्य प्लेट और भारत (BH) श्रृंखला |
| `getStateFromVehicleNumber` | प्लेट के पहले दो अक्षरों से राज्य |

### फ़ोन

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `isValidIndianMobile` | 10 अंकों के मोबाइल नंबर, +91 के साथ या बिना |
| `formatIndianMobile` | `"+91 98765 43210"` |

### संख्या और पैसा

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `formatINR` | `"₹12,34,567.00"`, दशमलव और प्रतीक के विकल्पों के साथ |
| `formatIndianNumber` | मुद्रा प्रतीक के बिना `"12,34,56,789"` |
| `parseIndianNumber` | `"₹12,34,567"`, `"Rs. 500/-"`, `"1.5 crore"`, `"45k"` पढ़ता है |
| `toLakhCrore` | `"1.5 crore"`, `"2.5 lakh"` |
| `fromDevanagariDigits` | `"२०२६"` → `"2026"` |
| `toDevanagariDigits` | `"2026"` → `"२०२६"` |
| `numberToWordsIndian` | `123456` → `"one lakh twenty-three thousand four hundred fifty-six"` |
| `amountInWords` | `21.5` → `"Rupees Twenty-One and Fifty Paise Only"`; छोटे अक्षरों के लिए `{ case: "lower" }` दें। |

### तारीखें

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `toIST` | `+05:30` ऑफ़सेट के साथ ISO स्ट्रिंग |
| `formatIndianDate` | `"26/01/2027"` |
| `getFinancialYear` | `"FY 2026-27"` |
| `getFinancialYearRange` | लेबल के साथ `startDate` और `endDate` |
| `getAssessmentYear` | `"AY 2027-28"`, जैसा ITR फ़ॉर्म चाहते हैं |
| `getFYQuarter` | `"Q1"` से `"Q4"`, अप्रैल से मार्च |

## कुछ उदाहरण

जानें PAN किसका है:

```ts
parsePAN("AAACR5055K");
// { pan: "AAACR5055K", holderType: "company", nameInitial: "R" }
```

जिस कीमत में GST पहले से शामिल है, उसमें से GST अलग करें:

```ts
splitGST({ amount: 1180, rate: 18, inclusive: true, supplier: "KA", placeOfSupply: "KA" });
// { supplyType: "intra-state", taxableValue: 1000, cgst: 90, sgst: 90, utgst: 0, igst: 0, totalTax: 180, total: 1180 }
```

वह PIN पकड़ें जो उपयोगकर्ता के चुने राज्य से मेल नहीं खाता:

```ts
getPincodeRegion("560034"); // { pincode: "560034", zone: "South", states: ["Karnataka"] }
```

राशि वैसे स्वीकार करें जैसे लोग लिखते हैं:

```ts
parseIndianNumber("Rs 2.25 lakhs"); // 225000
```

## गोपनीयता

सब कुछ स्थानीय रूप से चलता है और कहीं कुछ नहीं भेजा जाता। कृपया असली PAN, आधार या फ़ोन नंबर टेस्ट या issue में न डालें; यहाँ के उदाहरण बनाए हुए हैं।

## योगदान

[good first issue](https://github.com/Yogeshwaran73/bharat-utils/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) लेबल वाले issue शुरू करने के लिए अच्छी जगह हैं। अगर कोई फ़ॉर्मैट है जो आप बार-बार लिखते हैं और यहाँ नहीं है, तो कुछ उदाहरणों और नियम कहाँ से आते हैं, इसके साथ issue खोलें। [CONTRIBUTING.md](CONTRIBUTING.md) में लेआउट और PR भेजने का तरीका समझाया गया है।

## योगदानकर्ता

PR भेजने वाले सभी लोगों का धन्यवाद। यह सूची repo के इतिहास से अपने आप अपडेट होती है, इसलिए आपका पहला PR merge होते ही आपका चेहरा यहाँ दिखेगा।

<a href="https://github.com/Yogeshwaran73/bharat-utils/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Yogeshwaran73/bharat-utils" />
</a>

## लाइसेंस

MIT
