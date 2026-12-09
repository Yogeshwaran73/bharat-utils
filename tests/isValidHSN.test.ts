import { describe, expect, it } from "vitest";
import { isValidHSN } from "../src";

describe("isValidHSN", () => {
  it("accepts valid 4, 6, and 8 digit HSN/SAC codes", () => {
    expect(isValidHSN("8471")).toBe(true);
    expect(isValidHSN("847130")).toBe(true);
    expect(isValidHSN("84713010")).toBe(true);
  });

  it("rejects values with unsupported lengths", () => {
    expect(isValidHSN("847")).toBe(false);
    expect(isValidHSN("84713")).toBe(false);
    expect(isValidHSN("8471301")).toBe(false);
    expect(isValidHSN("847130101")).toBe(false);
  });

  it("ignores surrounding spaces, like the other validators", () => {
    expect(isValidHSN(" 8471 ")).toBe(true);
    expect(isValidHSN("8471 30")).toBe(true);
  });

  it("rejects non-digit characters", () => {
    expect(isValidHSN("ABCD")).toBe(false);
    expect(isValidHSN("8471AB")).toBe(false);
    expect(isValidHSN("")).toBe(false);
  });
});
