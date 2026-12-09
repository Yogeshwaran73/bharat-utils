import { describe, expect, it } from "vitest";
import { isValidIndianMobile } from "../src";

describe("isValidIndianMobile", () => {
  it("accepts valid 10-digit mobile numbers", () => {
    expect(isValidIndianMobile("9876543210")).toBe(true);
    expect(isValidIndianMobile("6973612990")).toBe(true);
  });
  it("accepts numbers with country code +91", () => {
    expect(isValidIndianMobile("+91 98765-43210")).toBe(true);
  });
  it("accepts numbers with country code 91", () => {
    expect(isValidIndianMobile("919876547459")).toBe(true);
  });
  it("accepts numbers with 0 prefix", () => {
    expect(isValidIndianMobile("09876543210")).toBe(true);
  });

  it("accepts spaces and hyphens", () => {
    expect(isValidIndianMobile("98765 43210")).toBe(true);
    expect(isValidIndianMobile("98765-43210")).toBe(true);
  });

  it("rejects numbers starting with digits other than 6-9", () => {
    expect(isValidIndianMobile("5876543210")).toBe(false);
    expect(isValidIndianMobile("1234567890")).toBe(false);
  });

  it("rejects numbers with incorrect length", () => {
    expect(isValidIndianMobile("98765")).toBe(false);
    expect(isValidIndianMobile("98765432101")).toBe(false);
  });

  it("rejects non-numeric and empty values", () => {
    expect(isValidIndianMobile("abcdefghij")).toBe(false);
    expect(isValidIndianMobile("")).toBe(false);
  });
});
