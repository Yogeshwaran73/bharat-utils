# 🇮🇳 bharat-utils

**भारतीय डेव्हलपर्ससाठी छोटे, शून्य-अवलंबित्व (zero-dependency) हेल्पर्स.** PAN, GSTIN, IFSC, UPI आणि Aadhaar चे स्वरूप तपासा, ₹ लाख आणि कोटीमध्ये स्वरूपित करा, भारतीय आर्थिक वर्षांसोबत काम करा, आणि बरेच काही.

[![CI](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@yogeshwarans7/bharat-utils)](https://www.npmjs.com/package/@yogeshwarans7/bharat-utils)
![License: MIT](https://img.shields.io/badge/license-MIT-green)
![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)

भाषा: [English](README.md) | मराठी

> 🙌 **प्रथमच योगदान देणाऱ्यांचे स्वागत आहे!** खालील प्रत्येक फंक्शन हा एक छोटा, स्वतंत्र [good first issue](https://github.com/Yogeshwaran73/bharat-utils/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) आहे. बहुतेकांना 10–20 मिनिटे लागतात. [CONTRIBUTING.md](CONTRIBUTING.md) पहा.

## स्थापना (Install)

```bash
npm install @yogeshwarans7/bharat-utils
```

## वापर (Usage)

```ts
import { isValidPincode, isValidPAN, formatINR, getFinancialYear } from "@yogeshwarans7/bharat-utils";

isValidPincode("110001");          // true
isValidPAN("ABCDE1234F");          // true
formatINR(1234567);                // "₹12,34,567.00"
getFinancialYear(new Date());      // "FY 2026-27"
```

## फंक्शन्स (Functions)

| फंक्शन | ते काय करते | स्थिती |
|---|---|---|
| `isValidPincode` | 6-अंकी भारतीय PIN कोड तपासा | ✅ झाले |
| `isValidPAN` | PAN कार्डचे स्वरूप तपासा | ✅ झाले |
| `isValidGSTIN` | चेकसमसह GST नंबर तपासा | ✅ झाले |
| `isValidIFSC` | बँकेचा IFSC कोड तपासा | ✅ झाले |
| `isValidIndianMobile` | भारतीय मोबाईल नंबर तपासा | 🚧 [#4](https://github.com/Yogeshwaran73/bharat-utils/issues/4) |
| `isValidAadhaar` | Verhoeff चेकसमसह Aadhaar स्वरूप तपासा | ✅ झाले |
| `isValidUPI` | UPI ID चे स्वरूप तपासा | ✅ झाले |
| `isValidVehicleNumber` | वाहन नोंदणी क्रमांक तपासा | ✅ झाले |
| `isValidVoterID` | मतदार ओळखपत्र (EPIC) स्वरूप तपासा | ✅ झाले |
| `isValidTAN` | TAN स्वरूप तपासा | 🚧 [#9](https://github.com/Yogeshwaran73/bharat-utils/issues/9) |
| `isValidCIN` | कंपनीचा CIN स्वरूप तपासा | ✅ झाले |
| `isValidHSN` | HSN/SAC कोड स्वरूप तपासा | 🚧 [#11](https://github.com/Yogeshwaran73/bharat-utils/issues/11) |
| `formatINR` | संख्या भारतीय रुपयांमध्ये स्वरूपित करा | ✅ झाले |
| `toLakhCrore` | संख्या लाख/कोटी शब्दांमध्ये रूपांतरित करा | ✅ झाले |
| `numberToWordsIndian` | संख्या शब्दांमध्ये (भारतीय पद्धत) | 🚧 [#14](https://github.com/Yogeshwaran73/bharat-utils/issues/14) |
| `toDevanagariDigits` | 0-9 देवनागरी अंकांमध्ये रूपांतरित करा | 🚧 [#15](https://github.com/Yogeshwaran73/bharat-utils/issues/15) |
| `fromDevanagariDigits` | देवनागरी अंक 0-9 मध्ये रूपांतरित करा | ✅ झाले |
| `formatIndianMobile` | भारतीय मोबाईल नंबर छान स्वरूपात दाखवा | ✅ झाले |
| `maskAadhaar` | दाखवण्यासाठी Aadhaar नंबर झाका | ✅ झाले |
| `maskPAN` | दाखवण्यासाठी PAN नंबर झाका | ✅ झाले |
| `formatIndianDate` | तारखा DD/MM/YYYY स्वरूपात दाखवा | ✅ झाले |
| `STATES` | भारतीय राज्ये आणि केंद्रशासित प्रदेशांची यादी | ✅ झाले |
| `getStateFromGSTIN` | GSTIN वरून राज्याचे नाव मिळवा | ✅ झाले |
| `getStateFromVehicleNumber` | वाहन क्रमांकावरून राज्य मिळवा | ✅ झाले |
| `getBankFromIFSC` | IFSC उपसर्गावरून बँकेचे नाव मिळवा | ✅ झाले |
| `toIST` | Date ला IST ISO स्ट्रिंगमध्ये रूपांतरित करा | ✅ झाले |
| `getFinancialYear` | भारतीय आर्थिक वर्षाचे लेबल मिळवा | ✅ झाले |
| `getFYQuarter` | भारतीय आर्थिक वर्षाचा तिमाही मिळवा | ✅ झाले |

🚧 अशी खूण केलेली फंक्शन्स निर्यात (export) केलेली आहेत, परंतु अद्याप अंमलात आणलेली नाहीत. त्यांचा इश्यू पूर्ण होईपर्यंत त्यांना कॉल केल्यास "not implemented" असा एरर येतो.

## गोपनीयता (Privacy)

येथील प्रत्येक तपासणी ही **स्थानिक पातळीवर चालणारी स्वरूप तपासणी** आहे. काहीही कुठेही पाठवले जात नाही, आणि PAN, Aadhaar किंवा GSTIN खरोखर अस्तित्वात आहे का हे काहीही तपासत नाही. चाचण्या किंवा इश्यूंमध्ये खरे वैयक्तिक ओळख क्रमांक कधीही टाकू नका.

## योगदान (Contributing)

आम्हाला तुमची मदत आवडेल. [CONTRIBUTING.md](CONTRIBUTING.md) वाचा, एक खुला इश्यू निवडा, आणि PR पाठवा.

## योगदानकर्ते (Contributors)

योगदान दिलेल्या सर्वांचे आभार! ✨

<a href="https://github.com/Yogeshwaran73/bharat-utils/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Yogeshwaran73/bharat-utils" />
</a>

## परवाना (License)

MIT
