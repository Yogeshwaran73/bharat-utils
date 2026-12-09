import { describe, expect, it } from "vitest";
import { toDevanagariDigits } from "../src";

describe("toDevanagariDigits", () => {
  it("converts ASCII digits to Devanagari digits", () => {
    expect(toDevanagariDigits("2026")).toBe("२०२६");
    expect(toDevanagariDigits("0123456789")).toBe("०१२३४५६७८९");
  });

  it("leaves surrounding text unchanged", () => {
    expect(toDevanagariDigits("Year 2026")).toBe("Year २०२६");
  });

  it("returns strings without digits unchanged", () => {
    expect(toDevanagariDigits("")).toBe("");
    expect(toDevanagariDigits("abc ₹ .,-")).toBe("abc ₹ .,-");
  });

  it("does not change characters that are already Devanagari", () => {
    expect(toDevanagariDigits("२०२६")).toBe("२०२६");
  });
});
