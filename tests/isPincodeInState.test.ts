import { describe, expect, it } from "vitest";
import { isPincodeInState } from "../src";

describe("isPincodeInState", () => {
  it("accepts a state code", () => {
    expect(isPincodeInState("560034", "KA")).toBe(true);
  });

  it("accepts a full state name", () => {
    expect(isPincodeInState("560034", "Karnataka")).toBe(true);
  });

  it("rejects a different state", () => {
    expect(isPincodeInState("560034", "Kerala")).toBe(false);
  });

  it("handles shared PIN prefixes", () => {
    expect(isPincodeInState("800001", "Jharkhand")).toBe(true);
    expect(isPincodeInState("682001", "Lakshadweep")).toBe(true);
  });

  it("handles case and surrounding spaces", () => {
    expect(isPincodeInState("600001", "  tamil nadu  ")).toBe(true);
  });

  it("rejects malformed PINs", () => {
    expect(isPincodeInState("012345", "Delhi")).toBe(false);
  });

  it("rejects Army Postal Service PINs", () => {
    expect(isPincodeInState("900001", "Karnataka")).toBe(false);
  });

  it("rejects unknown states", () => {
    expect(isPincodeInState("560034", "Atlantis")).toBe(false);
  });
});
