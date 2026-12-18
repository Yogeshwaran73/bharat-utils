import { describe, expect, it } from "vitest";
import { numberToWordsHindi } from "../src";

describe("numberToWordsHindi", () => {
  it.each([
    [0, "शून्य"],
    [1, "एक"],
    [2, "दो"],
    [3, "तीन"],
    [4, "चार"],
    [5, "पाँच"],
    [6, "छह"],
    [7, "सात"],
    [8, "आठ"],
    [9, "नौ"],
    [10, "दस"],
    [11, "ग्यारह"],
    [12, "बारह"],
    [13, "तेरह"],
    [14, "चौदह"],
    [15, "पंद्रह"],
    [16, "सोलह"],
    [17, "सत्रह"],
    [18, "अठारह"],
    [19, "उन्नीस"],
    [20, "बीस"],
  ])("converts %d", (n, expected) => {
    expect(numberToWordsHindi(n)).toBe(expected);
  });

  it.each([
    [23, "तेईस"],
    [34, "चौंतीस"],
    [38, "अड़तीस"],
    [39, "उनतालीस"],
    [45, "पैंतालीस"],
    [56, "छप्पन"],
    [67, "सड़सठ"],
    [69, "उनहत्तर"],
    [72, "बहत्तर"],
    [79, "उन्यासी"],
    [83, "तिरासी"],
    [89, "नवासी"],
    [91, "इक्यानवे"],
    [99, "निन्यानवे"],
  ])("converts a sample from each decade: %d", (n, expected) => {
    expect(numberToWordsHindi(n)).toBe(expected);
  });

  it("converts numbers using lakh and thousand", () => {
    expect(numberToWordsHindi(123456)).toBe("एक लाख तेईस हज़ार चार सौ छप्पन");
    expect(numberToWordsHindi(1005)).toBe("एक हज़ार पाँच");
  });

  it("converts whole units", () => {
    expect(numberToWordsHindi(100)).toBe("एक सौ");
    expect(numberToWordsHindi(1000)).toBe("एक हज़ार");
    expect(numberToWordsHindi(100000)).toBe("एक लाख");
    expect(numberToWordsHindi(10000000)).toBe("एक करोड़");
  });

  it("converts the largest supported number", () => {
    expect(numberToWordsHindi(999999999)).toBe(
      "निन्यानवे करोड़ निन्यानवे लाख निन्यानवे हज़ार नौ सौ निन्यानवे",
    );
  });

  it("throws for invalid inputs", () => {
    expect(() => numberToWordsHindi(-1)).toThrow(RangeError);
    expect(() => numberToWordsHindi(1.5)).toThrow(RangeError);
    expect(() => numberToWordsHindi(NaN)).toThrow(RangeError);
    expect(() => numberToWordsHindi(1000000000)).toThrow(RangeError);
  });
});
