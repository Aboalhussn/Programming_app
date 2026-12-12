// Calm WebAudio sounds: soft sines with gentle envelopes, master gain ≤ 0.15
let ctx = null;
let master = null;
let wet = null;
let enabled = true;
let volume = 0.7; // 0..1 user setting

function ensure() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.15 * volume;
    master.connect(ctx.destination);
    // soft "reverb-ish" tail: two short feedback delays through a lowpass
    const d1 = ctx.createDelay(1);
    d1.delayTime.value = 0.11;
    const d2 = ctx.createDelay(1);
    d2.delayTime.value = 0.17;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2200;
    wet = ctx.createGain();
    wet.gain.value = 0.35;
    wet.connect(d1);
    wet.connect(d2);
    d1.connect(lp);
    d2.connect(lp);
    lp.connect(fb);
    fb.connect(d1);
    lp.connect(master);
  } catch {
    ctx = null;
  }
  return ctx;
}

export function initAudioUnlock() {
  const resume = () => {
    const c = ensure();
    if (c && c.state === 'suspended') c.resume().catch(() => {});
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((e) => window.addEventListener(e, resume, { once: false, passive: true }));
}

export function setSoundPrefs(on, vol) {
  enabled = !!on;
  volume = Math.max(0, Math.min(1, vol ?? volume));
  if (master && ctx) master.gain.setTargetAtTime(0.15 * volume, ctx.currentTime, 0.02);
}

function tone(freq, start, dur, { type = 'sine', peak = 0.6, attack = 0.012, tail = true } = {}) {
  const c = ensure();
  if (!c || !enabled || volume <= 0) return;
  if (c.state === 'suspended') c.resume().catch(() => {});
  const t0 = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g);
  g.connect(master);
  if (tail && wet) g.connect(wet);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

export const sound = {
  tap: () => tone(660, 0, 0.06, { peak: 0.25, attack: 0.008, tail: false }),
  correct: () => {
    tone(523.25, 0, 0.35, { peak: 0.5 });
    tone(659.25, 0.1, 0.55, { peak: 0.5 });
  },
  wrong: () => tone(220, 0, 0.32, { peak: 0.35, attack: 0.03 }),
  complete: () => {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.6, { peak: 0.38 }));
  },
};
