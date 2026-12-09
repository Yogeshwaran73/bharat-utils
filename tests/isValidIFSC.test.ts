import { describe, it, expect } from "vitest";
import { isValidIFSC } from "../src/isValidIFSC";

describe("isValidIFSC", () => {
  it("accepts a valid IFSC code", () => {
    expect(isValidIFSC("SBIN0001234")).toBe(true);
  });

  it("accepts lowercase IFSC codes", () => {
    expect(isValidIFSC("hdfc0abc123")).toBe(true);
  });

  it("rejects codes where the fifth character is not zero", () => {
    expect(isValidIFSC("SBIN1001234")).toBe(false);
  });

  it("rejects codes that are too short", () => {
    expect(isValidIFSC("SBIN000123")).toBe(false);
  });
});
