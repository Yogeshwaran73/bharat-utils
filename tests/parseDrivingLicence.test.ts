import { describe, expect, it } from "vitest";
import { isValidDrivingLicence, parseDrivingLicence } from "../src";

describe("parseDrivingLicence", () => {
  it.each(["HR-0619850034761", "HR06 19850034761", "hr0619850034761"])("parses %s", (dl) => {
    expect(parseDrivingLicence(dl)).toEqual({
      licence: "HR0619850034761",
      stateCode: "HR",
      state: "Haryana",
      rtoCode: "06",
      yearOfIssue: 1985,
      serial: "0034761",
    });
  });

  it("rejects years outside 1900 to now", () => {
    expect(isValidDrivingLicence("HR0618990034761")).toBe(false);
    expect(isValidDrivingLicence("HR0630120034761")).toBe(false);
  });

  it("rejects unknown states and wrong lengths", () => {
    expect(isValidDrivingLicence("XX0619850034761")).toBe(false);
    expect(isValidDrivingLicence("GJ-2420180")).toBe(false);
  });
});
