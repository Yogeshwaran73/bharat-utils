import { describe, expect, it } from "vitest";
import { isValidUAN } from "../src";

describe("isValidUAN", () => {
  it.each(["123456789012", " 1234 5678-9012 "])("accepts %j", (value) => {
    expect(isValidUAN(value)).toBe(true);
  });

  it.each(["12345678901", "1234567890123", "12345678901A", "1234.5678.9012", "", " - "])(
    "rejects %j",
    (value) => {
      expect(isValidUAN(value)).toBe(false);
    },
  );

  it("rejects non-string inputs without coercing them", () => {
    for (const value of [123456789012, null, ["123456789012"]]) {
      // @ts-expect-error JavaScript callers can supply a non-string.
      expect(isValidUAN(value)).toBe(false);
    }
  });
});
