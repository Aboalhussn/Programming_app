import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AppProvider, useApp } from './store.jsx';
import { NavProvider, useNav, TABS } from './components/Nav.jsx';
import { UIProvider } from './components/Overlay.jsx';
import BottomBar from './components/BottomBar.jsx';
import SideNav from './components/SideNav.jsx';
import useIsDesktop from './lib/useIsDesktop.js';
import { BgShapes } from './components/Illustrations.jsx';
import Splash from './screens/Splash.jsx';
import Auth from './screens/Auth.jsx';
import Home from './screens/Home.jsx';
import Paths from './screens/Paths.jsx';
import TrackPath from './screens/TrackPath.jsx';
import Languages from './screens/Languages.jsx';
import Unit from './screens/Unit.jsx';
import Lesson from './screens/Lesson.jsx';
import Quiz from './screens/Quiz.jsx';
import Challenge from './screens/Challenge.jsx';
import Quizzes from './screens/Quizzes.jsx';
import Progress from './screens/Progress.jsx';
import Profile from './screens/Profile.jsx';
import Settings from './screens/Settings.jsx';
import { msUntil, scheduleNative, showWebNotification } from './lib/reminder.js';
import { dateKey } from './lib/dates.js';
import { getJSON, setJSON } from './lib/storage.js';

const SCREENS = { home: Home, paths: Paths, track: TrackPath, languages: Languages, unit: Unit, lesson: Lesson, quiz: Quiz, challenge: Challenge, quizzes: Quizzes, progress: Progress, profile: Profile, settings: Settings };

function useReminder() {
  const { settings, todayXp, t, user } = useApp();
  const [due, setDue] = useState(false);
  const dismissedKey = `sf:u:${user?.id}:remDismissed`;
  useEffect(() => {
    scheduleNative(settings.reminder, settings.reminderTime, t('notifTitle'), t('notifBody'));
  }, [settings.reminder, settings.reminderTime, t]);
  useEffect(() => {
    if (!settings.reminder) {
      setDue(false);
      return undefined;
    }
    const check = () => {
      const goalMet = todayXp >= settings.goal;
      const dismissed = getJSON(dismissedKey, null) === dateKey();
      const passed = msUntil(settings.reminderTime) <= 0;
      setDue(passed && !goalMet && !dismissed);
      return passed && !goalMet;
    };
    check();
    const ms = msUntil(settings.reminderTime);
    if (ms > 0 && ms < 86400000) {
      const id = setTimeout(() => {
        if (check()) showWebNotification(t('notifTitle'), t('notifBody'));
      }, ms + 500);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [settings.reminder, settings.reminderTime, settings.goal, todayXp, dismissedKey, t]);
  const dismiss = () => {
    setJSON(dismissedKey, dateKey());
    setDue(false);
  };
  return { due, dismiss };
}

function Main() {
  const nav = useNav();
  const reminder = useReminder();
  const S = SCREENS[nav.top.name] || Home;
  const isTab = TABS.includes(nav.top.name);
  const desk = useIsDesktop();
  return (
    <>
    {desk && <SideNav />}
    <div className="app-shell">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={nav.top.key}
          className="screen-wrap"
          initial={{ opacity: 0, x: nav.dir === 0 ? 0 : nav.dir * 28, y: nav.dir === 0 ? 8 : 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: nav.dir === 0 ? 0 : nav.dir * -18 }}
          transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <S params={nav.top.params} reminder={reminder} />
        </motion.div>
      </AnimatePresence>
      {isTab && !desk && <BottomBar />}
    </div>
    </>
  );
}

function Shell() {
  const { user } = useApp();
  const [splash, setSplash] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => setSplash(false), 1300);
    return () => clearTimeout(id);
  }, []);
  return (
    <AnimatePresence mode="wait">
      {splash ? (
        <motion.div key="splash" className="app-shell" exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <Splash />
        </motion.div>
      ) : !user ? (
        <motion.div key="auth" className="app-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Auth />
        </motion.div>
      ) : (
        <motion.div key={'main-' + user.id} className="app-root-inner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <NavProvider initial="home">
            <Main />
          </NavProvider>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MotionConfig reducedMotion="user">
        <UIProvider>
          <div className="app-frame">
            <BgShapes />
            <Shell />
          </div>
        </UIProvider>
      </MotionConfig>
    </AppProvider>
  );
}
