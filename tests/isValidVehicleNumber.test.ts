import { describe, expect, it } from "vitest";
import { isValidVehicleNumber } from "../src";

describe("isValidVehicleNumber", () => {
  it("accepts normal vehicle numbers", () => {
    expect(isValidVehicleNumber("MH12AB1234")).toBe(true);
    expect(isValidVehicleNumber("DL1C1234")).toBe(true);
    expect(isValidVehicleNumber("KA011234")).toBe(true);
  });

  it("ignores spaces, hyphens and case", () => {
    expect(isValidVehicleNumber("ka-01-mj-5678")).toBe(true);
    expect(isValidVehicleNumber("MH 12 AB 1234")).toBe(true);
  });

  it("accepts Bharat (BH) series numbers", () => {
    expect(isValidVehicleNumber("22BH1234AB")).toBe(true);
    expect(isValidVehicleNumber("21 bh 0001 c")).toBe(true);
  });

  it("rejects invalid vehicle numbers", () => {
    expect(isValidVehicleNumber("M12AB1234")).toBe(false);
    expect(isValidVehicleNumber("MH123AB1234")).toBe(false);
    expect(isValidVehicleNumber("MH12ABCD1234")).toBe(false);
    expect(isValidVehicleNumber("MH12AB123")).toBe(false);
    expect(isValidVehicleNumber("22BH1234")).toBe(false);
    expect(isValidVehicleNumber("")).toBe(false);
  });
});
