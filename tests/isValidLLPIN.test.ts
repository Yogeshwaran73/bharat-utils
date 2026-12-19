import { describe, expect, it } from "vitest";
import { isValidLLPIN } from "../src";

describe("isValidLLPIN", () => {
  it("accepts well-formed LLPINs", () => {
    expect(isValidLLPIN("AAA-1234")).toBe(true);
    expect(isValidLLPIN("AAJ-0367")).toBe(true);
    expect(isValidLLPIN("ZZZ-9999")).toBe(true);
  });

  it("accepts the hyphen being omitted, and ignores case and spaces", () => {
    expect(isValidLLPIN("AAA1234")).toBe(true);
    expect(isValidLLPIN("aaa-1234")).toBe(true);
    expect(isValidLLPIN(" aaa 1234 ")).toBe(true);
  });

  it("rejects the wrong letter/digit layout", () => {
    expect(isValidLLPIN("AA-1234")).toBe(false);
    expect(isValidLLPIN("AAAA-123")).toBe(false);
    expect(isValidLLPIN("AAA-123")).toBe(false);
    expect(isValidLLPIN("AAA-12345")).toBe(false);
    expect(isValidLLPIN("123-AAAA")).toBe(false);
    expect(isValidLLPIN("AA1-1234")).toBe(false);
    expect(isValidLLPIN("AAA-12A4")).toBe(false);
  });

  it("rejects empty and non-string input", () => {
    expect(isValidLLPIN("")).toBe(false);
    expect(isValidLLPIN("   ")).toBe(false);
    expect(isValidLLPIN(undefined as unknown as string)).toBe(false);
    expect(isValidLLPIN(1234 as unknown as string)).toBe(false);
  });
});
