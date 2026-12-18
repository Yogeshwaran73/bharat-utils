import { describe, expect, it } from "vitest";
import { formatINR, formatIndianNumber, parseIndianNumber } from "../src";

describe("formatIndianNumber", () => {
  it.each([
    [0, undefined, "0"],
    [999, undefined, "999"],
    [123456789, undefined, "12,34,56,789"],
    [1234.5, undefined, "1,234.5"],
    [1234.5, 2, "1,234.50"],
    [-1000000, undefined, "-10,00,000"],
  ])("formats %d", (value, decimals, expected) => {
    expect(formatIndianNumber(value, decimals)).toBe(expected);
  });
});

describe("formatINR options", () => {
  it("can drop decimals or the symbol", () => {
    expect(formatINR(1234567, { decimals: 0 })).toBe("₹12,34,567");
    expect(formatINR(-1000, { symbol: false })).toBe("-1,000.00");
  });

  it("throws on non-numbers", () => {
    expect(() => formatINR(NaN)).toThrow(TypeError);
  });
});

describe("parseIndianNumber", () => {
  it.each([
    ["₹12,34,567.50", 1234567.5],
    ["Rs. 2,500", 2500],
    ["rs 500/-", 500],
    ["INR 1,00,000", 100000],
    ["1.5 crore", 15000000],
    ["1.1 cr", 11000000],
    ["3 lakh", 300000],
    ["2.25 Lakhs", 225000],
    ["4 lac", 400000],
    ["45k", 45000],
    ["-12,000", -12000],
    ["-₹1,000.00", -1000],
    ["-Rs. 2,500", -2500],
    ["-INR 1,00,000", -100000],
    ["-₹1.5 crore", -15000000],
    ["-₹0.00", 0],
  ])("reads %j", (text, expected) => {
    expect(parseIndianNumber(text)).toBe(expected);
  });

  it.each(["", "twelve", "1.2.3", "5 million", "₹", "12,34,567 rupees", "-₹-1000"])(
    "gives up on %j",
    (text) => {
      expect(parseIndianNumber(text)).toBeNull();
    },
  );

  it("round-trips formatINR", () => {
    expect(parseIndianNumber(formatINR(9876543.21))).toBe(9876543.21);
    expect(parseIndianNumber(formatINR(-9876543.21))).toBe(-9876543.21);
    expect(parseIndianNumber(formatINR(-1000))).toBe(-1000);
    expect(parseIndianNumber(formatINR(-0))).toBe(0);
  });
});
