import { describe, expect, it } from "vitest";
import { isValidLLPIN } from "../src";

describe("isValidLLPIN", () => {
  it.each(["AAA-1234", "AAA1234", "aaa-1234", "aaa1234", "AaA-0000"])("accepts %j", (value) => {
    expect(isValidLLPIN(value)).toBe(true);
  });

  it.each([
    "AA-1234",
    "AAAA-1234",
    "AAA-123",
    "AAA-12345",
    "AAA-A234",
    "AA1-1234",
    "1234-AAAA",
    "AAA_1234",
    "AAA-1234X",
    "",
  ])("rejects %j", (value) => {
    expect(isValidLLPIN(value)).toBe(false);
  });

  it("ignores spaces and hyphens, like the other validators", () => {
    expect(isValidLLPIN(" AAA-1234 ")).toBe(true);
    expect(isValidLLPIN("AAA 1234")).toBe(true);
  });

  it("rejects non-string inputs from JavaScript", () => {
    // @ts-expect-error Exercise the runtime guard with a coercible non-string.
    expect(isValidLLPIN(["AAA-1234"])).toBe(false);
  });
});
