import fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  createUPILink,
  formatINR,
  getFinancialYear,
  getFinancialYearRange,
  parseIndianNumber,
  parseUPILink,
  splitGST,
  type UPIPayment,
} from "../src";

// Property-based tests (fast-check): instead of a few hand-picked examples,
// these assert invariants over hundreds of generated inputs. Formatting uses
// Intl formatters, which are cached by the library, so thousands of runs stay
// fast enough for CI.
const RUNS = { numRuns: 1000 } as const;

const round2 = (n: number) => Math.round(n * 100) / 100;
const paise = (n: number) => Math.round(n * 100);

describe("property: formatINR / parseIndianNumber round-trip", () => {
  it("parseIndianNumber(formatINR(x)) is x rounded to the paisa", () => {
    // Sensible range: ₹0 to ₹100 crore. Above that, a double can't even
    // represent paise exactly. Negatives are excluded for now: formatINR
    // puts the minus before the ₹ ("-₹1,000.00") and parseIndianNumber
    // returns null for those — see #88. -0 formats the same way.
    fc.assert(
      fc.property(
        fc.double({ min: 0, max: 1e9, noNaN: true }).filter((x) => !Object.is(x, -0)),
        (x) => {
          expect(parseIndianNumber(formatINR(x))).toBe(round2(x));
        },
      ),
      RUNS,
    );
  });
});

describe("property: splitGST paise invariants", () => {
  it("parts add up to the total tax, and value plus tax is the total", () => {
    // MH/DL intra-state pays SGST, AN intra-state pays UTGST, and any
    // mismatch of supplier and place is inter-state (IGST) — generating
    // both independently covers all three splits.
    const stateCode = fc.constantFrom("MH", "DL", "AN", "KA");
    fc.assert(
      fc.property(
        fc.record({
          amount: fc.double({ min: 0, max: 1e6, noNaN: true }),
          rate: fc.double({ min: 0, max: 100, noNaN: true }),
          inclusive: fc.boolean(),
          supplier: stateCode,
          placeOfSupply: stateCode,
        }),
        ({ amount, rate, inclusive, supplier, placeOfSupply }) => {
          const breakup = splitGST({ amount, rate, inclusive, supplier, placeOfSupply });
          expect(
            paise(breakup.cgst) + paise(breakup.sgst) + paise(breakup.utgst) + paise(breakup.igst),
          ).toBe(paise(breakup.totalTax));
          expect(paise(breakup.taxableValue) + paise(breakup.totalTax)).toBe(paise(breakup.total));
        },
      ),
      RUNS,
    );
  });
});

describe("property: UPI link round-trip", () => {
  it("parseUPILink(createUPILink(p)) gives back p (amounts at two decimals)", () => {
    const words = ["Chai", "Point", "Ravi", "Sons", "Tea", "Store", "Shop", "42", "&", "#"];
    const phrase = fc
      .array(fc.constantFrom(...words), { minLength: 1, maxLength: 4 })
      .map((parts) => parts.join(" "));
    const text = (chars: string, minLength: number, maxLength: number) =>
      fc
        .array(fc.constantFrom(...chars.split("")), { minLength, maxLength })
        .map((parts) => parts.join(""));
    const payment = fc.record({
      payeeAddress: fc
        .record({
          local: text("abcxyz012._-", 2, 10),
          handle: text("okabcxyz", 2, 8),
        })
        .map(({ local, handle }) => `${local}@${handle}`),
      payeeName: phrase,
      amount: fc.option(fc.double({ min: 0.01, max: 100_000, noNaN: true }), {
        nil: undefined,
      }),
      note: fc.option(phrase, { nil: undefined }),
      transactionRef: fc.option(text("ABC012-", 1, 10), { nil: undefined }),
      merchantCode: fc.option(
        fc.integer({ min: 0, max: 9999 }).map((n) => String(n).padStart(4, "0")),
        { nil: undefined },
      ),
    });

    fc.assert(
      fc.property(payment, (p: UPIPayment) => {
        expect(parseUPILink(createUPILink(p))).toEqual({
          payeeAddress: p.payeeAddress,
          payeeName: p.payeeName,
          amount: p.amount === undefined ? null : Number(p.amount.toFixed(2)),
          currency: p.amount === undefined ? null : "INR",
          note: p.note ?? null,
          transactionRef: p.transactionRef ?? null,
          merchantCode: p.merchantCode ?? null,
          extra: {},
        });
      }),
      RUNS,
    );
  });
});

describe("property: financial year helpers agree", () => {
  it("getFinancialYearRange(d).label === getFinancialYear(d) in any time zone", () => {
    fc.assert(
      fc.property(
        fc.date({
          min: new Date(2000, 0, 1),
          max: new Date(2099, 11, 31),
          noInvalidDate: true,
        }),
        fc.option(
          fc.constantFrom(
            "Asia/Kolkata",
            "UTC",
            "Pacific/Kiritimati",
            "America/New_York",
            "Australia/Sydney",
          ),
          { nil: undefined },
        ),
        (date, timeZone) => {
          const options = timeZone ? { timeZone } : {};
          expect(getFinancialYearRange(date, options).label).toBe(getFinancialYear(date, options));
        },
      ),
      RUNS,
    );
  });
});
