import { describe, expect, it } from "vitest";
import { numberToWordsIndian } from "../src";

describe("numberToWordsIndian", () => {
  it("handles small numbers", () => {
    expect(numberToWordsIndian(0)).toBe("zero");
    expect(numberToWordsIndian(7)).toBe("seven");
    expect(numberToWordsIndian(21)).toBe("twenty-one");
    expect(numberToWordsIndian(100)).toBe("one hundred");
    expect(numberToWordsIndian(1005)).toBe("one thousand five");
  });

  it("uses lakh and crore", () => {
    expect(numberToWordsIndian(123456)).toBe("one lakh twenty-three thousand four hundred fifty-six");
    expect(numberToWordsIndian(250000)).toBe("two lakh fifty thousand");
    expect(numberToWordsIndian(10000000)).toBe("one crore");
  });

  it("handles the maximum", () => {
    expect(numberToWordsIndian(999999999)).toBe(
      "ninety-nine crore ninety-nine lakh ninety-nine thousand nine hundred ninety-nine"
    );
  });

  it("rejects invalid input", () => {
    expect(() => numberToWordsIndian(-1)).toThrow();
    expect(() => numberToWordsIndian(1.5)).toThrow();
    expect(() => numberToWordsIndian(1000000000)).toThrow();
  });
});