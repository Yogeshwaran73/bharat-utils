import { STATES } from "./data/states";
import { getPincodeRegion } from "./getPincodeRegion";

/**
 * Checks whether a PIN code belongs to the given Indian state or union territory.
 *
 * Accepts either a state name (`"Karnataka"`) or a two-letter code (`"KA"`),
 * case-insensitively. Returns `false` for malformed PINs, Army Postal Service
 * PINs, and unknown states without throwing.
 */
export function isPincodeInState(pincode: string, state: string): boolean {
  if (typeof pincode !== "string" || typeof state !== "string") return false;
  const target = state.trim().toLowerCase();
  if (!target) return false;

  const matched = STATES.find(
    (s) => s.code.toLowerCase() === target || s.name.toLowerCase() === target,
  );
  if (!matched) return false;

  const region = getPincodeRegion(pincode);
  if (!region) return false;

  return region.states.includes(matched.name);
}
