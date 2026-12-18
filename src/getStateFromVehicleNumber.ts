import { byVehicleCode } from "./data/states";
import { compact } from "./internal/text";

/**
 * Returns the state a vehicle is registered in, from the first two letters.
 * BH-series plates aren't tied to a state, so they return null.
 *
 * @example
 *   getStateFromVehicleNumber("TS09EA1234") // "Telangana"
 *   getStateFromVehicleNumber("22BH1234AB") // null
 * @category Places
 */
export function getStateFromVehicleNumber(vehicleNumber: string): string | null {
  const number = compact(vehicleNumber);
  if (!number || /^\d{2}BH/.test(number)) return null;
  return byVehicleCode.get(number.slice(0, 2))?.name ?? null;
}
