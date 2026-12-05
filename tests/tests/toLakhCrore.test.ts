import { describe, expect, it } from "vitest";
import { toLakhCrore } from "../src";

describe("toLakhCrore", () => {
  it("formats crore", () => {
    expect(toLakhCrore(15000000)).toBe("1.5 crore");
    expect(toLakhCrore(10000000)).toBe("1 crore");
    expect(toLakhCrore(123456789)).toBe("12.35 crore");
  });

  it("formats lakh", () => {
    expect(toLakhCrore(250000)).toBe("2.5 lakh");
    expect(toLakhCrore(100000)).toBe("1 lakh");
  });

  it("uses Indian commas below 1 lakh", () => {
    expect(toLakhCrore(99999)).toBe("99,999");
    expect(toLakhCrore(0)).toBe("0");
  });

  it("handles negative numbers", () => {
    expect(toLakhCrore(-250000)).toBe("-2.5 lakh");
  });
});