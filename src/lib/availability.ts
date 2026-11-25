/**
 * Compute a human-readable booking window relative to `now`.
 * Rolls forward one quarter ahead so the pill reads like a real pipeline:
 * mid Q3 2026 → "Booking Q4 2026", late Q4 2026 → "Booking Q1 2027".
 */
export function currentBookingQuarter(now: Date = new Date()): string {
  const month = now.getMonth(); // 0..11
  const quarter = Math.floor(month / 3) + 1; // 1..4
  const year = now.getFullYear();

  // Book the NEXT quarter — matches how the studio would actually sell capacity.
  const nextQuarter = quarter === 4 ? 1 : quarter + 1;
  const nextYear = quarter === 4 ? year + 1 : year;

  return `Booking Q${nextQuarter} ${nextYear} engagements`;
}
