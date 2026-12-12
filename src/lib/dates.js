export function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
export function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
export function computeStreak(xpLog) {
  const has = (d) => (xpLog?.[dateKey(d)] || 0) > 0;
  let d = new Date();
  if (!has(d)) d = addDays(d, -1); // today not done yet: streak still alive from yesterday
  let n = 0;
  while (has(d) && n < 3650) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}
export function longestStreak(xpLog) {
  const days = Object.keys(xpLog || {}).filter((k) => xpLog[k] > 0).sort();
  let best = 0, cur = 0, prev = null;
  for (const k of days) {
    const d = new Date(k + 'T12:00:00');
    if (prev && Math.round((d - prev) / 86400000) === 1) cur++;
    else cur = 1;
    best = Math.max(best, cur);
    prev = d;
  }
  return best;
}
