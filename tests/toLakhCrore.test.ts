import { describe, expect, it } from "vitest";
import { toLakhCrore } from "../src";

describe("toLakhCrore", () => {
  it("converts crore amounts", () => {
    expect(toLakhCrore(15000000)).toBe("1.5 crore");
    expect(toLakhCrore(10000000)).toBe("1 crore");
    expect(toLakhCrore(123456789)).toBe("12.35 crore");
  });

  it("converts lakh amounts", () => {
    expect(toLakhCrore(250000)).toBe("2.5 lakh");
    expect(toLakhCrore(100000)).toBe("1 lakh");
    expect(toLakhCrore(9999999)).toBe("1 crore");
    expect(toLakhCrore(9900000)).toBe("99 lakh");
  });

  it("uses Indian grouping below 1 lakh", () => {
    expect(toLakhCrore(99999)).toBe("99,999");
    expect(toLakhCrore(1234.5)).toBe("1,234.5");
    expect(toLakhCrore(0)).toBe("0");
  });

  it("handles negative amounts", () => {
    expect(toLakhCrore(-250000)).toBe("-2.5 lakh");
  });

  it("throws on input that isn't a finite number", () => {
    expect(() => toLakhCrore(NaN)).toThrow(TypeError);
    expect(() => toLakhCrore(Infinity)).toThrow(TypeError);
    expect(() => toLakhCrore("1000" as unknown as number)).toThrow(TypeError);
  });
});
