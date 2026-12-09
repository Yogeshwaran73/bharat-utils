/**
 * Most Indian identifiers get typed with stray spaces, hyphens and mixed case
 * ("mh-12 ab 1234", " abcde1234f "). Every validator runs input through here
 * first so they all forgive the same things.
 */
export function compact(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.replace(/[\s-]+/g, "").toUpperCase();
}

export function requireString(value: unknown, name: string): string {
  if (typeof value !== "string") {
    throw new TypeError(`${name} must be a string`);
  }
  return value;
}

export function requireFiniteNumber(value: unknown, name: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError(`${name} must be a finite number`);
  }
  return value;
}
