import { describe, it, expect } from "vitest";
import { isValidGSTIN } from "../src/isValidGSTIN";

describe("isValidGSTIN", () => {
  it("should return true for a valid GSTIN", () => {
    expect(isValidGSTIN("27AAPFU0939F1ZV")).toBe(true);
  });

  it("should return false for an incorrect checksum", () => {
    expect(isValidGSTIN("27AAPFU0939F1ZA")).toBe(false);
  });

  it("should return false for a GSTIN that is too short", () => {
    expect(isValidGSTIN("27AAPFU0939F1")).toBe(false);
  });

  it("should return false for an empty string", () => {
    expect(isValidGSTIN("")).toBe(false);
  });
});
