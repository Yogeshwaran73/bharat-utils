import { describe, expect, it } from "vitest";
import { isValidHSN } from "../src";

describe("isValidHSN", () => {
  it("accepts 4, 6 and 8 digit codes", () => {
    expect(isValidHSN("8471")).toBe(true);
    expect(isValidHSN("847130")).toBe(true);
    expect(isValidHSN("84713010")).toBe(true);
  });

  it("rejects lengths other than 4, 6 or 8", () => {
    expect(isValidHSN("84713")).toBe(false);
    expect(isValidHSN("847")).toBe(false);
    expect(isValidHSN("8471301")).toBe(false);
    expect(isValidHSN("847130100")).toBe(false);
  });

  it("rejects non-digit characters", () => {
    expect(isValidHSN("84A1")).toBe(false);
    expect(isValidHSN("8471.30")).toBe(false);
    expect(isValidHSN(" 8471")).toBe(false);
  });

  it("rejects empty and non-string input", () => {
    expect(isValidHSN("")).toBe(false);
    expect(isValidHSN(8471 as unknown as string)).toBe(false);
  });
});
