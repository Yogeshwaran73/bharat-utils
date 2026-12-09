import { describe, expect, it } from "vitest";
import { STATES } from "../src";

describe("STATES", () => {
  it("has 28 states and 8 union territories", () => {
    expect(STATES).toHaveLength(36);
    expect(STATES.filter((s) => s.type === "state")).toHaveLength(28);
    expect(STATES.filter((s) => s.type === "ut")).toHaveLength(8);
  });

  it("has unique codes", () => {
    expect(new Set(STATES.map((s) => s.code)).size).toBe(36);
  });

  it("includes Maharashtra with capital Mumbai", () => {
    expect(STATES.find((s) => s.code === "MH")).toMatchObject({
      name: "Maharashtra",
      code: "MH",
      capital: "Mumbai",
      type: "state",
    });
  });
});
