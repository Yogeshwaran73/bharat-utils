import { parseVehicleNumber } from "./parseVehicleNumber";

/**
 * Accepts state plates (MH12AB1234) and Bharat series (22BH1234AB),
 * ignoring spaces, hyphens and case.
 *
 * @example
 *   isValidVehicleNumber("ka-01-mj-5678") // true
 *   isValidVehicleNumber("XX01AB1234")    // false, no such state code
 * @category Places
 */
export function isValidVehicleNumber(value: string): boolean {
  return parseVehicleNumber(value) !== null;
}
