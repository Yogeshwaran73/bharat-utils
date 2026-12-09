# Changelog

## 0.3.0

### New

- The last five placeholder functions now work: `isValidIndianMobile`, `isValidHSN`, `isValidTAN`, `numberToWordsIndian` and `toDevanagariDigits`. Thanks to everyone who picked those up.
- `parsePAN`: holder type (individual, company, trust, HUF…) and name initial.
- `parseGSTIN`: state, embedded PAN and entity number, checksum verified.
- `splitGST`: CGST + SGST/UTGST or IGST from supplier and place of supply, for tax-exclusive or inclusive amounts. Rounds to the paisa without the halves drifting.
- `parseIFSC`, `parseMICR`, `isValidMICR`.
- `createUPILink` and `parseUPILink` for `upi://pay` links and QR payloads.
- `parseCIN`: listing status, industry code, state, year and company class.
- `parseDrivingLicence`, `isValidDrivingLicence` (Sarathi format).
- `parseVehicleNumber`, including Bharat (BH) series.
- `getPincodeRegion`: postal zone and likely states from a PIN prefix.
- `formatIndianNumber` and `parseIndianNumber` ("1.5 crore", "Rs. 500/-", "45k").
- `getFinancialYearRange` and `getAssessmentYear`.
- `formatINR` takes `{ decimals, symbol }`.
- Every date helper takes `{ timeZone }`.
- `STATES` entries now include `gstCodes` and `vehicleCodes`.

### Changed (may break existing code)

- Date helpers (`getFinancialYear`, `getFYQuarter`, `formatIndianDate`) decide the calendar day in India instead of the machine's local zone. On a UTC server, `2027-03-31T20:00Z` used to be FY 2026-27; it's now FY 2027-28, which is what it is in India. Pass `{ timeZone: "UTC" }` for the old behaviour.
- `isValidPAN` rejects PANs whose 4th letter isn't a holder type the Income Tax Department uses. `ABCDE1234F`, a common placeholder, is no longer valid.
- `isValidGSTIN` rejects GSTINs with an unassigned state code even if the checksum matches, and now accepts lowercase and spaced input like the other validators.
- `isValidVehicleNumber` rejects plates whose first two letters aren't a state or UT code.
- `isValidCIN` rejects years of incorporation before 1850 or in the future.
- `toLakhCrore` throws a `TypeError` for non-numbers instead of returning `""`.
- `isValidHSN` and `isValidTAN` ignore spaces and hyphens, like the other validators, and never throw for non-string input. So does `isValidIndianMobile`, which used to throw.
- `maskPAN` and `maskAadhaar` throw `TypeError`/`RangeError` instead of a plain `Error`.

### Internal

- One state table (`src/data/states.ts`) now backs every state lookup, so GST codes, plate codes and names can't disagree.
- Shared input normalisation, mobile-number cleanup and Verhoeff code moved to `src/internal/`.
- CI runs on Node 20, 22 and 24, and runs the tests a second time in UTC+14 to catch time zone assumptions.
- Removed the one-off `setup.sh` and `issues/` scaffolding from the repo.

## 0.1.1

First public release on npm.
