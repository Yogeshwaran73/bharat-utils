import { describe, expect, it } from "vitest";
import { isValidVoterID } from "../src";

describe("isValidVoterID", () => {
  it("accepts valid Voter IDs", () => {
    expect(isValidVoterID("ABC1234567")).toBe(true);
    expect(isValidVoterID("abc1234567")).toBe(true);
  });

  it("rejects invalid Voter IDs", () => {
    expect(isValidVoterID("AB12345678")).toBe(false);
    expect(isValidVoterID("ABC123456")).toBe(false);
    expect(isValidVoterID("")).toBe(false);
  });
});
