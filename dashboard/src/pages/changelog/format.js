/* Dates for the changelog, written out by hand so the server render and the
   browser always agree (no locale or time-zone differences). */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const parts = date => date.split("-").map(Number);

export const monthKey = date => date.slice(0, 7);
export const monthLabel = date => { const [y, m] = parts(date); return `${MONTHS[m - 1]} ${y}`; };
export const dayMonth = date => { const [, m, d] = parts(date); return `${d} ${MONTHS[m - 1].slice(0, 3)}`; };
export const longDate = date => { const [y, m, d] = parts(date); return `${d} ${MONTHS[m - 1]} ${y}`; };

const dayIndex = date => { const [y, m, d] = parts(date); return Date.UTC(y, m - 1, d || 1) / 86400000; };

/** Counted to the latest entry, not to today, so the numbers never claim work that is not on the page. */
export function changelogStats(entries, started) {
  const latest = entries.reduce((a, e) => (e.date.length > 7 && e.date > a ? e.date : a), started);
  return {
    days: dayIndex(latest) - dayIndex(started) + 1,
    updates: entries.length,
    features: entries.filter(e => e.tag === "new").length,
    latest,
  };
}
