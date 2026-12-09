/** Noon in India on the given day (month is 1-12), whatever zone the tests run in. */
export function istNoon(year: number, month: number, day: number): Date {
  const pad = (n: number) => String(n).padStart(2, "0");
  return new Date(`${year}-${pad(month)}-${pad(day)}T12:00:00+05:30`);
}
