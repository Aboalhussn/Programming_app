import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getJSON, setJSON, remove, K } from './lib/storage.js';
import { hashPassword, randomId } from './lib/crypto.js';
import { putImage, deleteImage, deletePrefix } from './lib/db.js';
import { dateKey, computeStreak } from './lib/dates.js';
import { setSoundPrefs } from './lib/sound.js';
import { setHapticsEnabled } from './lib/haptics.js';
import { makeT } from './i18n.js';
import { getTrack, getUnit } from './lib/tracks.js';
import { mergeProgress, saveImages, xpByOf } from './lib/transfer.js';

export const DEFAULT_SETTINGS = {
  lang: 'en',
  theme: 'system',
  reminder: false,
  reminderTime: '19:00',
  goal: 20,
  sound: true,
  volume: 0.7,
  haptics: true,
};
export const emptyProgress = () => ({
  xpLog: {},
  totalXp: 0,
  lessons: {},
  quiz: {},
  challenges: {},
  mistakes: [],
  gallery: [],
  last: null,
  activity: [],
});

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

function detectLang() {
  try {
    return (navigator.language || 'en').toLowerCase().startsWith('ar') ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => getJSON(K.users, []));
  const [uid, setUid] = useState(() => {
    const s = getJSON(K.session, null);
    return s && getJSON(K.users, []).some((u) => u.id === s) ? s : null;
  });
  const [device, setDevice] = useState(() => ({ ...DEFAULT_SETTINGS, lang: detectLang(), ...getJSON(K.device, {}) }));
  const [userSettings, setUserSettings] = useState(() => (uid ? { ...DEFAULT_SETTINGS, ...getJSON(K.settings(uid), {}) } : null));
  const [progress, setProgress] = useState(() => (uid ? { ...emptyProgress(), ...getJSON(K.progress(uid), {}) } : emptyProgress()));
  const user = users.find((u) => u.id === uid) || null;
  const settings = user && userSettings ? userSettings : device;
  const t = useMemo(() => makeT(settings.lang), [settings.lang]);

  // persist
  useEffect(() => setJSON(K.users, users), [users]);
  useEffect(() => {
    if (uid) setJSON(K.progress(uid), progress);
  }, [progress, uid]);
  useEffect(() => {
    if (uid && userSettings) setJSON(K.settings(uid), userSettings);
  }, [userSettings, uid]);
  useEffect(() => setJSON(K.device, device), [device]);

  // theme + language + prefs
  const [systemDark, setSystemDark] = useState(() => {
    try {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    let mq;
    try {
      mq = window.matchMedia('(prefers-color-scheme: dark)');
      const fn = (e) => setSystemDark(e.matches);
      mq.addEventListener?.('change', fn);
      return () => mq.removeEventListener?.('change', fn);
    } catch {
      return undefined;
    }
  }, []);
  const dark = settings.theme === 'dark' || (settings.theme === 'system' && systemDark);
  useEffect(() => {
    const el = document.documentElement;
    el.lang = settings.lang;
    el.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';
    el.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', dark ? '#070F24' : '#EEF4FF'));
  }, [settings.lang, dark]);
  useEffect(() => setSoundPrefs(settings.sound, settings.volume), [settings.sound, settings.volume]);
  useEffect(() => setHapticsEnabled(settings.haptics), [settings.haptics]);

  const loadUser = useCallback((id) => {
    setUid(id);
    setJSON(K.session, id);
    setUserSettings({ ...DEFAULT_SETTINGS, ...getJSON(K.device, {}), ...getJSON(K.settings(id), {}) });
    setProgress({ ...emptyProgress(), ...getJSON(K.progress(id), {}) });
  }, []);

  const register = useCallback(
    async ({ name, username, password }) => {
      const uname = username.trim().toLowerCase();
      if (users.some((u) => u.username === uname)) return { error: 'errUsernameTaken' };
      const salt = randomId(16);
      const hash = await hashPassword(salt, password);
      const id = 'u_' + randomId(6);
      const u = { id, name: name.trim(), username: uname, salt, hash, createdAt: Date.now(), avatar: { type: 'preset', index: Math.floor(Math.random() * 8) } };
      setUsers((list) => [...list, u]);
      setJSON(K.users, [...users, u]);
      setJSON(K.settings(id), { ...device });
      loadUser(id);
      return { ok: true };
    },
    [users, device, loadUser],
  );

  const login = useCallback(
    async (username, password) => {
      const u = users.find((x) => x.username === username.trim().toLowerCase());
      if (!u) return { error: 'errLogin' };
      const h = await hashPassword(u.salt, password);
      if (h !== u.hash) return { error: 'errLogin' };
      loadUser(u.id);
      return { ok: true };
    },
    [users, loadUser],
  );

  const logout = useCallback(() => {
    if (userSettings) setDevice((d) => ({ ...d, lang: userSettings.lang, theme: userSettings.theme }));
    setUid(null);
    remove(K.session);
    setUserSettings(null);
    setProgress(emptyProgress());
  }, [userSettings]);

  const updateUser = useCallback(
    (patch) => {
      if (!uid) return { error: 'x' };
      if (patch.username) {
        const un = patch.username.trim().toLowerCase();
        if (users.some((u) => u.username === un && u.id !== uid)) return { error: 'errUsernameTaken' };
        patch = { ...patch, username: un };
      }
      setUsers((list) => list.map((u) => (u.id === uid ? { ...u, ...patch } : u)));
      return { ok: true };
    },
    [uid, users],
  );

  const setSettings = useCallback(
    (patch) => {
      if (uid) setUserSettings((s) => ({ ...(s || DEFAULT_SETTINGS), ...patch }));
      if ('lang' in patch || 'theme' in patch || !uid) setDevice((d) => ({ ...d, ...patch }));
    },
    [uid],
  );

  // ---- progress actions
  const award = (p, xp, label) => {
    if (!xp) return p;
    const day = dateKey();
    const id = uidRef.current;
    const xpBy = xpByOf(p, id);
    return {
      ...p,
      xpBy: { ...xpBy, [id]: { ...xpBy[id], [day]: (xpBy[id]?.[day] || 0) + xp } },
      totalXp: (p.totalXp || 0) + xp,
      xpLog: { ...p.xpLog, [day]: (p.xpLog?.[day] || 0) + xp },
      activity: [{ ts: Date.now(), xp, label }, ...(p.activity || [])].slice(0, 60),
    };
  };

  const uidRef = useRef(uid);
  uidRef.current = uid;
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const completeLesson = useCallback((trackId, unitId, lessonId) => {
    const p = progressRef.current;
    if (p.lessons[lessonId]) return 0;
    const next = award({ ...p, lessons: { ...p.lessons, [lessonId]: Date.now() } }, 10, { k: 'lesson', trackId, unitId, lessonId });
    progressRef.current = next;
    setProgress(next);
    return 10;
  }, []);

  // every progress write goes through progressRef so back-to-back actions in one tick never drop each other
  const commit = (next) => {
    progressRef.current = next;
    setProgress(next);
  };
  const setLast = useCallback((last) => {
    commit({ ...progressRef.current, last: { ...last, ts: Date.now() } });
  }, []);

  // items: [{t: trackId, u: unitId, i: qIndex, ok: bool}]
  const recordQuiz = useCallback(({ mode, trackId, unitId, items }) => {
    const p = progressRef.current;
    const total = items.length;
    const correct = items.filter((x) => x.ok).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    let xp = 0;
    let next = { ...p };
    let passed = false;
    let perfect = false;
    let firstPass = false;
    // mistakes bookkeeping
    const key = (m) => `${m.t}|${m.u}|${m.i}`;
    const mset = new Map((p.mistakes || []).map((m) => [key(m), m]));
    for (const it of items) {
      if (it.ok) mset.delete(key(it));
      else mset.set(key(it), { t: it.t, u: it.u, i: it.i, ts: Date.now() });
    }
    next.mistakes = [...mset.values()].slice(-200);
    if (mode === 'unit') {
      const prev = p.quiz[unitId] || {};
      passed = pct >= 70;
      perfect = pct === 100;
      firstPass = passed && !prev.passed;
      if (firstPass) xp += 30;
      if (perfect && !prev.perfect) xp += 10;
      next.quiz = {
        ...p.quiz,
        [unitId]: { best: Math.max(prev.best || 0, pct), passed: prev.passed || passed, perfect: prev.perfect || perfect, attempts: (prev.attempts || 0) + 1 },
      };
      next = award(next, xp, { k: 'quiz', trackId, unitId, pct });
    } else {
      xp = correct * 2;
      passed = pct >= 70;
      perfect = pct === 100;
      next = award(next, xp, { k: mode, pct });
    }
    progressRef.current = next;
    setProgress(next);
    return { xp, pct, correct, total, passed, perfect, firstPass };
  }, []);

  const submitChallenge = useCallback(
    async (trackId, unitId, blob) => {
      const unit = getUnit(trackId, unitId);
      const key = `${uid}:g:${unitId}:${Date.now()}`;
      await putImage(key, blob);
      const p = progressRef.current;
      const first = !p.challenges[unitId];
      const xp = first ? unit?.challenge?.xp || 50 : 0;
      let next = {
        ...p,
        challenges: { ...p.challenges, [unitId]: { ts: Date.now(), key } },
        gallery: [{ id: key, key, trackId, unitId, ts: Date.now() }, ...(p.gallery || [])],
      };
      next = award(next, xp, { k: 'challenge', trackId, unitId });
      progressRef.current = next;
      setProgress(next);
      return xp;
    },
    [uid],
  );

  const deleteGalleryItem = useCallback(async (key) => {
    await deleteImage(key);
    const p = progressRef.current;
    commit({ ...p, gallery: (p.gallery || []).filter((g) => g.key !== key) });
  }, []);

  // add the progress from a file made on another device (nothing already here is lost)
  const importProgress = useCallback(
    async (data) => {
      await saveImages(mergeProgress(progressRef.current, data, uid).images);
      commit(mergeProgress(progressRef.current, data, uid).progress);
    },
    [uid],
  );

  const resetProgress = useCallback(async () => {
    if (!uid) return;
    await deletePrefix(`${uid}:g:`);
    const e = emptyProgress();
    progressRef.current = e;
    setProgress(e);
  }, [uid]);

  const setAvatarPhoto = useCallback(
    async (blob) => {
      const key = `${uid}:avatar:${Date.now()}`;
      await putImage(key, blob);
      const old = users.find((u) => u.id === uid)?.avatar;
      if (old?.type === 'photo' && old.key) deleteImage(old.key);
      setUsers((list) => list.map((u) => (u.id === uid ? { ...u, avatar: { type: 'photo', key } } : u)));
    },
    [uid, users],
  );
  const setAvatarPreset = useCallback(
    (index) => {
      const old = users.find((u) => u.id === uid)?.avatar;
      if (old?.type === 'photo' && old.key) deleteImage(old.key);
      setUsers((list) => list.map((u) => (u.id === uid ? { ...u, avatar: { type: 'preset', index } } : u)));
    },
    [uid, users],
  );

  const today = dateKey();
  const todayXp = progress.xpLog?.[today] || 0;
  const streak = computeStreak(progress.xpLog);

  const value = {
    t,
    lang: settings.lang,
    dark,
    users,
    user,
    settings,
    progress,
    todayXp,
    streak,
    register,
    login,
    logout,
    loadUser,
    updateUser,
    setSettings,
    completeLesson,
    setLast,
    recordQuiz,
    submitChallenge,
    deleteGalleryItem,
    resetProgress,
    importProgress,
    setAvatarPhoto,
    setAvatarPreset,
    getTrack,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
