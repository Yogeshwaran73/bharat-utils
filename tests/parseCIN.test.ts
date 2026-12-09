import { describe, expect, it } from "vitest";
import { isValidCIN, parseCIN } from "../src";

describe("parseCIN", () => {
  it("reads every segment", () => {
    expect(parseCIN("L17110MH1973PLC019786")).toEqual({
      cin: "L17110MH1973PLC019786",
      listed: true,
      industryCode: "17110",
      stateCode: "MH",
      state: "Maharashtra",
      yearOfIncorporation: 1973,
      companyClass: "PLC",
      companyClassLabel: "Public limited company",
      registrationNumber: "019786",
    });
  });

  it("handles ROC codes that differ from vehicle codes", () => {
    expect(parseCIN("U72200CT2010PTC012345")?.state).toBe("Chhattisgarh");
  });

  it("keeps unknown classes and states instead of rejecting them", () => {
    expect(parseCIN("U72200ZZ2010XYZ012345")).toMatchObject({
      state: null,
      companyClassLabel: null,
    });
  });

  it("rejects impossible years", () => {
    expect(isValidCIN("U72900MH1700PTC123456")).toBe(false);
    expect(isValidCIN("U72900MH2999PTC123456")).toBe(false);
  });

  it("rejects a bad listing flag", () => {
    expect(parseCIN("X72900MH2020PTC123456")).toBeNull();
  });
});
