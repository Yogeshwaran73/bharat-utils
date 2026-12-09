import { describe, expect, it } from "vitest";
import { isValidGSTIN, parseGSTIN } from "../src";

describe("parseGSTIN", () => {
  it("splits a valid GSTIN into its parts", () => {
    expect(parseGSTIN("27AAPFU0939F1ZV")).toEqual({
      gstin: "27AAPFU0939F1ZV",
      stateCode: "27",
      state: "Maharashtra",
      pan: "AAPFU0939F",
      entityNumber: "1",
    });
  });

  it("normalises spacing and case", () => {
    expect(parseGSTIN(" 29aaacr5055k1z3 ")?.state).toBe("Karnataka");
  });

  it("knows the special non-state codes", () => {
    expect(parseGSTIN("97AAACR5055K1Z0")?.state).toBe("Other Territory");
  });

  it("rejects a checksum that doesn't match", () => {
    expect(parseGSTIN("27AAPFU0939F1ZA")).toBeNull();
  });

  it("rejects an unassigned state code even with a valid checksum", () => {
    // 00 isn't a GST state code; the checksum alone shouldn't let it through
    expect(parseGSTIN("00AAACR5055K1ZN")).toBeNull();
  });

  it("rejects bad shapes", () => {
    expect(parseGSTIN("27AAPFU0939F1")).toBeNull();
    expect(parseGSTIN("27AAPFU0939F0ZV")).toBeNull(); // entity number can't be 0
    expect(parseGSTIN("27AAPFU0939F1XV")).toBeNull(); // 14th char is always Z
    expect(parseGSTIN(null as unknown as string)).toBeNull();
  });

  it("agrees with isValidGSTIN", () => {
    expect(isValidGSTIN("07AAACR5055K1Z9")).toBe(true);
    expect(isValidGSTIN("00AAACR5055K1ZN")).toBe(false);
  });
});
