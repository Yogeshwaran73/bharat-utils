/**
 * One state or union territory.
 * @category Places
 */
export interface State {
  name: string;
  /** Short code, e.g. "MH". Usually the same letters as on vehicle plates. */
  code: string;
  capital: string;
  type: "state" | "ut";
  /** Two-digit GST state codes. Some regions have two after a merger or split. */
  gstCodes: string[];
  /** Plate prefixes, including older ones still on the road (OR, UA, TS). */
  vehicleCodes: string[];
}

type Row = [
  name: string,
  code: string,
  capital: string,
  type: State["type"],
  gstCodes: string,
  vehicleCodes: string,
];

// Keep this table as the single source of truth. Everything that maps a code
// to a state reads from it, so a correction here fixes every helper at once.
const rows: Row[] = [
  ["Andhra Pradesh", "AP", "Amaravati", "state", "28 37", "AP"],
  ["Arunachal Pradesh", "AR", "Itanagar", "state", "12", "AR"],
  ["Assam", "AS", "Dispur", "state", "18", "AS"],
  ["Bihar", "BR", "Patna", "state", "10", "BR"],
  ["Chhattisgarh", "CG", "Raipur", "state", "22", "CG"],
  ["Goa", "GA", "Panaji", "state", "30", "GA"],
  ["Gujarat", "GJ", "Gandhinagar", "state", "24", "GJ"],
  ["Haryana", "HR", "Chandigarh", "state", "06", "HR"],
  ["Himachal Pradesh", "HP", "Shimla", "state", "02", "HP"],
  ["Jharkhand", "JH", "Ranchi", "state", "20", "JH"],
  ["Karnataka", "KA", "Bengaluru", "state", "29", "KA"],
  ["Kerala", "KL", "Thiruvananthapuram", "state", "32", "KL"],
  ["Madhya Pradesh", "MP", "Bhopal", "state", "23", "MP"],
  ["Maharashtra", "MH", "Mumbai", "state", "27", "MH"],
  ["Manipur", "MN", "Imphal", "state", "14", "MN"],
  ["Meghalaya", "ML", "Shillong", "state", "17", "ML"],
  ["Mizoram", "MZ", "Aizawl", "state", "15", "MZ"],
  ["Nagaland", "NL", "Kohima", "state", "13", "NL"],
  ["Odisha", "OD", "Bhubaneswar", "state", "21", "OD OR"],
  ["Punjab", "PB", "Chandigarh", "state", "03", "PB"],
  ["Rajasthan", "RJ", "Jaipur", "state", "08", "RJ"],
  ["Sikkim", "SK", "Gangtok", "state", "11", "SK"],
  ["Tamil Nadu", "TN", "Chennai", "state", "33", "TN"],
  ["Telangana", "TG", "Hyderabad", "state", "36", "TG TS"],
  ["Tripura", "TR", "Agartala", "state", "16", "TR"],
  ["Uttar Pradesh", "UP", "Lucknow", "state", "09", "UP"],
  ["Uttarakhand", "UK", "Dehradun", "state", "05", "UK UA"],
  ["West Bengal", "WB", "Kolkata", "state", "19", "WB"],
  ["Andaman and Nicobar Islands", "AN", "Sri Vijaya Puram", "ut", "35", "AN"],
  ["Chandigarh", "CH", "Chandigarh", "ut", "04", "CH"],
  ["Dadra and Nagar Haveli and Daman and Diu", "DH", "Daman", "ut", "26 25", "DD DN"],
  ["Delhi", "DL", "New Delhi", "ut", "07", "DL"],
  ["Jammu and Kashmir", "JK", "Srinagar (summer), Jammu (winter)", "ut", "01", "JK"],
  ["Ladakh", "LA", "Leh", "ut", "38", "LA"],
  ["Lakshadweep", "LD", "Kavaratti", "ut", "31", "LD"],
  ["Puducherry", "PY", "Puducherry", "ut", "34", "PY"],
];

// The /*#__PURE__*/ annotations below matter: they tell bundlers the lookup
// tables built at module load have no side effects, so importing one
// unrelated helper (say isValidPAN) from the bundle can drop this table
// instead of shipping every state. Keep them on new top-level constructions.
/**
 * Every state and union territory, with its capital, GST state codes and
 * vehicle plate codes.
 * @category Places
 */
export const STATES: readonly State[] = /*#__PURE__*/ rows.map(
  ([name, code, capital, type, gst, vehicle]) => ({
    name,
    code,
    capital,
    type,
    gstCodes: gst.split(" "),
    vehicleCodes: vehicle.split(" "),
  }),
);

function indexBy(key: (s: State) => string[]): Map<string, State> {
  const map = new Map<string, State>();
  for (const state of STATES) {
    for (const k of key(state)) map.set(k, state);
  }
  return map;
}

export const byCode = /*#__PURE__*/ indexBy((s) => [s.code]);
export const byGstCode = /*#__PURE__*/ indexBy((s) => s.gstCodes);
export const byVehicleCode = /*#__PURE__*/ indexBy((s) => s.vehicleCodes);

/**
 * Union territories without a legislature charge UTGST instead of SGST.
 * Delhi, Puducherry and Jammu and Kashmir have legislatures, so they use SGST.
 */
export const UTGST_REGIONS = /*#__PURE__*/ new Set(["AN", "CH", "DH", "LA", "LD"]);

/** GST codes that are valid in a GSTIN but aren't a state or UT. */
export const GST_SPECIAL_CODES: Readonly<Record<string, string>> = {
  "97": "Other Territory",
  "99": "Centre Jurisdiction",
};
