# bharat-utils

छोटे, बिना किसी dependency वाले हेल्पर उन भारतीय फ़ॉर्मैट के लिए जिन्हें हर ऐप को कभी न कभी संभालना पड़ता है: PAN, GSTIN, IFSC, UPI, वाहन और लाइसेंस नंबर, PIN कोड, लाख और करोड़ में रुपये, और अप्रैल से मार्च वाला वित्तीय वर्ष।

अगर आपने कभी Stack Overflow से PAN का regex कॉपी किया है, लाख/करोड़ के कॉमा हाथ से लगाए हैं, या अप्रैल में पता लगाया है कि आपका सर्वर अभी भी मार्च समझ रहा था, तो यह आपके लिए है।

[![CI](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@yogeshwarans7/bharat-utils)](https://www.npmjs.com/package/@yogeshwarans7/bharat-utils)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

भाषाएँ: [English](README.md) · [मराठी](README.mr.md) · हिन्दी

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

Node 18+ और आधुनिक ब्राउज़रों में काम करता है। ESM और CommonJS दोनों बिल्ड, TypeScript टाइप्स के साथ।

## यह कैसे काम करता है

- **छूट देने वाला इनपुट।** वैलिडेटर स्पेस, हाइफ़न और छोटे-बड़े अक्षरों को अनदेखा करते हैं, इसलिए `"mh-12 ab 1234"` और `" abcpk1234f "` दोनों चलेंगे।
- **`isValidX` बूलियन लौटाता है, `parseX` ऑब्जेक्ट या `null` लौटाता है।** जब आप हाँ/ना के साथ-साथ हिस्से (राज्य, होल्डर का प्रकार, बैंक) भी चाहते हैं, तो `parseX` का इस्तेमाल करें।
- **फ़ॉर्मैटर ग़लत इनपुट पर थ्रो करते हैं** — टाइप या रेंज ग़लत होने पर `TypeError` या `RangeError` — बजाय खाली स्ट्रिंग लौटाने के, जिसे आप ग़लती से छाप सकते हैं।
- **तिथियाँ भारत के समय से पढ़ी जाती हैं।** UTC पर चल रहा सर्वर भी `2027-03-31T20:00Z` को 1 अप्रैल ही मानेगा, क्योंकि भारत में यह 1 अप्रैल है। इसे बदलने के लिए किसी भी डेट हेल्पर को `{ timeZone: "..." }` पास करें।
- **सिर्फ़ फ़ॉर्मैट की जाँच।** यहाँ कुछ भी किसी सरकारी API को कॉल नहीं करता। ठीक-ठाक फ़ॉर्मैट वाला PAN या Aadhaar नंबर किसी को जारी किया गया है, इसका प्रमाण नहीं है।

## इसमें क्या है

### पहचान और कर

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `isValidPAN` / `parsePAN` | PAN का फ़ॉर्मैट, होल्डर-टाइप अक्षर सहित। `parsePAN` बताता है कि यह व्यक्ति, कंपनी, ट्रस्ट, HUF है या कोई और। |
| `maskPAN` | `"ABCPK1234F"` → `"XXXXXX234F"` |
| `isValidAadhaar` | सही Verhoeff चेक अंक के साथ 12 अंक |
| `maskAadhaar` | `"XXXX XXXX 0124"` |
| `isValidVoterID` | EPIC नंबर का फ़ॉर्मैट |
| `isValidDrivingLicence` / `parseDrivingLicence` | सारथी फ़ॉर्मैट: राज्य, RTO, जारी करने का वर्ष, क्रमांक |
| `isValidTAN` | TAN का फ़ॉर्मैट |

### व्यवसाय

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `isValidGSTIN` / `parseGSTIN` | फ़ॉर्मैट, राज्य कोड और चेकसम। राज्य और अंदर छिपा PAN देता है। |
| `getStateFromGSTIN` | पहले दो अंकों से राज्य |
| `splitGST` | किसी सप्लाई पर CGST + SGST/UTGST या IGST, कर सहित या कर रहित |
| `isValidCIN` / `parseCIN` | लिस्टिंग स्थिति, उद्योग कोड, राज्य, वर्ष और कंपनी वर्ग |
| `isValidHSN` | HSN/SAC कोड: 4, 6 या 8 अंक |

### बैंकिंग और भुगतान

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `isValidIFSC` / `parseIFSC` | बैंक और शाखा कोड, प्रमुख बैंकों के लिए बैंक का नाम |
| `getBankFromIFSC` | पहले चार अक्षरों से बैंक का नाम |
| `isValidMICR` / `parseMICR` | चेक MICR कोड के शहर, बैंक और शाखा वाले हिस्से |
| `isValidUPI` | UPI ID (VPA) का फ़ॉर्मैट |
| `createUPILink` / `parseUPILink` | `upi://pay` लिंक बनाएँ या पढ़ें, जैसे QR कोड के लिए |

### स्थान

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `STATES` | राजधानी, GST कोड और प्लेट कोड के साथ सभी 28 राज्य और 8 केंद्र शासित प्रदेश |
| `isValidPincode` | 6-अंक का PIN फ़ॉर्मैट |
| `getPincodeRegion` | PIN के उपसर्ग से डाक क्षेत्र और संभावित राज्य |
| `isValidVehicleNumber` / `parseVehicleNumber` | राज्य की प्लेटें और Bharat (BH) सीरीज़ |
| `getStateFromVehicleNumber` | प्लेट के पहले दो अक्षरों से राज्य |

### फ़ोन

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `isValidIndianMobile` | 10-अंक के मोबाइल नंबर, +91 के साथ या बिना |
| `formatIndianMobile` | `"+91 98765 43210"` |

### संख्याएँ और पैसा

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `formatINR` | `"₹12,34,567.00"`, दशमलव और चिह्न के विकल्पों के साथ |
| `formatIndianNumber` | मुद्रा चिह्न के बिना `"12,34,56,789"` |
| `parseIndianNumber` | `"₹12,34,567"`, `"Rs. 500/-"`, `"1.5 crore"`, `"45k"` पढ़ता है |
| `toLakhCrore` | `"1.5 crore"`, `"2.5 lakh"` |
| `fromDevanagariDigits` | `"२०२६"` → `"2026"` |
| `toDevanagariDigits` | `"2026"` → `"२०२६"` |
| `numberToWordsIndian` | `123456` → `"one lakh twenty-three thousand four hundred fifty-six"` |

### तिथियाँ

| फ़ंक्शन | यह क्या करता है |
|---|---|
| `toIST` | `+05:30` ऑफ़सेट के साथ ISO स्ट्रिंग |
| `formatIndianDate` | `"26/01/2027"` |
| `getFinancialYear` | `"FY 2026-27"` |
| `getFinancialYearRange` | लेबल के साथ `startDate` और `endDate` |
| `getAssessmentYear` | `"AY 2027-28"`, जैसा ITR फ़ॉर्म माँगते हैं |
| `getFYQuarter` | `"Q1"` से `"Q4"`, अप्रैल से मार्च |


## कुछ उदाहरण

पता करें कि PAN किसका है:

```ts
parsePAN("AAACR5055K");
// { pan: "AAACR5055K", holderType: "company", nameInitial: "R" }
```

जिस कीमत में कर पहले से शामिल है, उसमें से GST निकालें:

```ts
splitGST({ amount: 1180, rate: 18, inclusive: true, supplier: "KA", placeOfSupply: "KA" });
// { supplyType: "intra-state", taxableValue: 1000, cgst: 90, sgst: 90, utgst: 0, igst: 0, totalTax: 180, total: 1180 }
```

वह PIN पकड़ें जो उपयोगकर्ता के चुने राज्य से मेल नहीं खाता:

```ts
getPincodeRegion("560034"); // { pincode: "560034", zone: "South", states: ["Karnataka"] }
```

राशियों को वैसे स्वीकार करें जैसे लोग टाइप करते हैं:

```ts
parseIndianNumber("Rs 2.25 lakhs"); // 225000
```

## 0.1 से अपग्रेड

0.2 में कुछ चीज़ें कड़ी की गई हैं। पूरी सूची के लिए [CHANGELOG.md](CHANGELOG.md) देखें, लेकिन संक्षेप में: `isValidPAN` अब अज्ञात होल्डर-टाइप अक्षरों को खारिज करता है, `isValidVehicleNumber` और `isValidGSTIN` अज्ञात राज्य कोड खारिज करते हैं, `toLakhCrore` अब `""` लौटाने के बजाय थ्रो करता है, और डेट हेल्पर भारतीय कैलेंडर दिन का इस्तेमाल करते हैं।

## गोपनीयता

सब कुछ स्थानीय रूप से चलता है और कुछ भी कहीं नहीं भेजा जाता। कृपया टेस्ट या इश्यू में असली PAN, Aadhaar या फ़ोन नंबर न डालें; यहाँ दिए गए उदाहरण काल्पनिक हैं।

## योगदान

[good first issue](https://github.com/Yogeshwaran73/bharat-utils/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) लेबल वाले इश्यू शुरुआत के लिए अच्छी जगह हैं। अगर कोई फ़ॉर्मैट है जिसे आप बार-बार लिखते हैं और वह यहाँ नहीं है, तो कुछ उदाहरणों और नियम कहाँ से आते हैं, इसके साथ एक इश्यू खोलें। [CONTRIBUTING.md](CONTRIBUTING.md) लेआउट और PR भेजने का तरीका बताता है।

## योगदानकर्ता

जिन सबने pull request भेजा है, उन सबका धन्यवाद। यह सूची repo के इतिहास से अपने आप अपडेट होती है, इसलिए आपका पहला PR मर्ज होते ही आपका चेहरा यहाँ दिखेगा।

<a href="https://github.com/Yogeshwaran73/bharat-utils/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Yogeshwaran73/bharat-utils" />
</a>

## लाइसेंस

MIT
