# bharat-utils

Small, zero-dependency helpers for the Indian formats every app ends up handling: PAN, GSTIN, IFSC, UPI, vehicle and licence numbers, PIN codes, rupees in lakh and crore, and the April-to-March financial year.

If you've ever copied a PAN regex off Stack Overflow, hand-rolled lakh/crore commas, or found out in April that your server thought it was still March, this is for you.

[![CI](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@yogeshwarans7/bharat-utils)](https://www.npmjs.com/package/@yogeshwarans7/bharat-utils)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

Languages: English · [मराठी](README.mr.md) · [বাংলা](README.bn.md)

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

Works in Node 18+ and modern browsers. ESM and CommonJS builds, TypeScript types included.

Browse the [API reference](https://yogeshwaran73.github.io/bharat-utils/) for generated function documentation and
examples.

## How it behaves

- **Forgiving input.** Validators ignore spaces, hyphens and case, so `"mh-12 ab 1234"` and `" abcpk1234f "` are fine.
- **`isValidX` returns a boolean, `parseX` returns an object or `null`.** Use `parseX` when you want the parts (state, holder type, bank) as well as the yes/no.
- **Formatters throw** a `TypeError` or `RangeError` on input they can't format, instead of returning an empty string you might print by accident.
- **Dates are read in India.** A server in UTC still treats `2027-03-31T20:00Z` as 1 April, because it is in India. Pass `{ timeZone: "..." }` to any date helper to change that.
- **Format checks only.** Nothing here calls a government API. A well-formed PAN or Aadhaar number isn't proof it was issued to anyone.

## What's in it

### Identity and tax

| Function | What it does |
|---|---|
| `isValidPAN` / `parsePAN` | PAN format, including the holder-type letter. `parsePAN` tells you if it's an individual, company, trust, HUF and so on. |
| `maskPAN` | `"ABCPK1234F"` → `"XXXXXX234F"` |
| `isValidAadhaar` | 12 digits with a correct Verhoeff check digit |
| `maskAadhaar` | `"XXXX XXXX 0124"` |
| `isValidVoterID` | EPIC number format |
| `isValidDrivingLicence` / `parseDrivingLicence` | Sarathi format: state, RTO, year of issue, serial |
| `isValidTAN` | TAN format |

### Business

| Function | What it does |
|---|---|
| `isValidGSTIN` / `parseGSTIN` | Format, state code and checksum, for every registration shape (regular, TDS, TCS, UIN, non-resident, OIDAR). Gives you the state, registration type and embedded PAN. |
| `getStateFromGSTIN` | State from the first two digits |
| `splitGST` | CGST + SGST/UTGST or IGST for a supply, exclusive or inclusive of tax |
| `isValidCIN` / `parseCIN` | Listing status, industry code, state, year and company class |
| `isValidHSN` | HSN/SAC code: 4, 6 or 8 digits |

### Banking and payments

| Function | What it does |
|---|---|
| `isValidIFSC` / `parseIFSC` | Bank and branch code, bank name for the major banks |
| `getBankFromIFSC` | Bank name from the first four letters |
| `isValidMICR` / `parseMICR` | City, bank and branch parts of a cheque MICR code |
| `isValidUPI` | UPI ID (VPA) format |
| `createUPILink` / `parseUPILink` | Build or read `upi://pay` links, e.g. for QR codes |

### Places

| Function | What it does |
|---|---|
| `STATES` | All 28 states and 8 UTs with capital, GST codes and plate codes |
| `isValidPincode` | 6-digit PIN format |
| `getPincodeRegion` | Postal zone and likely state(s) from a PIN's prefix |
| `isValidVehicleNumber` / `parseVehicleNumber` | State plates and Bharat (BH) series |
| `getStateFromVehicleNumber` | State from a plate's first two letters |

### Phone

| Function | What it does |
|---|---|
| `isValidIndianMobile` | 10-digit mobile numbers, with or without +91 |
| `formatIndianMobile` | `"+91 98765 43210"` |

### Numbers and money

| Function | What it does |
|---|---|
| `formatINR` | `"₹12,34,567.00"`, with options for decimals and the symbol |
| `formatIndianNumber` | `"12,34,56,789"` without a currency symbol |
| `parseIndianNumber` | Reads `"₹12,34,567"`, `"Rs. 500/-"`, `"1.5 crore"`, `"45k"` |
| `toLakhCrore` | `"1.5 crore"`, `"2.5 lakh"` |
| `fromDevanagariDigits` | `"२०२६"` → `"2026"` |
| `toDevanagariDigits` | `"2026"` → `"२०२६"` |
| `numberToWordsIndian` | `123456` → `"one lakh twenty-three thousand four hundred fifty-six"` |
| `amountInWords` | `21.5` → `"Rupees Twenty-One and Fifty Paise Only"`; pass `{ case: "lower" }` for lowercase. |

### Dates

| Function | What it does |
|---|---|
| `toIST` | ISO string with the `+05:30` offset |
| `formatIndianDate` | `"26/01/2027"` |
| `getFinancialYear` | `"FY 2026-27"` |
| `getFinancialYearRange` | Label plus `startDate` and `endDate` |
| `getAssessmentYear` | `"AY 2027-28"`, as ITR forms want it |
| `getFYQuarter` | `"Q1"` to `"Q4"`, April to March |


## A few examples

Read who a PAN belongs to:

```ts
parsePAN("AAACR5055K");
// { pan: "AAACR5055K", holderType: "company", nameInitial: "R" }
```

Back GST out of a price that already includes it:

```ts
splitGST({ amount: 1180, rate: 18, inclusive: true, supplier: "KA", placeOfSupply: "KA" });
// { supplyType: "intra-state", taxableValue: 1000, cgst: 90, sgst: 90, utgst: 0, igst: 0, totalTax: 180, total: 1180 }
```

Catch a PIN that doesn't match the state the user picked:

```ts
getPincodeRegion("560034"); // { pincode: "560034", zone: "South", states: ["Karnataka"] }
```

Accept amounts the way people type them:

```ts
parseIndianNumber("Rs 2.25 lakhs"); // 225000
```

## Upgrading from 0.1

0.2 tightens a few things. See [CHANGELOG.md](CHANGELOG.md) for the full list, but in short: `isValidPAN` now rejects unknown holder-type letters, `isValidVehicleNumber` and `isValidGSTIN` reject unknown state codes, `toLakhCrore` throws instead of returning `""`, and date helpers use the Indian calendar day.

## Privacy

Everything runs locally and nothing is sent anywhere. Please don't put real PAN, Aadhaar or phone numbers in tests or issues; the examples here are made up.

## Contributing

Issues labelled [good first issue](https://github.com/Yogeshwaran73/bharat-utils/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) are a good place to start. If there's a format you keep rewriting that isn't here, open an issue with a few examples and where the rules come from. [CONTRIBUTING.md](CONTRIBUTING.md) explains the layout and how to send a PR.

## Contributors

Thanks to everyone who's sent a pull request. This list updates itself from the repo's history, so your face shows up here once your first PR is merged.

<a href="https://github.com/Yogeshwaran73/bharat-utils/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Yogeshwaran73/bharat-utils" />
</a>

## License

MIT
