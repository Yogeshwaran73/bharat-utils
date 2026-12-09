import { describe, expect, it } from "vitest";
import { formatIndianDate } from "../src";
import { istNoon } from "./helpers/ist";

describe("formatIndianDate", () => {
  it("formats as DD/MM/YYYY with leading zeros", () => {
    expect(formatIndianDate(istNoon(2026, 12, 5))).toBe("05/12/2026");
    expect(formatIndianDate(istNoon(2027, 1, 26))).toBe("26/01/2027");
  });

  it("throws on an invalid date", () => {
    expect(() => formatIndianDate(new Date("not a date"))).toThrow();
  });
});
