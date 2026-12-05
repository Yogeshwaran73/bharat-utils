import { describe, expect, it } from "vitest";
import { isValidPAN } from "../src";

describe("isValidPAN", () => {
  it("accepts valid PAN format", () => {
    expect(isValidPAN("ABCDE1234F")).toBe(true);
    expect(isValidPAN("abcde1234f")).toBe(true);
    expect(isValidPAN(" ABCDE1234F ")).toBe(true);
  });

  it("rejects invalid PAN format", () => {
    expect(isValidPAN("ABCD1234F")).toBe(false);
    expect(isValidPAN("ABCDE12345")).toBe(false);
    expect(isValidPAN("")).toBe(false);
  });
});