import { describe, expect, it } from "vitest";
import { isValidAadhaarVID } from "../src";

describe("isValidAadhaarVID", () => {
  it("accepts a made-up VID with a valid checksum", () => {
    expect(isValidAadhaarVID("2345678901234565")).toBe(true);
    expect(isValidAadhaarVID("9876543210987659")).toBe(true);
  });

  it("ignores spaces and hyphens", () => {
    expect(isValidAadhaarVID("2345 6789 0123 4565")).toBe(true);
    expect(isValidAadhaarVID("2345-6789-0123-4565")).toBe(true);
  });

  it("rejects a wrong check digit", () => {
    expect(isValidAadhaarVID("2345678901234560")).toBe(false);
  });

  it("rejects numbers starting with 0 or 1, even with a valid checksum", () => {
    // 1234567890123455 passes Verhoeff but no VID begins with 1
    expect(isValidAadhaarVID("1234567890123455")).toBe(false);
    expect(isValidAadhaarVID("0234567890123456")).toBe(false);
  });

  it("rejects the wrong length and non-digits", () => {
    expect(isValidAadhaarVID("234567890123456")).toBe(false); // 15 digits
    expect(isValidAadhaarVID("23456789012345657")).toBe(false); // 17 digits
    expect(isValidAadhaarVID("23456789012345AB")).toBe(false);
    expect(isValidAadhaarVID("")).toBe(false);
    expect(isValidAadhaarVID(undefined as unknown as string)).toBe(false);
  });
});
