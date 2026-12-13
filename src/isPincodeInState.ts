import { STATES } from "./data/states";
import { getPincodeRegion } from "./getPincodeRegion";

export function isPincodeInState(pincode: string, state: string): boolean {
  const normalizedState = state.trim().toLowerCase();

  const matchedState = STATES.find(
    (item) =>
      item.code.toLowerCase() === normalizedState || item.name.toLowerCase() === normalizedState,
  );

  if (!matchedState) return false;

  const region = getPincodeRegion(pincode);

  return region?.states.includes(matchedState.name) ?? false;
}
