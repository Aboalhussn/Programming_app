import { motion } from 'framer-motion';
import { BookOpen, Crown, Flame, Footprints, Gem, Image as ImageIcon, Map as MapIcon, Medal, Mountain, Rocket, Sparkles, Star, Trophy, Zap } from 'lucide-react';
import { useApp } from '../store.jsx';
import { Empty, Screen } from '../components/UI.jsx';
import Fold from '../components/Fold.jsx';
import { Bar } from '../components/ProgressRing.jsx';
import { TRACK_LIST, levelProgress, startedTracks, trackProgress, unitStatuses } from '../lib/tracks.js';
import { addDays, dateKey, longestStreak } from '../lib/dates.js';

export function computeBadges(progress, streak) {
  const best = Math.max(streak, longestStreak(progress.xpLog));
  const quizzes = Object.values(progress.quiz || {});
  const levelDone = TRACK_LIST.some((tr) => (tr.levels || []).some((lv) => tr.units.some((u) => u.level === lv.id) && tr.units.filter((u) => u.level === lv.id).every((u) => progress.quiz?.[u.id]?.passed)));
  const summit = TRACK_LIST.some((tr) => tr.units.length && unitStatuses(tr, progress).every((s) => s === 'done'));
  return [
    { id: 'first_lesson', icon: Footprints, on: Object.keys(progress.lessons || {}).length > 0 },
    { id: 'quiz_pass', icon: Trophy, on: quizzes.some((q) => q.passed) },
    { id: 'perfect', icon: Star, on: quizzes.some((q) => q.perfect) },
    { id: 'streak3', icon: Flame, on: best >= 3 },
    { id: 'streak7', icon: Rocket, on: best >= 7 },
    { id: 'xp100', icon: Zap, on: progress.totalXp >= 100 },
    { id: 'xp500', icon: Gem, on: progress.totalXp >= 500 },
    { id: 'designer', icon: ImageIcon, on: Object.keys(progress.challenges || {}).length > 0 },
    { id: 'level', icon: Medal, on: levelDone },
    { id: 'summit', icon: Mountain, on: summit },
  ];
}

export default function Progress() {
  const { t, progress, streak, lang } = useApp();
  const today = new Date();
  const week = [...Array(7)].map((_, i) => {
    const d = addDays(today, i - 6);
    return { d, k: dateKey(d), xp: progress.xpLog?.[dateKey(d)] || 0 };
  });
  const maxXp = Math.max(20, ...week.map((w) => w.xp));
  const fmtDay = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { weekday: 'short' });
  // calendar: 5 weeks ending this week
  const start = addDays(today, -today.getDay() - 28);
  const cal = [...Array(35)].map((_, i) => {
    const d = addDays(start, i);
    return { d, k: dateKey(d), on: (progress.xpLog?.[dateKey(d)] || 0) > 0, future: d > today, today: dateKey(d) === dateKey(today) };
  });
  // Arabic short weekday names are full words ("الأربعاء") and collide on narrow phones: use narrow letters for the calendar header
  const fmtHead = lang === 'ar' ? new Intl.DateTimeFormat('ar', { weekday: 'narrow' }) : fmtDay;
  const wd = [...Array(7)].map((_, i) => fmtHead.format(addDays(start, i)));
  const started = startedTracks(progress);
  const badges = computeBadges(progress, streak);
  const stats = [
    { icon: Sparkles, label: t('totalXp'), v: progress.totalXp },
    { icon: Flame, label: t('streak'), v: streak, warm: true },
    { icon: Crown, label: t('longestStreak'), v: Math.max(streak, longestStreak(progress.xpLog)) },
    { icon: BookOpen, label: t('lessonsDone'), v: Object.keys(progress.lessons || {}).length },
  ];
  return (
    <Screen withBar className="progress">
      <header className="page-head">
        <h1 className="display sm">{t('progressTitle')}</h1>
        <p className="muted">{t('progressSub')}</p>
      </header>
      <div className="stat-grid">
        {stats.map((s, i) => (
          <motion.div key={i} className={'stat card' + (s.warm ? ' warm' : '')} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <s.icon size={20} />
            <b>{s.v}</b>
            <span>{s.label}</span>
          </motion.div>
        ))}
      </div>

      <section className="card chart-card">
        <h2 className="sec-title">{t('xpWeek')}</h2>
        <div className="bars" role="list">
          {week.map((w) => (
            <div key={w.k} className={'bcol' + (w.k === dateKey(today) ? ' today' : '')} role="listitem" aria-label={`${fmtDay.format(w.d)}: ${w.xp} XP`}>
              <span className="bval">{w.xp || ''}</span>
              <div className="btrack">
                <motion.span initial={{ height: 0 }} animate={{ height: `${(w.xp / maxXp) * 100}%` }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }} />
              </div>
              <span className="blabel">{fmtDay.format(w.d)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card cal-card">
        <h2 className="sec-title">
          {t('streakCalendar')}
          <span className="pill streak-pill">
            <Flame size={14} /> {streak}
          </span>
        </h2>
        <div className="cal" role="grid">
          {wd.map((d, i) => (
            <span key={'h' + i} className="cal-h">
              {d}
            </span>
          ))}
          {cal.map((c) => (
            <span key={c.k} className={'cal-d' + (c.on ? ' on' : '') + (c.today ? ' today' : '') + (c.future ? ' future' : '')} title={c.k}>
              {c.on ? <Flame size={13} /> : c.d.getDate()}
            </span>
          ))}
        </div>
      </section>

      <Fold icon={<MapIcon size={19} />} title={t('perTrack')} count={started.length}>
        {!started.length && <Empty icon={<MapIcon size={26} />} text={t('noStarted')} />}
        {started.map((tr) => (
          <div key={tr.id} className="tp">
            <div className="tp-head">
              <strong>{t.x(tr.title)}</strong>
              <span>{Math.round(trackProgress(tr, progress) * 100)}%</span>
            </div>
            <Bar value={trackProgress(tr, progress)} />
            <div className="tp-levels">
              {(tr.levels || []).map((lv) => (
                <div key={lv.id}>
                  <span>{t.x(lv.title)}</span>
                  <Bar value={levelProgress(tr, lv.id, progress)} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </Fold>

      <section className="card">
        <h2 className="sec-title">
          {t('badges')}
          <span className="muted sm">
            {badges.filter((b) => b.on).length}/{badges.length}
          </span>
        </h2>
        <div className="badges">
          {badges.map((b) => (
            <div key={b.id} className={'badge' + (b.on ? ' on' : '')} title={t('b_' + b.id + '_d')}>
              <span className="badge-ic">
                <b.icon size={22} />
              </span>
              <strong>{t('b_' + b.id)}</strong>
              <span>{t('b_' + b.id + '_d')}</span>
            </div>
          ))}
        </div>
      </section>
      <div className="foot-space" />
    </Screen>
  );
}
