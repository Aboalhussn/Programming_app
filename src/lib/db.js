// IndexedDB image store (avatars + gallery). Falls back to in-memory map.
const DB = 'skillforge';
const STORE = 'images';
const mem = new Map();
let dbp = null;
function open() {
  if (dbp) return dbp;
  dbp = new Promise((resolve) => {
    try {
      if (!('indexedDB' in window)) return resolve(null);
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbp;
}
function tx(mode, fn) {
  return open().then(
    (db) =>
      new Promise((resolve) => {
        if (!db) return resolve(fn(null));
        try {
          const t = db.transaction(STORE, mode);
          const st = t.objectStore(STORE);
          const r = fn(st);
          if (r && 'onsuccess' in r) {
            r.onsuccess = () => resolve(r.result);
            r.onerror = () => resolve(undefined);
          } else {
            t.oncomplete = () => resolve(r);
            t.onerror = () => resolve(undefined);
          }
        } catch {
          resolve(undefined);
        }
      }),
  );
}
export async function putImage(key, blob) {
  const db = await open();
  if (!db) {
    mem.set(key, blob);
    return key;
  }
  await tx('readwrite', (st) => st.put(blob, key));
  return key;
}
export async function getImage(key) {
  if (!key) return null;
  const db = await open();
  if (!db) return mem.get(key) || null;
  return (await tx('readonly', (st) => st.get(key))) || null;
}
export async function deleteImage(key) {
  const db = await open();
  if (!db) return mem.delete(key);
  await tx('readwrite', (st) => st.delete(key));
}
export async function deletePrefix(prefix) {
  const db = await open();
  if (!db) {
    for (const k of [...mem.keys()]) if (String(k).startsWith(prefix)) mem.delete(k);
    return;
  }
  const keys = (await tx('readonly', (st) => st.getAllKeys())) || [];
  for (const k of keys) if (String(k).startsWith(prefix)) await deleteImage(k);
}

// Compress a File to JPEG ≤ maxSide px using canvas
export function compressImage(file, maxSide = 1600, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        c.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/jpeg', quality);
      } catch (e) {
        URL.revokeObjectURL(url);
        reject(e);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('decode'));
    };
    img.src = url;
  });
}
