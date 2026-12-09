import { describe, expect, it } from "vitest";
import { numberToWordsIndian } from "../src";

describe("numberToWordsIndian", () => {
  it("converts zero", () => {
    expect(numberToWordsIndian(0)).toBe("zero");
  });

  it("converts numbers using lakh and thousand", () => {
    expect(numberToWordsIndian(123456)).toBe(
      "one lakh twenty-three thousand four hundred fifty-six",
    );
  });

  it("converts whole crore", () => {
    expect(numberToWordsIndian(10000000)).toBe("one crore");
  });

  it("converts the largest supported number", () => {
    expect(numberToWordsIndian(999999999)).toBe(
      "ninety-nine crore ninety-nine lakh ninety-nine thousand nine hundred ninety-nine",
    );
  });

  it("uses hyphens for 21-99 and spaces between groups", () => {
    expect(numberToWordsIndian(21)).toBe("twenty-one");
    expect(numberToWordsIndian(100)).toBe("one hundred");
    expect(numberToWordsIndian(1005)).toBe("one thousand five");
  });

  it("throws for invalid inputs", () => {
    expect(() => numberToWordsIndian(-1)).toThrow(RangeError);
    expect(() => numberToWordsIndian(1.5)).toThrow(RangeError);
    expect(() => numberToWordsIndian(NaN)).toThrow(RangeError);
    expect(() => numberToWordsIndian(1000000000)).toThrow(RangeError);
  });
});
