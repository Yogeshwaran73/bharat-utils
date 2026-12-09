import { describe, expect, it } from "vitest";
import { isValidAadhaar } from "../src";

describe("isValidAadhaar", () => {
  it("accepts a number with a valid checksum", () => {
    expect(isValidAadhaar("234567890124")).toBe(true);
    expect(isValidAadhaar("2345 6789 0124")).toBe(true);
  });

  it("rejects a bad checksum", () => {
    expect(isValidAadhaar("234567890125")).toBe(false);
  });

  it("rejects numbers starting with 0 or 1, or the wrong length", () => {
    expect(isValidAadhaar("123456789012")).toBe(false);
    expect(isValidAadhaar("23456789012")).toBe(false);
    expect(isValidAadhaar("")).toBe(false);
  });
});
