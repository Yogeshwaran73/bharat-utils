# bharat-utils

ছোট, শূন্য-নির্ভরতা (zero-dependency) হেল্পার, সেই সব ভারতীয় ফর্ম্যাটের জন্য যা প্রায় প্রতিটি অ্যাপকেই একসময় সামলাতে হয়: PAN, GSTIN, IFSC, UPI, গাড়ি ও লাইসেন্স নম্বর, PIN কোড, লাখ ও কোটি টাকায় টাকা, এবং এপ্রিল থেকে মার্চের আর্থিক বছর।

আপনি যদি কখনও Stack Overflow থেকে PAN regex কপি করে থাকেন, হাতে লাখ/কোটি কমা বসিয়ে থাকেন, বা এপ্রিলে আবিষ্কার করে থাকেন যে আপনার সার্ভার এখনও মার্চ ভাবছে, তাহলে এটি আপনার জন্য।

[![CI](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@yogeshwarans7/bharat-utils)](https://www.npmjs.com/package/@yogeshwarans7/bharat-utils)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

ভাষা: [English](README.md) · [मराठी](README.mr.md) · বাংলা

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

Node 18+ এবং আধুনিক ব্রাউজারগুলিতে কাজ করে। ESM ও CommonJS বিল্ড, সাথে TypeScript টাইপ।

## এটি কীভাবে কাজ করে

- **নমনীয় ইনপুট।** ভ্যালিডেটররা স্পেস, হাইফেন ও ছোট-বড় হাতের অক্ষর উপেক্ষা করে, তাই `"mh-12 ab 1234"` আর `" abcpk1234f "` দুটোই ঠিক আছে।
- **`isValidX` বুলিয়ান দেয়, `parseX` অবজেক্ট বা `null` দেয়।** হ্যাঁ/না-র পাশাপাশি ভাগগুলো (রাজ্য, হোল্ডার টাইপ, ব্যাংক) চাইলে `parseX` ব্যবহার করুন।
- **ফরম্যাটাররা থ্রো করে** এমন ইনপুটে `TypeError` বা `RangeError`, খালি স্ট্রিং ফেরত দেওয়ার বদলে — যা আপনি ভুলে ছাপিয়ে দিতে পারেন।
- **তারিখগুলো ভারতের সময়ে পড়া হয়।** UTC-তে চলা সার্ভারও `2027-03-31T20:00Z`-কে 1 এপ্রিল ধরবে, কারণ ভারতে তখন 1 এপ্রিল। বদলাতে চাইলে যেকোনো ডেট হেল্পারকে `{ timeZone: "..." }` দিন।
- **শুধু ফর্ম্যাট যাচাই।** এখানে কিছুই কোনো সরকারি API ডাকে না। সুগঠিত PAN বা Aadhaar নম্বর প্রমাণ নয় যে কাউকে তা জারি করা হয়েছে।

## এতে কী আছে

### পরিচয় ও কর

| ফাংশন | এটি কী করে |
|---|---|
| `isValidPAN` / `parsePAN` | PAN ফর্ম্যাট, হোল্ডার-টাইপ অক্ষরসহ। `parsePAN` বলে দেয় এটি ব্যক্তি, কোম্পানি, ট্রাস্ট, HUF নাকি অন্য কিছু। |
| `maskPAN` | `"ABCPK1234F"` → `"XXXXXX234F"` |
| `isValidAadhaar` | সঠিক Verhoeff চেক ডিজিটসহ 12 সংখ্যা |
| `maskAadhaar` | `"XXXX XXXX 0124"` |
| `isValidVoterID` | EPIC নম্বরের ফর্ম্যাট |
| `isValidDrivingLicence` / `parseDrivingLicence` | সারথি ফর্ম্যাট: রাজ্য, RTO, জারির বছর, সিরিয়াল |
| `isValidTAN` | TAN ফর্ম্যাট |

### ব্যবসা

| ফাংশন | এটি কী করে |
|---|---|
| `isValidGSTIN` / `parseGSTIN` | ফর্ম্যাট, রাজ্য কোড ও চেকসাম। রাজ্য আর ভেতরের PAN দেয়। |
| `getStateFromGSTIN` | প্রথম দুই অঙ্ক থেকে রাজ্য |
| `splitGST` | কোনো সরবরাহে CGST + SGST/UTGST বা IGST, করসহ বা করছাড়া |
| `isValidCIN` / `parseCIN` | লিস্টিং অবস্থা, শিল্প কোড, রাজ্য, বছর ও কোম্পানির শ্রেণি |
| `isValidHSN` | HSN/SAC কোড: 4, 6 বা 8 সংখ্যা |

### ব্যাংকিং ও পেমেন্ট

| ফাংশন | এটি কী করে |
|---|---|
| `isValidIFSC` / `parseIFSC` | ব্যাংক ও শাখা কোড, প্রধান ব্যাংকগুলির জন্য ব্যাংকের নাম |
| `getBankFromIFSC` | প্রথম চার অক্ষর থেকে ব্যাংকের নাম |
| `isValidMICR` / `parseMICR` | চেকের MICR কোডের শহর, ব্যাংক ও শাখার অংশ |
| `isValidUPI` | UPI ID (VPA) ফর্ম্যাট |
| `createUPILink` / `parseUPILink` | `upi://pay` লিংক বানান বা পড়ুন, যেমন QR কোডের জন্য |

### স্থান

| ফাংশন | এটি কী করে |
|---|---|
| `STATES` | রাজধানী, GST কোড ও প্লেট কোডসহ 28টি রাজ্য ও 8টি কেন্দ্রশাসিত অঞ্চল |
| `isValidPincode` | 6-সংখ্যার PIN ফর্ম্যাট |
| `getPincodeRegion` | PIN-এর উপসর্গ থেকে ডাক অঞ্চল ও সম্ভাব্য রাজ্য |
| `isValidVehicleNumber` / `parseVehicleNumber` | রাজ্যের প্লেট ও Bharat (BH) সিরিজ |
| `getStateFromVehicleNumber` | প্লেটের প্রথম দুই অক্ষর থেকে রাজ্য |

### ফোন

| ফাংশন | এটি কী করে |
|---|---|
| `isValidIndianMobile` | 10-সংখ্যার মোবাইল নম্বর, +91 সহ বা ছাড়া |
| `formatIndianMobile` | `"+91 98765 43210"` |

### সংখ্যা ও টাকা

| ফাংশন | এটি কী করে |
|---|---|
| `formatINR` | `"₹12,34,567.00"`, দশমিক ও মুদ্রা চিহ্নের বিকল্পসহ |
| `formatIndianNumber` | মুদ্রা চিহ্ন ছাড়া `"12,34,56,789"` |
| `parseIndianNumber` | `"₹12,34,567"`, `"Rs. 500/-"`, `"1.5 crore"`, `"45k"` পড়ে |
| `toLakhCrore` | `"1.5 crore"`, `"2.5 lakh"` |
| `fromDevanagariDigits` | `"२०२६"` → `"2026"` |
| `toDevanagariDigits` | `"2026"` → `"२०२६"` |
| `numberToWordsIndian` | `123456` → `"one lakh twenty-three thousand four hundred fifty-six"` |

### তারিখ

| ফাংশন | এটি কী করে |
|---|---|
| `toIST` | `+05:30` অফসেটসহ ISO স্ট্রিং |
| `formatIndianDate` | `"26/01/2027"` |
| `getFinancialYear` | `"FY 2026-27"` |
| `getFinancialYearRange` | লেবেলসহ `startDate` ও `endDate` |
| `getAssessmentYear` | `"AY 2027-28"`, যেমন ITR ফর্ম চায় |
| `getFYQuarter` | `"Q1"` থেকে `"Q4"`, এপ্রিল থেকে মার্চ |


## কয়েকটি উদাহরণ

PANটি কার, তা পড়ুন:

```ts
parsePAN("AAACR5055K");
// { pan: "AAACR5055K", holderType: "company", nameInitial: "R" }
```

যে দামে কর আগে থেকেই ধরা আছে, তা থেকে GST বের করুন:

```ts
splitGST({ amount: 1180, rate: 18, inclusive: true, supplier: "KA", placeOfSupply: "KA" });
// { supplyType: "intra-state", taxableValue: 1000, cgst: 90, sgst: 90, utgst: 0, igst: 0, totalTax: 180, total: 1180 }
```

ব্যবহারকারীর বেছে নেওয়া রাজ্যের সাথে না মেলা PIN ধরুন:

```ts
getPincodeRegion("560034"); // { pincode: "560034", zone: "South", states: ["Karnataka"] }
```

টাকা যেভাবে লোকে টাইপ করে, সেভাবেই গ্রহণ করুন:

```ts
parseIndianNumber("Rs 2.25 lakhs"); // 225000
```

## 0.1 থেকে আপগ্রেড

0.2 কয়েকটি জিনিস কঠোর করেছে। পুরো তালিকার জন্য [CHANGELOG.md](CHANGELOG.md) দেখুন, তবে সংক্ষেপে: `isValidPAN` এখন অজানা হোল্ডার-টাইপ অক্ষর প্রত্যাখ্যান করে, `isValidVehicleNumber` ও `isValidGSTIN` অজানা রাজ্য কোড প্রত্যাখ্যান করে, `toLakhCrore` এখন `""` ফেরানোর বদলে থ্রো করে, আর ডেট হেল্পাররা ভারতীয় ক্যালেন্ডার দিন ব্যবহার করে।

## গোপনীয়তা

সবকিছু লোকালে চলে এবং কোথাও কিছু পাঠানো হয় না। অনুগ্রহ করে টেস্ট বা ইস্যুতে আসল PAN, Aadhaar বা ফোন নম্বর দেবেন না; এখানে দেওয়া উদাহরণগুলো কাল্পনিক।

## অবদান

[good first issue](https://github.com/Yogeshwaran73/bharat-utils/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) লেবেলযুক্ত ইস্যুগুলি শুরু করার জন্য ভালো জায়গা। আপনি যদি বারবার এমন কোনো ফর্ম্যাট লেখেন যা এখানে নেই, তবে কয়েকটি উদাহরণ আর নিয়মগুলো কোথা থেকে আসে তা দিয়ে একটি ইস্যু খুলুন। [CONTRIBUTING.md](CONTRIBUTING.md) লেআউট এবং কীভাবে PR পাঠাবেন তা বোঝায়।

## অবদানকারী

যাঁরা pull request পাঠিয়েছেন, তাঁদের সবাইকে ধন্যবাদ। এই তালিকা রেপোর ইতিহাস থেকে নিজে থেকে আপডেট হয়, তাই আপনার প্রথম PR মার্জ হলে আপনার ছবি এখানে দেখাবে।

<a href="https://github.com/Yogeshwaran73/bharat-utils/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Yogeshwaran73/bharat-utils" />
</a>

## লাইসেন্স

MIT
