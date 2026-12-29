import { useSyncExternalStore } from 'react';

// Keep in sync with the media query in src/desktop.css.
// The height part keeps a phone held sideways (e.g. while a full-screen video turns it) on the phone UI.
export const DESKTOP_QUERY = '(min-width: 900px) and (min-height: 500px)';

const mq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(DESKTOP_QUERY) : null;
let value = !!mq?.matches;
const subs = new Set();

function evaluate() {
  // never swap layouts under a full-screen video: that would remount its iframe and stop it
  if (!mq || document.fullscreenElement || mq.matches === value) return;
  value = mq.matches;
  subs.forEach((fn) => fn());
}
if (mq) {
  mq.addEventListener?.('change', evaluate);
  // give the device time to rotate back before measuring again
  document.addEventListener('fullscreenchange', () => setTimeout(evaluate, 600));
}

const subscribe = (fn) => {
  subs.add(fn);
  return () => subs.delete(fn);
};

export default function useIsDesktop() {
  return useSyncExternalStore(subscribe, () => value, () => false);
}
