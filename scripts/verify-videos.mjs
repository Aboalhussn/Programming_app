#!/usr/bin/env node
// Verifies every YouTube video in src/data/videos.js, src/data/videos2.js, src/data/videos3.js and src/data/videos4.js still exists (public/unlisted, embeddable metadata).
// Usage: node scripts/verify-videos.mjs   (Node 18+, uses global fetch)
// Exit code 1 if any video is missing, so it can fail a weekly GitHub Actions job.
import { VIDEOS } from '../src/data/videos.js';
import { VIDEOS2 } from '../src/data/videos2.js';
import { VIDEOS3 } from '../src/data/videos3.js';
import { VIDEOS4 } from '../src/data/videos4.js';
import { VIDEOS5 } from '../src/data/videos5.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function check(id, attempt = 1) {
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'video-link-checker/1.0' } });
    if (res.ok) {
      const data = await res.json();
      return { ok: true, title: data.title, channel: data.author_name };
    }
    if ((res.status === 429 || res.status >= 500) && attempt < 3) {
      await sleep(2000 * attempt);
      return check(id, attempt + 1);
    }
    return { ok: false, status: res.status };
  } catch (err) {
    if (attempt < 3) {
      await sleep(2000 * attempt);
      return check(id, attempt + 1);
    }
    return { ok: false, status: `network error: ${err.message}` };
  }
}

let missing = 0;
let total = 0;
const warnings = [];

for (const [unit, list] of Object.entries({ ...VIDEOS, ...VIDEOS2, ...VIDEOS3, ...VIDEOS4, ...VIDEOS5 })) {
  if (!Array.isArray(list) || list.length < 1 || list.length > 3) {
    warnings.push(`${unit}: expected 1-3 videos, got ${Array.isArray(list) ? list.length : typeof list}`);
  }
  for (const v of list || []) {
    total++;
    const r = await check(v.id);
    if (r.ok) {
      console.log(`OK      ${unit.padEnd(5)} ${v.id}  ${r.title} — ${r.channel}`);
      if (r.channel !== v.channel) warnings.push(`${unit} ${v.id}: channel is now "${r.channel}" (expected "${v.channel}")`);
    } else {
      missing++;
      console.log(`MISSING ${unit.padEnd(5)} ${v.id}  (${r.status})  expected: ${v.title} — ${v.channel}`);
    }
    await sleep(250); // be gentle with YouTube
  }
}

for (const w of warnings) console.warn(`WARN    ${w}`);
console.log(`\n${total - missing}/${total} videos OK, ${missing} missing.`);
process.exit(missing > 0 ? 1 : 0);
