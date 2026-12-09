import { describe, expect, it } from "vitest";
import { createUPILink, parseUPILink } from "../src";

describe("createUPILink", () => {
  it("builds a minimal link", () => {
    expect(createUPILink({ payeeAddress: "chai@okicici", payeeName: "Chai Point" })).toBe(
      "upi://pay?pa=chai%40okicici&pn=Chai%20Point",
    );
  });

  it("always sends two decimals and INR with an amount", () => {
    expect(createUPILink({ payeeAddress: "chai@okicici", payeeName: "Chai", amount: 99.5 })).toBe(
      "upi://pay?pa=chai%40okicici&pn=Chai&am=99.50&cu=INR",
    );
  });

  it("encodes notes and references", () => {
    const link = createUPILink({
      payeeAddress: "shop@ybl",
      payeeName: "Ravi & Sons",
      amount: 1200,
      note: "Invoice #42",
      transactionRef: "INV-42",
      merchantCode: "5411",
    });
    expect(link).toBe(
      "upi://pay?pa=shop%40ybl&pn=Ravi%20%26%20Sons&am=1200.00&cu=INR&mc=5411&tr=INV-42&tn=Invoice%20%2342",
    );
  });

  it("rejects bad input early", () => {
    expect(() => createUPILink({ payeeAddress: "not-a-vpa", payeeName: "X" })).toThrow(RangeError);
    expect(() => createUPILink({ payeeAddress: "ab@ybl", payeeName: " " })).toThrow(RangeError);
    expect(() => createUPILink({ payeeAddress: "ab@ybl", payeeName: "X", amount: 0 })).toThrow(
      RangeError,
    );
    expect(() =>
      createUPILink({ payeeAddress: "ab@ybl", payeeName: "X", merchantCode: "54" }),
    ).toThrow(RangeError);
  });
});

describe("parseUPILink", () => {
  it("round-trips what createUPILink makes", () => {
    const payment = {
      payeeAddress: "shop@ybl",
      payeeName: "Ravi & Sons",
      amount: 1200,
      note: "Invoice #42",
    };
    expect(parseUPILink(createUPILink(payment))).toEqual({
      payeeAddress: "shop@ybl",
      payeeName: "Ravi & Sons",
      amount: 1200,
      currency: "INR",
      note: "Invoice #42",
      transactionRef: null,
      merchantCode: null,
      extra: {},
    });
  });

  it("accepts app-specific schemes and keeps unknown params", () => {
    const parsed = parseUPILink("tez://upi/pay?pa=mo@okaxis&pn=Store&mode=02&tn=Tea+and+samosa");
    expect(parsed).toMatchObject({
      payeeAddress: "mo@okaxis",
      note: "Tea and samosa",
      extra: { mode: "02" },
    });
  });

  it.each([
    "https://example.com/pay?pa=a@ybl",
    "upi://pay?pn=NoAddress",
    "upi://pay?pa=bad",
    "upi://pay?pa=ab@ybl&am=-5",
    "upi://pay?pa=ab@ybl&pn=%E0%A4",
  ])("returns null for %s", (link) => {
    expect(parseUPILink(link)).toBeNull();
  });
});
