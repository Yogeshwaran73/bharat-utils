import { describe, expect, it } from "vitest";
import { isPincodeInState } from "../src/isPincodeInState";

describe("isPincodeInState", () => {
  it("matches by state code and state name case-insensitively", () => {
    expect(isPincodeInState("560034", "KA")).toBe(true);
    expect(isPincodeInState("560034", "ka")).toBe(true);
    expect(isPincodeInState("560034", "Karnataka")).toBe(true);
    expect(isPincodeInState("560034", " karnataka ")).toBe(true);
    expect(isPincodeInState("560034", "MH")).toBe(false);
  });

  it("handles shared postal circles", () => {
    expect(isPincodeInState("800001", "BR")).toBe(true);
    expect(isPincodeInState("800001", "Jharkhand")).toBe(true);
  });

  it("returns false for malformed PINs, APS PINs, and unknown states", () => {
    expect(isPincodeInState("012345", "KA")).toBe(false);
    expect(isPincodeInState("12345", "KA")).toBe(false);
    expect(isPincodeInState("900001", "DL")).toBe(false);
    expect(isPincodeInState("560034", "Atlantis")).toBe(false);
    expect(isPincodeInState("560034", "")).toBe(false);
  });
});
