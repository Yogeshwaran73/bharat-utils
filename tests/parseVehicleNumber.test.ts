import { describe, expect, it } from "vitest";
import { isValidVehicleNumber, parseVehicleNumber } from "../src";

describe("parseVehicleNumber", () => {
  it("parses a state plate", () => {
    expect(parseVehicleNumber("KA-01-MJ-5678")).toEqual({
      type: "state",
      number: "KA01MJ5678",
      stateCode: "KA",
      state: "Karnataka",
      rtoCode: "01",
      series: "MJ",
      serial: "5678",
    });
  });

  it("pads single-digit RTO codes", () => {
    expect(parseVehicleNumber("DL3CAB1234")).toMatchObject({ rtoCode: "03", series: "CAB" });
  });

  it("accepts older codes still on the road", () => {
    expect(parseVehicleNumber("OR02AB1234")).toMatchObject({ state: "Odisha" });
    expect(parseVehicleNumber("UA07AB1234")).toMatchObject({ state: "Uttarakhand" });
  });

  it("parses Bharat series plates", () => {
    expect(parseVehicleNumber("22 BH 1234 AB")).toEqual({
      type: "bharat",
      number: "22BH1234AB",
      year: 2022,
      serial: "1234",
      series: "AB",
    });
  });

  it("rejects unknown state codes", () => {
    expect(parseVehicleNumber("XX01AB1234")).toBeNull();
    expect(isValidVehicleNumber("XX01AB1234")).toBe(false);
  });
});
