// Move progress between devices with a file: phone -> computer or computer -> phone.
// The file holds progress + design photos only. It never contains the password.
import { registerPlugin } from '@capacitor/core';
import { getImage, putImage } from './db.js';
import { dateKey } from './dates.js';
import { isNative } from './env.js';

const APP = 'skillforge-progress';
const VERSION = 1;
const ProgressFile = registerPlugin('ProgressFile'); // native/android-src/ProgressFilePlugin.java

const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const arr = (v) => (Array.isArray(v) ? v : []);
const num = (v) => (Number.isFinite(v) && v > 0 ? v : 0);
// image keys look like "<userId>:g:<unitId>:<time>"; the part after the user id is the same on every device
const suffix = (key) => String(key).slice(String(key).indexOf(':') + 1);

const toDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
function toBlob(dataUrl) {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl));
  if (!m) return null;
  const bin = atob(m[2]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: m[1] });
}

export async function buildFile(user, progress) {
  const images = {};
  for (const g of arr(progress.gallery)) {
    const b = await getImage(g.key);
    if (b) images[suffix(g.key)] = await toDataUrl(b);
  }
  const from = user.id;
  const text = JSON.stringify({ app: APP, version: VERSION, from, name: user.name, exportedAt: Date.now(), progress: { ...progress, xpBy: xpByOf(progress, from) }, images });
  return { text, name: `SkillForge-${user.username}-${dateKey()}.json` };
}

/** mode 'save' = choose where to store it, 'share' = Android share sheet. Returns false if the user cancelled. */
export async function deliverFile({ text, name }, mode = 'save') {
  if (isNative()) {
    const r = await ProgressFile[mode === 'share' ? 'share' : 'save']({ name, text });
    return r?.done !== false;
  }
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}

export async function readFile(file) {
  const d = JSON.parse(await file.text());
  if (d?.app !== APP || !d.progress || typeof d.progress !== 'object') throw new Error('not a progress file');
  if (d.version > VERSION) throw new Error('newer version');
  return d;
}

// XP is kept per account copy (xpBy[userId][day]) so studying on both devices the same day adds up,
// while loading the same file twice never counts anything twice.
export const xpByOf = (p, uid) => (p.xpBy && Object.keys(p.xpBy).length ? p.xpBy : { [uid]: { ...obj(p.xpLog) } });

export function mergeProgress(mine, data, uid) {
  const a = mine;
  const b = obj(data.progress);
  const xpBy = {};
  for (const src of [xpByOf(a, uid), xpByOf(b, String(data.from || 'other'))]) {
    for (const [who, days] of Object.entries(obj(src))) {
      xpBy[who] = xpBy[who] || {};
      for (const [day, xp] of Object.entries(obj(days))) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(day)) xpBy[who][day] = Math.max(num(xpBy[who][day]), num(xp));
      }
    }
  }
  const xpLog = {};
  for (const days of Object.values(xpBy)) for (const [day, xp] of Object.entries(days)) xpLog[day] = (xpLog[day] || 0) + xp;

  const quiz = { ...obj(a.quiz) };
  for (const [id, q] of Object.entries(obj(b.quiz))) {
    const p = quiz[id] || {};
    quiz[id] = { best: Math.max(num(p.best), num(q?.best)), passed: !!(p.passed || q?.passed), perfect: !!(p.perfect || q?.perfect), attempts: Math.max(num(p.attempts), num(q?.attempts)) };
  }
  const challenges = { ...obj(a.challenges) };
  for (const [id, c] of Object.entries(obj(b.challenges))) {
    if (!challenges[id] || num(c?.ts) > num(challenges[id].ts)) challenges[id] = { ts: num(c?.ts), key: `${uid}:${suffix(c?.key)}` };
  }
  const have = new Set(arr(a.gallery).map((g) => suffix(g.key)));
  const images = obj(data.images);
  const newImages = [];
  const added = [];
  for (const g of arr(b.gallery)) {
    const s = suffix(g?.key);
    const blob = have.has(s) ? null : toBlob(images[s]);
    if (!blob) continue;
    have.add(s);
    const key = `${uid}:${s}`;
    newImages.push([key, blob]);
    added.push({ id: key, key, trackId: String(g.trackId), unitId: String(g.unitId), ts: num(g.ts) });
  }
  const mistakes = new Map();
  for (const m of [...arr(b.mistakes), ...arr(a.mistakes)]) if (m?.t && m?.u) mistakes.set(`${m.t}|${m.u}|${m.i}`, m);
  const activity = new Map();
  for (const x of [...arr(a.activity), ...arr(b.activity)]) if (x?.ts) activity.set(`${x.ts}|${x.xp}`, x);

  return {
    images: newImages,
    progress: {
      ...a,
      xpBy,
      xpLog,
      totalXp: Object.values(xpLog).reduce((s, x) => s + x, 0),
      lessons: { ...obj(b.lessons), ...obj(a.lessons) },
      quiz,
      challenges,
      gallery: [...arr(a.gallery), ...added].sort((x, y) => y.ts - x.ts),
      mistakes: [...mistakes.values()].sort((x, y) => num(x.ts) - num(y.ts)).slice(-200),
      activity: [...activity.values()].sort((x, y) => y.ts - x.ts).slice(0, 60),
      last: num(b.last?.ts) > num(a.last?.ts) ? b.last : a.last,
    },
  };
}
export const saveImages = (list) => Promise.all(list.map(([k, b]) => putImage(k, b)));
