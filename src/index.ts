/**
 * Public helpers for Indian identity, business, money, and date formats.
 * @showCategories
 * @module
 */

// Identity and tax
/** @category Identity and tax */
export { isValidPAN } from "./isValidPAN";
/** @category Identity and tax */
export { parsePAN, type ParsedPAN, type PANHolderType } from "./parsePAN";
/** @category Identity and tax */
export { maskPAN } from "./maskPAN";
/** @category Identity and tax */
export { isValidAadhaar } from "./isValidAadhaar";
/** @category Identity and tax */
export { isValidAadhaarVID } from "./isValidAadhaarVID";
/** @category Identity and tax */
export { maskAadhaar } from "./maskAadhaar";
/** @category Identity and tax */
export { isValidVoterID } from "./isValidVoterID";
/** @category Identity and tax */
export {
  isValidDrivingLicence,
  parseDrivingLicence,
  type ParsedDrivingLicence,
} from "./parseDrivingLicence";
/** @category Identity and tax */
export { isValidTAN } from "./isValidTAN";
/** @category Identity and tax */
export { isValidUAN } from "./isValidUAN";

// Business
/** @category Business */
export { isValidUdyamNumber, parseUdyamNumber, type ParsedUdyamNumber } from "./isValidUdyamNumber";
/** @category Business */
export { isValidGSTIN } from "./isValidGSTIN";
/** @category Business */
export { parseGSTIN, type ParsedGSTIN, type GSTRegistrationType } from "./parseGSTIN";
/** @category Business */
export { getStateFromGSTIN } from "./getStateFromGSTIN";
/** @category Business */
export { splitGST, type GSTInput, type GSTBreakup } from "./splitGST";
/** @category Business */
export { isValidCIN } from "./isValidCIN";
/** @category Business */
export { parseCIN, type ParsedCIN } from "./parseCIN";
/** @category Business */
export { isValidLLPIN } from "./isValidLLPIN";
/** @category Business */
export { isValidHSN } from "./isValidHSN";

// Banking and payments
/** @category Banking and payments */
export { isValidIFSC } from "./isValidIFSC";
/** @category Banking and payments */
export { parseIFSC, type ParsedIFSC } from "./parseIFSC";
/** @category Banking and payments */
export { getBankFromIFSC } from "./getBankFromIFSC";
/** @category Banking and payments */
export { isValidMICR, parseMICR, type ParsedMICR } from "./parseMICR";
/** @category Banking and payments */
export { isValidUPI } from "./isValidUPI";
/** @category Banking and payments */
export { createUPILink, parseUPILink, type UPIPayment, type ParsedUPILink } from "./upiLink";

// Places
/** @category Places */
export { STATES, type State } from "./STATES";
/** @category Places */
export { isValidPincode } from "./isValidPincode";
/** @category Places */
export { getPincodeRegion, type PincodeRegion } from "./getPincodeRegion";
/** @category Places */
export { isValidVehicleNumber } from "./isValidVehicleNumber";
/** @category Places */
export { parseVehicleNumber, type ParsedVehicleNumber } from "./parseVehicleNumber";
/** @category Places */
export { getStateFromVehicleNumber } from "./getStateFromVehicleNumber";

// Phone
/** @category Phone */
export { isValidIndianMobile } from "./isValidIndianMobile";
/** @category Phone */
export { formatIndianMobile } from "./formatIndianMobile";

// Numbers and money
/** @category Numbers and money */
export { formatINR, type FormatINROptions } from "./formatINR";
/** @category Numbers and money */
export { formatIndianNumber, parseIndianNumber } from "./indianNumbers";
/** @category Numbers and money */
export { toLakhCrore } from "./toLakhCrore";
/** @category Numbers and money */
export { numberToWordsIndian } from "./numberToWordsIndian";
/** @category Numbers and money */
export { amountInWords, type AmountInWordsOptions } from "./amountInWords";
/** @category Numbers and money */
export { toDevanagariDigits } from "./toDevanagariDigits";
/** @category Numbers and money */
export { fromDevanagariDigits } from "./fromDevanagariDigits";
/** @category Numbers and money */
export { toIndicDigits, fromIndicDigits, type IndicScript } from "./indicDigits";

// Dates
/** @category Dates */
export type { DateOptions } from "./internal/dates";
/** @category Dates */
export { toIST } from "./toIST";
/** @category Dates */
export { formatIndianDate } from "./formatIndianDate";
/** @category Dates */
export { getFinancialYear } from "./getFinancialYear";
/** @category Dates */
export { getFYQuarter } from "./getFYQuarter";
/** @category Dates */
export {
  getFinancialYearRange,
  getAssessmentYear,
  type FinancialYearRange,
} from "./financialYearRange";
