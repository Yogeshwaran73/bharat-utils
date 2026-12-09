import { describe, expect, it } from "vitest";
import { isValidPAN, parsePAN } from "../src";

describe("isValidPAN", () => {
  it("accepts well-formed PANs", () => {
    expect(isValidPAN("ABCPK1234F")).toBe(true);
    expect(isValidPAN("ZZZCX9876Q")).toBe(true);
  });

  it("ignores case, spaces and hyphens", () => {
    expect(isValidPAN("abcpk1234f")).toBe(true);
    expect(isValidPAN(" ABCPK 1234 F ")).toBe(true);
    expect(isValidPAN("ABCPK-1234-F")).toBe(true);
  });

  it("rejects an unknown holder-type letter", () => {
    // D, E, K etc. aren't assigned by the Income Tax Department
    expect(isValidPAN("ABCDE1234F")).toBe(false);
    expect(isValidPAN("ABCKE1234F")).toBe(false);
  });

  it("rejects the wrong letter/digit layout", () => {
    expect(isValidPAN("ABCP1234F")).toBe(false);
    expect(isValidPAN("ABCPK12345")).toBe(false);
    expect(isValidPAN("1BCPK1234F")).toBe(false);
    expect(isValidPAN("ABCPK1234FF")).toBe(false);
  });

  it("rejects empty and non-string input", () => {
    expect(isValidPAN("")).toBe(false);
    expect(isValidPAN("   ")).toBe(false);
    expect(isValidPAN(undefined as unknown as string)).toBe(false);
  });
});

describe("parsePAN", () => {
  it.each([
    ["ABCPK1234F", "individual"],
    ["AAACR5055K", "company"],
    ["AAAFZ1234A", "firm"],
    ["AAAHS1234B", "hindu-undivided-family"],
    ["AAATR1234C", "trust"],
    ["AAAGM1234D", "government"],
  ])("reads the holder type of %s", (pan, holderType) => {
    expect(parsePAN(pan)?.holderType).toBe(holderType);
  });

  it("returns the normalised PAN and name initial", () => {
    expect(parsePAN(" abcpk1234f")).toEqual({
      pan: "ABCPK1234F",
      holderType: "individual",
      nameInitial: "K",
    });
  });

  it("returns null for anything invalid", () => {
    expect(parsePAN("ABCDE1234F")).toBeNull();
    expect(parsePAN("hello")).toBeNull();
    expect(parsePAN(42 as unknown as string)).toBeNull();
  });
});
