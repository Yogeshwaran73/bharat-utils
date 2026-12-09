import { describe, expect, it } from "vitest";
import { getStateFromVehicleNumber } from "../src";

describe("getStateFromVehicleNumber", () => {
  it("finds the state from the first 2 letters", () => {
    expect(getStateFromVehicleNumber("MH12AB1234")).toBe("Maharashtra");
    expect(getStateFromVehicleNumber("ka01mj5678")).toBe("Karnataka");
    expect(getStateFromVehicleNumber("DL-3C-AB-1234")).toBe("Delhi");
  });

  it("maps both TS and TG to Telangana", () => {
    expect(getStateFromVehicleNumber("TS09EA1234")).toBe("Telangana");
    expect(getStateFromVehicleNumber("TG09EA1234")).toBe("Telangana");
  });

  it("returns null for BH series and unknown codes", () => {
    expect(getStateFromVehicleNumber("22BH1234AB")).toBeNull();
    expect(getStateFromVehicleNumber("XX01AB1234")).toBeNull();
    expect(getStateFromVehicleNumber("")).toBeNull();
  });
});
