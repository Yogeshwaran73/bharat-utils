import { describe, expect, it } from "vitest";
import { maskAadhaar } from "../src";

describe("maskAadhaar", () => {
  it("masks all but the last 4 digits", () => {
    expect(maskAadhaar("234567890124")).toBe("XXXX XXXX 0124");
  });

  it("ignores spaces in the input", () => {
    expect(maskAadhaar("2345 6789 0124")).toBe("XXXX XXXX 0124");
  });

  it("throws on invalid input", () => {
    expect(() => maskAadhaar("12345")).toThrow();
    expect(() => maskAadhaar("23456789012A")).toThrow();
    expect(() => maskAadhaar("")).toThrow();
  });
});
