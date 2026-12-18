import { isValidUPI } from "./isValidUPI";
import { requireFiniteNumber, requireString } from "./internal/text";

/** What createUPILink can put in a UPI link.
 * @category Banking and payments */
export interface UPIPayment {
  /** The payee's UPI ID (VPA), e.g. "shop@okhdfcbank". */
  payeeAddress: string;
  payeeName: string;
  /** In rupees. Omit it to let the payer type the amount. */
  amount?: number;
  /** Shown to the payer; keep it short. */
  note?: string;
  /** Your order or invoice number. Needed for dynamic merchant QR codes. */
  transactionRef?: string;
  /** Four-digit merchant category code, for merchant payees. */
  merchantCode?: string;
}

/**
 * Builds a `upi://pay` link following NPCI's UPI linking spec. Render it as a
 * QR code or open it on Android to launch the payer's UPI app.
 *
 * Amounts always go out with two decimals and everything is percent-encoded,
 * because some apps (Google Pay in particular) reject `+` for spaces or
 * amounts like `99.5`.
 *
 * @example
 *   createUPILink({ payeeAddress: "chai@okicici", payeeName: "Chai Point", amount: 40 })
 *   // "upi://pay?pa=chai%40okicici&pn=Chai%20Point&am=40.00&cu=INR"
 * @category Banking and payments
 */
export function createUPILink(payment: UPIPayment): string {
  const pa = requireString(payment?.payeeAddress, "payeeAddress").trim();
  const pn = requireString(payment.payeeName, "payeeName").trim();
  if (!isValidUPI(pa)) throw new RangeError(`"${pa}" is not a valid UPI ID`);
  if (!pn) throw new RangeError("payeeName can't be empty");

  const params: [string, string][] = [
    ["pa", pa],
    ["pn", pn],
  ];

  if (payment.amount !== undefined) {
    const amount = requireFiniteNumber(payment.amount, "amount");
    if (amount <= 0) throw new RangeError("amount must be more than zero");
    // INR is the only currency UPI accepts; apps expect cu next to am.
    params.push(["am", amount.toFixed(2)], ["cu", "INR"]);
  }

  if (payment.merchantCode !== undefined) {
    if (!/^\d{4}$/.test(payment.merchantCode)) {
      throw new RangeError("merchantCode must be a 4-digit MCC");
    }
    params.push(["mc", payment.merchantCode]);
  }
  if (payment.transactionRef) params.push(["tr", payment.transactionRef]);
  if (payment.note) params.push(["tn", payment.note]);

  const query = params.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
  return `upi://pay?${query}`;
}

/** What parseUPILink reads out of a UPI link.
 * @category Banking and payments */
export interface ParsedUPILink {
  payeeAddress: string;
  payeeName: string | null;
  amount: number | null;
  currency: string | null;
  note: string | null;
  transactionRef: string | null;
  merchantCode: string | null;
  /** Any other parameters, untouched. */
  extra: Record<string, string>;
}

const KNOWN = new Set(["pa", "pn", "am", "cu", "tn", "tr", "mc"]);

/**
 * Reads a UPI payment link, e.g. one decoded from a QR code. Accepts the
 * generic `upi://pay` scheme and app-specific ones like `phonepe://pay`.
 * Returns null if there's no valid payee address.
 *
 * @example
 *   parseUPILink("upi://pay?pa=chai%40okicici&pn=Chai%20Point&am=40.00&cu=INR")
 *   // { payeeAddress: "chai@okicici", payeeName: "Chai Point", amount: 40,
 *   //   currency: "INR", note: null, transactionRef: null, merchantCode: null, extra: {} }
 * @category Banking and payments
 */
export function parseUPILink(link: string): ParsedUPILink | null {
  if (typeof link !== "string") return null;
  const match = /^[a-z][a-z0-9+.-]*:\/\/(?:upi\/)?pay\?(.*)$/i.exec(link.trim());
  if (!match) return null;

  const params = parseQuery(match[1]);
  if (!params) return null;

  const pa = params.get("pa");
  if (!pa || !isValidUPI(pa)) return null;

  const am = params.get("am");
  const amount = am === undefined || am === "" ? null : Number(am);
  if (amount !== null && !(amount > 0)) return null;

  const extra: Record<string, string> = {};
  for (const [key, value] of params) {
    if (!KNOWN.has(key)) extra[key] = value;
  }

  return {
    payeeAddress: pa,
    payeeName: params.get("pn") ?? null,
    amount,
    currency: params.get("cu") ?? null,
    note: params.get("tn") ?? null,
    transactionRef: params.get("tr") ?? null,
    merchantCode: params.get("mc") ?? null,
    extra,
  };
}

// URLSearchParams isn't complete everywhere (React Native's, for one), and
// this is all we need. "+" means space, as UPI apps treat it.
function parseQuery(query: string): Map<string, string> | null {
  const params = new Map<string, string>();
  for (const pair of query.split("&")) {
    if (!pair) continue;
    const eq = pair.indexOf("=");
    const key = eq === -1 ? pair : pair.slice(0, eq);
    const raw = eq === -1 ? "" : pair.slice(eq + 1);
    try {
      params.set(decodeURIComponent(key), decodeURIComponent(raw.replace(/\+/g, " ")));
    } catch {
      return null; // malformed percent-encoding
    }
  }
  return params;
}
