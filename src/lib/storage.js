// Safe localStorage helpers (sandboxed iframes may throw on access)
const mem = new Map();
function ls() {
  try {
    const s = window.localStorage;
    const k = '__sf_probe__';
    s.setItem(k, '1');
    s.removeItem(k);
    return s;
  } catch {
    return null;
  }
}
const store = ls();
export function getJSON(key, fallback) {
  try {
    const raw = store ? store.getItem(key) : mem.get(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
export function setJSON(key, value) {
  try {
    const raw = JSON.stringify(value);
    if (store) store.setItem(key, raw);
    else mem.set(key, raw);
  } catch {
    /* quota or blocked — ignore */
  }
}
export function remove(key) {
  try {
    if (store) store.removeItem(key);
    else mem.delete(key);
  } catch {
    /* ignore */
  }
}
export const K = {
  users: 'sf:users',
  session: 'sf:session',
  device: 'sf:device', // last used lang/theme for pre-login screens
  progress: (uid) => `sf:u:${uid}:progress`,
  settings: (uid) => `sf:u:${uid}:settings`,
};
