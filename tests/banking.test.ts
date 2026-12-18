import { describe, expect, it } from "vitest";
import { getBankFromIFSC, isValidMICR, parseIFSC, parseMICR } from "../src";

describe("parseIFSC", () => {
  it("splits bank and branch", () => {
    expect(parseIFSC("sbin0001234")).toEqual({
      ifsc: "SBIN0001234",
      bankCode: "SBIN",
      bank: "State Bank of India",
      branchCode: "001234",
    });
  });

  it.each([
    ["AIRP0000001", "Airtel Payments Bank"],
    ["UJVN0002210", "Ujjivan Small Finance Bank"],
    ["KARB0000475", "Karnataka Bank"],
  ])("recognises the bank for %s", (ifsc, bank) => {
    expect(getBankFromIFSC(ifsc)).toBe(bank);
    expect(parseIFSC(ifsc)?.bank).toBe(bank);
  });

  it("still parses banks we don't have a name for", () => {
    expect(parseIFSC("ABCD0XYZ123")).toMatchObject({ bankCode: "ABCD", bank: null });
  });

  it("requires the reserved zero", () => {
    expect(parseIFSC("SBIN1001234")).toBeNull();
  });
});

describe("parseMICR", () => {
  it("splits city, bank and branch", () => {
    expect(parseMICR("400 240 071")).toEqual({
      micr: "400240071",
      cityCode: "400",
      bankCode: "240",
      branchCode: "071",
    });
  });

  it.each(["40024007", "4002400712", "40024007A", ""])("rejects %j", (micr) => {
    expect(isValidMICR(micr)).toBe(false);
  });
});
