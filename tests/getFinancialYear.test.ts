import { describe, expect, it } from "vitest";
import { getFinancialYear } from "../src";
import { istNoon } from "./helpers/ist";

describe("getFinancialYear", () => {
  it("returns the financial year for dates in April and later", () => {
    expect(getFinancialYear(istNoon(2026, 4, 1))).toBe("FY 2026-27");
    expect(getFinancialYear(istNoon(2026, 12, 5))).toBe("FY 2026-27");
  });

  it("returns the previous financial year for dates before April", () => {
    expect(getFinancialYear(istNoon(2026, 3, 31))).toBe("FY 2025-26");
    expect(getFinancialYear(istNoon(2026, 1, 1))).toBe("FY 2025-26");
  });

  it("pads a two-digit end year", () => {
    expect(getFinancialYear(istNoon(2099, 12, 31))).toBe("FY 2099-00");
  });

  it("rejects invalid date values", () => {
    expect(() => getFinancialYear(new Date("invalid"))).toThrow(RangeError);
    expect(() => getFinancialYear("2026-04-01" as unknown as Date)).toThrow(TypeError);
  });
});
