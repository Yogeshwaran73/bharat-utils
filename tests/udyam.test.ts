import { describe, expect, it } from "vitest";
import { isValidUdyamNumber, parseUdyamNumber } from "../src";

describe("Udyam registration numbers", () => {
  it.each([
    ["UDYAM-MH-02-0012345", "MH"],
    [" udyam - dl - 02 - 0012345 ", "DL"],
  ])("parses %s and preserves leading zeros", (value, stateCode) => {
    expect(parseUdyamNumber(value)).toEqual({ stateCode, districtCode: "02", serial: "0012345" });
    expect(isValidUdyamNumber(value)).toBe(true);
  });

  it.each([
    "UDYAM-XX-02-0012345",
    "UAM-MH-02-0012345",
    "UDYAMMH020012345",
    "UDYAM-MH--02-0012345",
    "UDYAM-MH-2-0012345",
    "UDYAM-MH-02-001234",
    "UDYAM-MH-02-00123456",
    "UDYAM-MH-02-001234A",
    "",
    null as unknown as string,
  ])("rejects %s", (value) => {
    expect(parseUdyamNumber(value)).toBeNull();
    expect(isValidUdyamNumber(value)).toBe(false);
  });
});
