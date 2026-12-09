import { describe, expect, it } from "vitest";
import { isValidTAN } from "../src";

describe("isValidTAN", () => {
  it.each(["MUMA12345B", "muma12345b", "MuMa00001b"])("accepts %j", (value) => {
    expect(isValidTAN(value)).toBe(true);
  });

  it.each(["MUM12345B", "MUMA1234B", "MUMA12A45B", "MUMA123450", "MUMA12345BB", ""])(
    "rejects %j",
    (value) => {
      expect(isValidTAN(value)).toBe(false);
    },
  );

  it("ignores spaces and hyphens, like the other validators", () => {
    expect(isValidTAN(" MUMA 12345 B ")).toBe(true);
    expect(isValidTAN("MUMA-12345-B")).toBe(true);
  });

  it("rejects non-string inputs from JavaScript", () => {
    // @ts-expect-error Exercise the runtime guard with a coercible non-string.
    expect(isValidTAN(["MUMA12345B"])).toBe(false);
  });
});
