import { describe, expect, it } from "vitest";
import { isValidCIN } from "../src";

describe("isValidCIN", () => {
  it("accepts valid CINs", () => {
    expect(isValidCIN("U72900MH2020PTC123456")).toBe(true);
    expect(isValidCIN("L12345KA1999PLC000001")).toBe(true);
  });

  it("accepts lowercase and trims spaces", () => {
    expect(isValidCIN("u72900mh2020ptc123456")).toBe(true);
    expect(isValidCIN("  U72900MH2020PTC123456  ")).toBe(true);
  });

  it("rejects a first letter other than L or U", () => {
    expect(isValidCIN("X72900MH2020PTC123456")).toBe(false);
  });

  it("rejects the wrong length or characters in the wrong places", () => {
    expect(isValidCIN("U72900MH2020PTC12345")).toBe(false);
    expect(isValidCIN("U72900MH2020PTC1234567")).toBe(false);
    expect(isValidCIN("U7290AMH2020PTC123456")).toBe(false);
    expect(isValidCIN("U7290012020PTC1234567")).toBe(false);
    expect(isValidCIN("U72900MH2020P1C123456")).toBe(false);
    expect(isValidCIN("")).toBe(false);
  });
});
