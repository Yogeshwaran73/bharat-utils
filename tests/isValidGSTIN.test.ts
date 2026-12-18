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

  it("accepts the special registrations that don't embed a PAN", () => {
    expect(isValidGSTIN("0717AUS12345UNN")).toBe(true); // UN body / embassy
    expect(isValidGSTIN("9917USA12345OS8")).toBe(true); // OIDAR
    expect(isValidGSTIN("22AAAAA1234B1D5")).toBe(true); // TDS deductor
  });

  it("still rejects a special shape with a wrong check digit", () => {
    expect(isValidGSTIN("0717AUS12345UN0")).toBe(false);
  });
});
