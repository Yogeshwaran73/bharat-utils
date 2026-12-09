import { describe, expect, it } from "vitest";
import { formatIndianMobile } from "../src";

describe("formatIndianMobile", () => {
  it("formats plain 10-digit numbers", () => {
    expect(formatIndianMobile("9876543210")).toBe("+91 98765 43210");
  });

  it("handles +91, 91 and 0 prefixes", () => {
    expect(formatIndianMobile("+91-98765-43210")).toBe("+91 98765 43210");
    expect(formatIndianMobile("919876543210")).toBe("+91 98765 43210");
    expect(formatIndianMobile("09876543210")).toBe("+91 98765 43210");
  });

  it("returns null for invalid numbers", () => {
    expect(formatIndianMobile("12345")).toBeNull();
    expect(formatIndianMobile("5876543210")).toBeNull();
    expect(formatIndianMobile("")).toBeNull();
  });
});
