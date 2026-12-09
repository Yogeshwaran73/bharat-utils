import { describe, expect, it } from "vitest";
import { PIN_PREFIXES } from "../src/data/pincodes";
import { byCode, STATES } from "../src/data/states";

// Guards for the shared tables. If one of these fails, a lookup somewhere is
// silently returning the wrong state.
describe("state data", () => {
  it("never assigns a GST code or plate code to two states", () => {
    const gst = STATES.flatMap((s) => s.gstCodes);
    const plates = STATES.flatMap((s) => s.vehicleCodes);
    expect(new Set(gst).size).toBe(gst.length);
    expect(new Set(plates).size).toBe(plates.length);
  });

  it("uses two-digit GST codes", () => {
    for (const code of STATES.flatMap((s) => s.gstCodes)) expect(code).toMatch(/^\d{2}$/);
  });

  it("only points PIN prefixes at states that exist", () => {
    for (const codes of PIN_PREFIXES.values()) {
      for (const code of codes) expect(byCode.has(code), code).toBe(true);
    }
  });
});
