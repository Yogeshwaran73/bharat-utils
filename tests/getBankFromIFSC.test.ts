import { describe, expect, it } from "vitest";
import { getBankFromIFSC } from "../src";

describe("getBankFromIFSC", () => {
  it("finds major banks", () => {
    expect(getBankFromIFSC("SBIN0001234")).toBe("State Bank of India");
    expect(getBankFromIFSC("HDFC0000001")).toBe("HDFC Bank");
    expect(getBankFromIFSC("ICIC0000001")).toBe("ICICI Bank");
    expect(getBankFromIFSC("UTIB0000001")).toBe("Axis Bank");
  });

  it("is case-insensitive", () => {
    expect(getBankFromIFSC("hdfc0000001")).toBe("HDFC Bank");
  });

  it("returns null for unknown banks", () => {
    expect(getBankFromIFSC("ZZZZ0000001")).toBeNull();
    expect(getBankFromIFSC("")).toBeNull();
  });
});
