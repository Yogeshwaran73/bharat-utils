// Prefix allocation from India Post's PIN scheme. Three-digit entries override
// a two-digit range. Some of them are shared: 682 is mostly Kochi but also
// covers Lakshadweep, and 605 is split between Puducherry and Tamil Nadu, so
// those return both. Treat the result as "likely states", not an address check.

export const ZONES: Readonly<Record<string, string>> = {
  "1": "North",
  "2": "North",
  "3": "West",
  "4": "West",
  "5": "South",
  "6": "South",
  "7": "East",
  "8": "East",
  "9": "Army Postal Service",
};

function range(from: number, to: number, codes: string[]): [string, string[]][] {
  const out: [string, string[]][] = [];
  for (let n = from; n <= to; n++) out.push([String(n), codes]);
  return out;
}

export const PIN_PREFIXES = new Map<string, string[]>([
  ["11", ["DL"]],
  ...range(12, 13, ["HR"]),
  ...range(14, 15, ["PB"]),
  ["16", ["CH"]],
  ["17", ["HP"]],
  ...range(18, 19, ["JK", "LA"]),
  ...range(20, 28, ["UP", "UK"]),
  ...range(30, 34, ["RJ"]),
  ...range(36, 39, ["GJ"]),
  ["396", ["GJ", "DH"]],
  ...range(40, 44, ["MH"]),
  ["403", ["GA"]],
  ...range(45, 48, ["MP"]),
  ["49", ["CG"]],
  ["50", ["TG"]],
  ...range(51, 53, ["AP"]),
  ...range(56, 59, ["KA"]),
  ...range(60, 66, ["TN"]),
  ["605", ["TN", "PY"]],
  ...range(67, 69, ["KL"]),
  ["682", ["KL", "LD"]],
  ...range(70, 74, ["WB"]),
  ["737", ["SK"]],
  ["744", ["AN"]],
  ...range(75, 77, ["OD"]),
  ["78", ["AS"]],
  ...range(790, 792, ["AR"]),
  ...range(793, 794, ["ML"]),
  ["795", ["MN"]],
  ["796", ["MZ"]],
  ...range(797, 798, ["NL"]),
  ["799", ["TR"]],
  ...range(80, 85, ["BR", "JH"]),
]);
