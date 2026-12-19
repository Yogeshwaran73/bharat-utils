import { describe, expect, it } from "vitest";
import { amountInWords } from "../src";

describe("amountInWords", () => {
  it.each([
    [0, "Rupees Zero Only"],
    [21, "Rupees Twenty-One Only"],
    [0.5, "Rupees Zero and Fifty Paise Only"],
    [99.999, "Rupees One Hundred Only"],
    [1.005, "Rupees One and One Paisa Only"],
    [10000000, "Rupees One Crore Only"],
    [123456.5, "Rupees One Lakh Twenty-Three Thousand Four Hundred Fifty-Six and Fifty Paise Only"],
  ] as const)("writes %s in invoice words", (amount, expected) => {
    expect(amountInWords(amount)).toBe(expected);
  });

  it("can write the entire amount in lower case", () => {
    expect(amountInWords(21.5, { case: "lower" })).toBe("rupees twenty-one and fifty paise only");
  });

  it.each([-0.001, 999999999.999])("rejects amounts outside the supported range: %s", (amount) => {
    expect(() => amountInWords(amount)).toThrow(RangeError);
  });

  it.each(["20", NaN, Infinity])("rejects invalid numbers: %s", (amount) => {
    expect(() => amountInWords(amount as number)).toThrow(TypeError);
  });
});
