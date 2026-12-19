import { compact } from "./internal/text";

/**
 * Checks the 12-digit format of an EPFO Universal Account Number (UAN).
 * Spaces and hyphens are ignored. This checks format only, not issuance.
 * @see https://www.epfindia.gov.in/site_docs/PDFs/Circulars/Y2024-2025/Circular_FIA_04072024.pdf
 */
export function isValidUAN(value: string): boolean {
  const uan = compact(value);
  return uan !== null && /^\d{12}$/.test(uan);
}
