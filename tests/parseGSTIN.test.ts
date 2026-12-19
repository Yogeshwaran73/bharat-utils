import { describe, expect, it } from "vitest";
import { isValidGSTIN, parseGSTIN } from "../src";
import { gstinCheckChar } from "../src/internal/gstin";

describe("parseGSTIN", () => {
  it("splits a valid GSTIN into its parts", () => {
    expect(parseGSTIN("27AAPFU0939F1ZV")).toEqual({
      gstin: "27AAPFU0939F1ZV",
      stateCode: "27",
      state: "Maharashtra",
      pan: "AAPFU0939F",
      entityNumber: "1",
      registrationType: "regular",
    });
  });

  it("normalises spacing and case", () => {
    expect(parseGSTIN(" 29aaacr5055k1z3 ")?.state).toBe("Karnataka");
  });

  it("knows the special non-state codes", () => {
    expect(parseGSTIN("97AAACR5055K1Z0")?.state).toBe("Other Territory");
  });

  it("rejects a checksum that doesn't match", () => {
    expect(parseGSTIN("27AAPFU0939F1ZA")).toBeNull();
  });

  it("rejects an unassigned state code even with a valid checksum", () => {
    // 00 isn't a GST state code; the checksum alone shouldn't let it through
    expect(parseGSTIN("00AAACR5055K1ZN")).toBeNull();
  });

  it("rejects bad shapes", () => {
    expect(parseGSTIN("27AAPFU0939F1")).toBeNull();
    expect(parseGSTIN("27AAPFU0939F0ZV")).toBeNull(); // entity number can't be 0
    expect(parseGSTIN("27AAPFU0939F1XV")).toBeNull(); // 14th char must be Z, 1-9, A-J, C or D
    expect(parseGSTIN(null as unknown as string)).toBeNull();
  });

  it("agrees with isValidGSTIN", () => {
    expect(isValidGSTIN("07AAACR5055K1Z9")).toBe(true);
    expect(isValidGSTIN("00AAACR5055K1ZN")).toBe(false);
  });
});

describe("parseGSTIN special registrations", () => {
  // Made-up numbers; the check digit is the same mod-36 scheme for every shape.
  it.each([
    ["0717AUS12345UNN", "uin", "Delhi"],
    ["0717USA12345NRO", "non-resident", "Delhi"],
    ["9917USA12345OS8", "oidar", "Centre Jurisdiction"],
  ] as const)("reads %s as a %s registration without a PAN", (gstin, type, state) => {
    const parsed = parseGSTIN(gstin);
    expect(parsed).toMatchObject({ gstin, registrationType: type, state, pan: null });
    expect(parsed?.entityNumber).toBe(gstin[12]);
    expect(isValidGSTIN(gstin)).toBe(true);
  });

  it("reads a TDS deductor, on a PAN or on a TAN", () => {
    expect(parseGSTIN("22AAAAA1234B1D5")).toMatchObject({
      registrationType: "tds",
      pan: "AAAAA1234B",
    });
    expect(parseGSTIN("27MUMA12345B1D5")).toMatchObject({
      registrationType: "tds",
      pan: "MUMA12345B",
    });
  });

  it("reads a TCS collector", () => {
    expect(parseGSTIN("27AAPFU0939F1C6")).toMatchObject({
      registrationType: "tcs",
      pan: "AAPFU0939F",
    });
  });

  it("still checks the checksum and the state code on special shapes", () => {
    expect(parseGSTIN("0717AUS12345UN0")).toBeNull(); // wrong check digit
    expect(parseGSTIN("0017AUS12345UN" + gstinCheckChar("0017AUS12345UN"))).toBeNull(); // state 00
  });

  it("doesn't take a serial-shaped head with a nonsense tail", () => {
    expect(parseGSTIN("0717AUS12345XX" + gstinCheckChar("0717AUS12345XX"))).toBeNull();
  });
});
