import { describe, expect, it } from "vitest";
import {
  formatIndianDate,
  getAssessmentYear,
  getFinancialYear,
  getFinancialYearRange,
  getFYQuarter,
} from "../src";

describe("getFinancialYearRange", () => {
  it("returns the April-March bounds", () => {
    expect(getFinancialYearRange(new Date("2026-12-05T12:00:00+05:30"))).toEqual({
      label: "FY 2026-27",
      startDate: "2026-04-01",
      endDate: "2027-03-31",
    });
  });

  it("puts January to March in the previous year's range", () => {
    expect(getFinancialYearRange(new Date("2027-02-14T12:00:00+05:30")).startDate).toBe(
      "2026-04-01",
    );
  });
});

describe("getAssessmentYear", () => {
  it("is the year after the financial year", () => {
    expect(getAssessmentYear(new Date("2026-12-05T12:00:00+05:30"))).toBe("AY 2027-28");
    expect(getAssessmentYear(new Date("2027-03-31T12:00:00+05:30"))).toBe("AY 2027-28");
  });
});

describe("time zones", () => {
  // 31 March, 8 pm UTC is already 1 April, 1:30 am in India
  const yearEnd = new Date("2027-03-31T20:00:00Z");

  it("uses the Indian calendar day by default", () => {
    expect(getFinancialYear(yearEnd)).toBe("FY 2027-28");
    expect(getFYQuarter(yearEnd)).toBe("Q1");
    expect(formatIndianDate(yearEnd)).toBe("01/04/2027");
  });

  it("can follow another zone when asked", () => {
    expect(getFinancialYear(yearEnd, { timeZone: "UTC" })).toBe("FY 2026-27");
    expect(getFYQuarter(yearEnd, { timeZone: "UTC" })).toBe("Q4");
    expect(formatIndianDate(yearEnd, { timeZone: "UTC" })).toBe("31/03/2027");
  });

  it("throws on an unknown zone", () => {
    expect(() => getFinancialYear(yearEnd, { timeZone: "Mars/Olympus" })).toThrow(RangeError);
  });
});
