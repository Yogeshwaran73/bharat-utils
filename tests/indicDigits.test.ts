import { describe, expect, it } from "vitest";
import { fromIndicDigits, toIndicDigits, type IndicScript } from "../src";

const SAMPLES: Array<[IndicScript, string]> = [
  ["devanagari", "२०२६"],
  ["bengali", "২০২৬"],
  ["gurmukhi", "੨੦੨੬"],
  ["gujarati", "૨૦૨૬"],
  ["odia", "୨୦୨୬"],
  ["tamil", "௨௦௨௬"],
  ["telugu", "౨౦౨౬"],
  ["kannada", "೨೦೨೬"],
  ["malayalam", "൨൦൨൬"],
];

describe("toIndicDigits", () => {
  it.each(SAMPLES)("converts ASCII digits to %s digits", (script, expected) => {
    expect(toIndicDigits("2026", script)).toBe(expected);
  });

  it.each(SAMPLES)("round trips through fromIndicDigits for %s", (script) => {
    const digits = toIndicDigits("0123456789", script);
    expect(fromIndicDigits(digits)).toBe("0123456789");
  });

  it("leaves non-digit characters untouched", () => {
    expect(toIndicDigits("Year 2026 ₹ .,-", "tamil")).toBe("Year ௨௦௨௬ ₹ .,-");
  });

  it("rejects an unknown script", () => {
    // @ts-expect-error Exercise the runtime behavior for an invalid argument.
    expect(() => toIndicDigits("2026", "klingon")).toThrow(RangeError);
  });
});

describe("fromIndicDigits", () => {
  it("converts digits from any supported script", () => {
    expect(fromIndicDigits("২০২৬")).toBe("2026");
    expect(fromIndicDigits("௨௦௨௬")).toBe("2026");
  });

  it("handles mixed scripts in one string", () => {
    expect(fromIndicDigits("২০ ௨௬ ७")).toBe("20 26 7");
  });

  it("leaves non-digit characters untouched", () => {
    expect(fromIndicDigits("मूल्य ௫०० ₹ 👋")).toBe("मूल्य 500 ₹ 👋");
  });

  it("rejects a non-string input from JavaScript", () => {
    // @ts-expect-error Exercise the runtime behavior for an invalid argument.
    expect(() => fromIndicDigits(null)).toThrow(TypeError);
  });
});
