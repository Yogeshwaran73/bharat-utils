import { parseCIN } from "./parseCIN";

/**
 * Checks the shape of a CIN and that its year of incorporation is plausible.
 *
 * @example
 *   isValidCIN("U72900MH2020PTC123456") // true
 *   isValidCIN("X72900MH2020PTC123456") // false
 * @category Business
 */
export function isValidCIN(value: string): boolean {
  return parseCIN(value) !== null;
}
