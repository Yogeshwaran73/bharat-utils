import { describe, expect, it } from "vitest";
import { formatINR } from "../src";

describe("formatINR", () => {
  it("uses Indian comma grouping", () => {
    expect(formatINR(1234567)).toBe("₹12,34,567.00");
  });

  it("keeps 2 decimal places", () => {
    expect(formatINR(1234567.5)).toBe("₹12,34,567.50");
  });

  it("formats zero", () => {
    expect(formatINR(0)).toBe("₹0.00");
  });

  it("formats negative amounts", () => {
    expect(formatINR(-1000)).toBe("-₹1,000.00");
  });
});
