import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { isNative } from '../lib/env.js';
import { runTopBackHandler } from '../lib/backstack.js';
import { useUI } from './Overlay.jsx';
import { useApp } from '../store.jsx';

const NavCtx = createContext(null);
export const useNav = () => useContext(NavCtx);
export const TABS = ['home', 'paths', 'quizzes', 'progress', 'profile'];
let seq = 1;
const entry = (name, params = {}) => ({ name, params, key: name + '-' + seq++ });

function canUseHistory() {
  try {
    return typeof window.history?.pushState === 'function';
  } catch {
    return false;
  }
}

export function NavProvider({ initial = 'home', children }) {
  const [stack, setStack] = useState(() => [entry(initial)]);
  const [dir, setDir] = useState(1);
  const stackRef = useRef(stack);
  stackRef.current = stack;
  const guardRef = useRef(null);
  const scrollMem = useRef({});
  const native = isNative();
  // On Android (Capacitor) the hardware back button is handled directly (see below),
  // so the browser history API is only used on the web.
  const hist = !native && canUseHistory();
  const ui = useUI();
  const { t } = useApp();
  const lastRootBack = useRef(0);

  // histDepth = how many history entries we pushed above the app's base entry.
  // Kept equal to stack.length - 1 so browser back never lands on a "dead" entry.
  const histDepth = useRef(0);
  const ignorePops = useRef(0);
  const pushHist = () => {
    if (!hist) return;
    try {
      window.history.pushState({ sf: Date.now() }, '');
      histDepth.current += 1;
    } catch {
      /* ignore */
    }
  };
  // jump straight back to `target` entries above the base (one popstate, which we ignore)
  const rewindHist = (target) => {
    if (!hist) return false;
    const n = histDepth.current - target;
    if (n <= 0) return false;
    try {
      ignorePops.current += 1;
      histDepth.current = target;
      window.history.go(-n);
      return true;
    } catch {
      ignorePops.current -= 1;
      return false;
    }
  };
  const replaceHist = () => {
    if (!hist) return;
    try {
      window.history.replaceState({ sf: Date.now() }, '');
    } catch {
      /* ignore */
    }
  };

  const popLocal = useCallback(() => {
    setDir(-1);
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }, []);

  useEffect(() => {
    replaceHist();
    const onPop = () => {
      if (ignorePops.current > 0) {
        ignorePops.current -= 1;
        return;
      }
      histDepth.current = Math.max(0, histDepth.current - 1);
      if (runTopBackHandler()) {
        pushHist(); // a dialog/sheet consumed it; keep our history entry
        return;
      }
      if (guardRef.current && stackRef.current.length > 1) {
        const g = guardRef.current;
        pushHist(); // restore the entry; the guard decides
        g();
        return;
      }
      popLocal();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Android hardware back:
  //  1) close an open dialog/sheet, 2) let a guard (e.g. quiz in progress) decide,
  //  3) go back one screen (a top-level tab goes back to Home),
  //  4) on Home: first press shows a hint, a second press within 2s exits the app.
  const nativeBackRef = useRef(null);
  nativeBackRef.current = () => {
    if (runTopBackHandler()) return;
    const s = stackRef.current;
    if (s.length > 1) {
      if (guardRef.current) {
        guardRef.current();
        return;
      }
      popLocal();
      return;
    }
    const now = Date.now();
    if (now - lastRootBack.current < 2000) {
      import('@capacitor/app').then(({ App }) => App.exitApp()).catch(() => {});
      return;
    }
    lastRootBack.current = now;
    ui?.toast?.(t('pressBackAgain'), 'info');
  };
  useEffect(() => {
    // test hook: simulates the Android back button
    try {
      window.__sfNativeBack = () => nativeBackRef.current?.();
    } catch {
      /* ignore */
    }
    if (!native) return undefined;
    let handle = null;
    let cancelled = false;
    import('@capacitor/app')
      .then(({ App }) => App.addListener('backButton', () => nativeBackRef.current?.()))
      .then((h) => {
        if (cancelled) h?.remove?.();
        else handle = h;
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      handle?.remove?.();
    };
  }, [native]);

  const push = useCallback((name, params) => {
    setDir(1);
    setStack((s) => [...s, entry(name, params)]);
    pushHist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const replace = useCallback((name, params) => {
    setDir(1);
    setStack((s) => [...s.slice(0, -1), entry(name, params)]);
  }, []);

  const back = useCallback(() => {
    if (stackRef.current.length <= 1) return;
    if (native) {
      popLocal();
      return;
    }
    if (hist) {
      try {
        window.history.back();
        return;
      } catch {
        /* fall through */
      }
    }
    popLocal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [popLocal]);

  // pop ignoring guards (used after the user confirms leaving)
  const forceBack = useCallback(() => {
    guardRef.current = null;
    back();
  }, [back]);

  const tab = useCallback((name) => {
    const s = stackRef.current;
    const top = s[s.length - 1];
    if (top.name === name && s.length <= 2) return;
    setDir(0);
    guardRef.current = null;
    if (name === 'home') {
      if (s.length === 2 && TABS.includes(top.name) && hist && histDepth.current === 1) {
        try {
          window.history.back();
          return;
        } catch {
          /* ignore */
        }
      }
      // from a deeper stack: drop every entry we pushed so the next browser back leaves cleanly
      if (!rewindHist(0)) replaceHist();
      setStack([s[0].name === 'home' ? s[0] : entry('home')]);
      return;
    }
    const base = s[0].name === 'home' ? s[0] : entry('home');
    // [home, tab] needs exactly one entry above the base: reuse, rewind or push
    if (histDepth.current > 1) rewindHist(1);
    else if (histDepth.current === 1) replaceHist();
    else pushHist();
    setStack([base, entry(name)]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = useCallback((name = 'home') => {
    setDir(0);
    guardRef.current = null;
    setStack([entry(name)]);
    if (!rewindHist(0)) replaceHist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setGuard = useCallback((fn) => {
    guardRef.current = fn;
  }, []);

  // run `go` (a jump to another screen) unless a guard, e.g. a quiz in progress, asks first and the user stays
  const leave = useCallback((go) => {
    if (guardRef.current && stackRef.current.length > 1) guardRef.current(go);
    else go();
  }, []);

  const top = stack[stack.length - 1];
  const value = { stack, top, dir, push, replace, back, forceBack, tab, reset, setGuard, leave, scrollMem: scrollMem.current, depth: stack.length };
  return <NavCtx.Provider value={value}>{children}</NavCtx.Provider>;
}
