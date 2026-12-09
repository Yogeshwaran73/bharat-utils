import { describe, expect, it } from "vitest";
import { maskPAN } from "../src";

describe("maskPAN", () => {
  it("masks all but the last 4 characters", () => {
    expect(maskPAN("ABCDE1234F")).toBe("XXXXXX234F");
  });

  it("handles lowercase and spaces", () => {
    expect(maskPAN(" abcde1234f ")).toBe("XXXXXX234F");
  });

  it("throws on the wrong length", () => {
    expect(() => maskPAN("ABC")).toThrow();
    expect(() => maskPAN("")).toThrow();
  });
});
