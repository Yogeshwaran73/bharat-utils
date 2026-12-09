import { describe, expect, it } from "vitest";
import { getPincodeRegion } from "../src";

describe("getPincodeRegion", () => {
  it.each([
    ["110001", "North", ["Delhi"]],
    ["560034", "South", ["Karnataka"]],
    ["403001", "West", ["Goa"]],
    ["400001", "West", ["Maharashtra"]],
    ["737101", "East", ["Sikkim"]],
    ["795001", "East", ["Manipur"]],
    ["800001", "East", ["Bihar", "Jharkhand"]],
  ])("%s is in the %s zone", (pin, zone, states) => {
    expect(getPincodeRegion(pin)).toEqual({ pincode: pin, zone, states });
  });

  it("returns both candidates for shared three-digit prefixes", () => {
    expect(getPincodeRegion("682001")?.states).toEqual(["Kerala", "Lakshadweep"]);
  });

  it("knows Army Postal Service codes but not their state", () => {
    expect(getPincodeRegion("900001")).toEqual({
      pincode: "900001",
      zone: "Army Postal Service",
      states: [],
    });
  });

  it("returns null for malformed PINs", () => {
    expect(getPincodeRegion("012345")).toBeNull();
    expect(getPincodeRegion("11000")).toBeNull();
  });
});
