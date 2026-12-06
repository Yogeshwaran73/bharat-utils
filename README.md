# 🇮🇳 bharat-utils

**Tiny, zero-dependency helpers for Indian developers.** Validate PAN, GSTIN, IFSC, UPI and Aadhaar formats, format ₹ in lakh and crore, work with Indian financial years, and more.

[![CI](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@yogeshwarans7/bharat-utils)](https://www.npmjs.com/package/@yogeshwarans7/bharat-utils)
![License: MIT](https://img.shields.io/badge/license-MIT-green)
![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)

Languages: English | [मराठी](README.mr.md)

> 🙌 **First-time contributors welcome!** Functions marked 🚧 are open [good first issues](https://github.com/Yogeshwaran73/bharat-utils/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22). Most take 10–20 minutes. Have an idea for a new helper? [Open an issue](https://github.com/Yogeshwaran73/bharat-utils/issues/new). See [CONTRIBUTING.md](CONTRIBUTING.md).

## Install

```bash
npm install @yogeshwarans7/bharat-utils
```

## Usage

```ts
import { isValidPincode, isValidPAN, formatINR, getFinancialYear } from "@yogeshwarans7/bharat-utils";

isValidPincode("110001");          // true
isValidPAN("ABCDE1234F");          // true
formatINR(1234567);                // "₹12,34,567.00"
getFinancialYear(new Date());      // "FY 2026-27"
```

## Functions

| Function | What it does | Status |
|---|---|---|
| `isValidPincode` | Validate a 6-digit Indian PIN code | ✅ Available |
| `isValidPAN` | Validate PAN card format | ✅ Available |
| `isValidGSTIN` | Validate GST number including checksum | ✅ Available |
| `isValidIFSC` | Validate bank IFSC code | ✅ Available |
| `isValidIndianMobile` | Validate Indian mobile numbers | 🚧 [#4](https://github.com/Yogeshwaran73/bharat-utils/issues/4) |
| `isValidAadhaar` | Validate Aadhaar format with Verhoeff checksum | ✅ Available |
| `isValidUPI` | Validate UPI ID format | ✅ Available |
| `isValidVehicleNumber` | Validate vehicle registration numbers | ✅ Available |
| `isValidVoterID` | Validate Voter ID (EPIC) format | ✅ Available |
| `isValidTAN` | Validate TAN format | 🚧 [#9](https://github.com/Yogeshwaran73/bharat-utils/issues/9) |
| `isValidCIN` | Validate company CIN format | ✅ Available |
| `isValidHSN` | Validate HSN/SAC code format | 🚧 [#11](https://github.com/Yogeshwaran73/bharat-utils/issues/11) |
| `formatINR` | Format numbers as Indian Rupees | ✅ Available |
| `toLakhCrore` | Convert numbers to lakh/crore words | ✅ Available |
| `numberToWordsIndian` | Number to words (Indian system) | 🚧 [#14](https://github.com/Yogeshwaran73/bharat-utils/issues/14) |
| `toDevanagariDigits` | Convert 0-9 to Devanagari digits | 🚧 [#15](https://github.com/Yogeshwaran73/bharat-utils/issues/15) |
| `fromDevanagariDigits` | Convert Devanagari digits to 0-9 | ✅ Available |
| `formatIndianMobile` | Pretty-print Indian mobile numbers | ✅ Available |
| `maskAadhaar` | Mask Aadhaar numbers for display | ✅ Available |
| `maskPAN` | Mask PAN numbers for display | ✅ Available |
| `formatIndianDate` | Format dates as DD/MM/YYYY | ✅ Available |
| `STATES` | List of Indian states and union territories | ✅ Available |
| `getStateFromGSTIN` | Get state name from a GSTIN | ✅ Available |
| `getStateFromVehicleNumber` | Get state from a vehicle number | ✅ Available |
| `getBankFromIFSC` | Get bank name from IFSC prefix | ✅ Available |
| `toIST` | Convert a Date to an IST ISO string | ✅ Available |
| `getFinancialYear` | Get the Indian financial year label | ✅ Available |
| `getFYQuarter` | Get the Indian financial-year quarter | ✅ Available |

Functions marked 🚧 are exported but not implemented yet. Calling them throws a "not implemented" error until their issue is done.

## Privacy

Every check here is a **format check that runs locally**. Nothing is sent anywhere, and nothing checks whether a PAN, Aadhaar or GSTIN actually exists. Never put real personal ID numbers in tests or issues.

## Contributing

We'd love your help. Read [CONTRIBUTING.md](CONTRIBUTING.md), pick an open issue, and send a PR.

## Contributors

Thanks to everyone who has contributed! ✨

<a href="https://github.com/Yogeshwaran73/bharat-utils/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Yogeshwaran73/bharat-utils" />
</a>

## License

MIT
