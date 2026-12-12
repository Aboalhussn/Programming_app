import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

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
  const hist = canUseHistory();

  const pushHist = () => {
    if (!hist) return;
    try {
      window.history.pushState({ sf: Date.now() }, '');
    } catch {
      /* ignore */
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
      if (s.length === 2 && TABS.includes(top.name) && hist) {
        try {
          window.history.back();
          return;
        } catch {
          /* ignore */
        }
      }
      setStack([s[0].name === 'home' ? s[0] : entry('home')]);
      replaceHist();
      return;
    }
    const base = s[0].name === 'home' ? s[0] : entry('home');
    if (s.length === 2 && TABS.includes(top.name)) replaceHist();
    else pushHist();
    setStack([base, entry(name)]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = useCallback((name = 'home') => {
    setDir(0);
    guardRef.current = null;
    setStack([entry(name)]);
    replaceHist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setGuard = useCallback((fn) => {
    guardRef.current = fn;
  }, []);

  const top = stack[stack.length - 1];
  const value = { stack, top, dir, push, replace, back, forceBack, tab, reset, setGuard, scrollMem: scrollMem.current, depth: stack.length };
  return <NavCtx.Provider value={value}>{children}</NavCtx.Provider>;
}
