import { describe, expect, it } from "vitest";
import { splitGST } from "../src";

describe("splitGST", () => {
  it("splits intra-state supply into CGST and SGST", () => {
    expect(
      splitGST({ amount: 1000, rate: 18, supplier: "27AAPFU0939F1ZV", placeOfSupply: "MH" }),
    ).toEqual({
      supplyType: "intra-state",
      taxableValue: 1000,
      cgst: 90,
      sgst: 90,
      utgst: 0,
      igst: 0,
      totalTax: 180,
      total: 1180,
    });
  });

  it("charges IGST across states", () => {
    expect(splitGST({ amount: 1000, rate: 18, supplier: "MH", placeOfSupply: "29" })).toMatchObject(
      {
        supplyType: "inter-state",
        igst: 180,
        cgst: 0,
        sgst: 0,
      },
    );
  });

  it("uses UTGST in UTs without a legislature, SGST in Delhi", () => {
    expect(
      splitGST({ amount: 100, rate: 12, supplier: "CH", placeOfSupply: "Chandigarh" }),
    ).toMatchObject({
      cgst: 6,
      utgst: 6,
      sgst: 0,
    });
    expect(splitGST({ amount: 100, rate: 12, supplier: "DL", placeOfSupply: "07" })).toMatchObject({
      cgst: 6,
      sgst: 6,
      utgst: 0,
    });
  });

  it("backs tax out of an inclusive amount", () => {
    expect(
      splitGST({ amount: 1180, rate: 18, inclusive: true, supplier: "KA", placeOfSupply: "KA" }),
    ).toMatchObject({
      taxableValue: 1000,
      totalTax: 180,
      total: 1180,
    });
  });

  it("keeps the halves adding up when the tax has an odd number of paise", () => {
    const r = splitGST({ amount: 10.01, rate: 5, supplier: "TN", placeOfSupply: "TN" });
    expect(r.totalTax).toBe(0.5);
    expect(Math.round((r.cgst + r.sgst) * 100)).toBe(50);
  });

  it("treats both Andhra Pradesh codes as the same state", () => {
    expect(
      splitGST({ amount: 100, rate: 18, supplier: "28", placeOfSupply: "37" }).supplyType,
    ).toBe("intra-state");
  });

  it("rejects things it can't work with", () => {
    const base = { amount: 100, rate: 18, supplier: "MH", placeOfSupply: "MH" };
    expect(() => splitGST({ ...base, supplier: "Atlantis" })).toThrow(RangeError);
    expect(() => splitGST({ ...base, rate: 150 })).toThrow(RangeError);
    expect(() => splitGST({ ...base, amount: -1 })).toThrow(RangeError);
    expect(() => splitGST({ ...base, amount: NaN })).toThrow(TypeError);
  });
});
