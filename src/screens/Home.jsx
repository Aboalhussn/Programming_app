import { motion } from 'framer-motion';
import { ArrowRight, BellRing, Flame, PlayCircle, Sparkles, Trophy, X, Zap } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { Screen } from '../components/UI.jsx';
import Logo from '../components/Logo.jsx';
import Avatar from '../components/Avatar.jsx';
import ProgressRing, { Bar } from '../components/ProgressRing.jsx';
import { LaptopIllustration, PenIllustration, ServerIllustration } from '../components/Illustrations.jsx';
import Icon from '../components/Icon.jsx';
import { PROG_TRACKS, DEVOPS_TRACKS, getTrack, getUnit, trackProgress } from '../lib/tracks.js';
import { sound } from '../lib/sound.js';

const fade = (i) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.04 * i, duration: 0.35 } });

export default function Home({ reminder }) {
  const { t, user, progress, todayXp, streak, settings } = useApp();
  const nav = useNav();
  const goal = settings.goal;
  const goalPct = Math.min(1, todayXp / goal);
  const last = progress.last;
  const lastTrack = last && getTrack(last.trackId);
  // programming card: average over the languages the learner has started
  const progStarted = PROG_TRACKS.map((tr) => trackProgress(tr, progress)).filter((p) => p > 0);
  const progPct = progStarted.length ? progStarted.reduce((a, b) => a + b, 0) / progStarted.length : 0;
  const devStarted = DEVOPS_TRACKS.map((tr) => trackProgress(tr, progress)).filter((p) => p > 0);
  const devPct = devStarted.length ? devStarted.reduce((a, b) => a + b, 0) / devStarted.length : 0;
  const lastUnit = last && getUnit(last.trackId, last.unitId);
  const first = (user?.name || '').split(' ')[0];

  const open = (fn) => () => {
    sound.tap();
    fn();
  };

  return (
    <Screen withBar className="home">
      <header className="home-head">
        <div className="brand">
          <Logo size={40} />
          <div>
            <div className="brand-name sm">
              Skill<span>Forge</span>
            </div>
            <div className="brand-tag">{t('tagline')}</div>
          </div>
        </div>
        <button className="avatar-btn" onClick={open(() => nav.tab('profile'))} aria-label={t('tabProfile')}>
          <Avatar user={user} size={44} />
        </button>
      </header>

      {reminder?.due && (
        <motion.div className="banner" role="status" {...fade(0)}>
          <BellRing size={20} />
          <p>{t('reminderBanner')}</p>
          <button className="icon-btn sm" onClick={reminder.dismiss} aria-label={t('dismiss')}>
            <X size={16} />
          </button>
        </motion.div>
      )}

      <motion.section className="hello" {...fade(1)}>
        <p className="hello-hi">{t('hi', { name: first })}</p>
        <h1 className="display">{t('whatLearn')}</h1>
        <p className="muted">{t('chooseSub')}</p>
      </motion.section>

      <motion.section className="stats-strip card glass" {...fade(2)} aria-label={t('dailyGoal')}>
        <ProgressRing value={goalPct} size={66} stroke={8} label={t('xpOf', { a: todayXp, b: goal })}>
          <Zap size={20} className="c-primary" />
        </ProgressRing>
        <div className="ss-main">
          <div className="label-sm">{t('dailyGoal')}</div>
          <div className="ss-val">{t('xpOf', { a: todayXp, b: goal })}</div>
          <div className="ss-sub">{goalPct >= 1 ? t('goalDone') : t('keepGoing')}</div>
        </div>
        <div className="ss-side">
          <div className="pill streak-pill" title={t('streak')}>
            <Flame size={16} /> <b>{streak}</b>
          </div>
          <div className="pill xp-pill" title={t('totalXp')}>
            <Sparkles size={15} /> <b>{progress.totalXp}</b>
          </div>
        </div>
      </motion.section>

      <motion.button className="track-card card" onClick={open(() => nav.push('track', { trackId: 'uiux' }))} {...fade(3)}>
        <span className="tc-art"><PenIllustration size={92} /></span>
        <div className="tc-body">
          <h2>{t('uiuxCardTitle')}</h2>
          <p>{t('uiuxCardSub')}</p>
          <div className="tc-prog">
            <Bar value={trackProgress(getTrack('uiux'), progress)} />
            <span>{Math.round(trackProgress(getTrack('uiux'), progress) * 100)}%</span>
          </div>
        </div>
        <span className="round-arrow" aria-hidden="true">
          <ArrowRight size={18} className="flip-rtl" />
        </span>
      </motion.button>

      <motion.button className="track-card card prog" onClick={open(() => nav.push('languages'))} {...fade(4)}>
        <span className="tc-art"><LaptopIllustration size={92} /></span>
        <div className="tc-body">
          <h2>{t('progCardTitle')}</h2>
          <p>{t('progCardSub')}</p>
          <div className="tc-prog">
            <Bar value={progPct} color="linear-gradient(90deg,#14B8A6,#22C55E)" />
            <span>{Math.round(progPct * 100)}%</span>
          </div>
        </div>
        <span className="round-arrow" aria-hidden="true">
          <ArrowRight size={18} className="flip-rtl" />
        </span>
      </motion.button>

      <motion.button className="track-card card devops" onClick={open(() => nav.push('languages', { section: 'devops' }))} {...fade(5)}>
        <span className="tc-art"><ServerIllustration size={92} /></span>
        <div className="tc-body">
          <h2>{t('devopsCardTitle')}</h2>
          <p>{t('devopsCardSub')}</p>
          <div className="tc-prog">
            <Bar value={devPct} color="linear-gradient(90deg,#6366F1,#2563EB)" />
            <span>{Math.round(devPct * 100)}%</span>
          </div>
        </div>
        <span className="round-arrow" aria-hidden="true">
          <ArrowRight size={18} className="flip-rtl" />
        </span>
      </motion.button>

      <motion.div className="sec-head" {...fade(6)}>
        <h2>{t('continueTitle')}</h2>
        <button className="link" onClick={open(() => nav.tab('progress'))}>
          {t('seeAll')} <ArrowRight size={14} className="flip-rtl" />
        </button>
      </motion.div>
      <motion.section className="cont-sec" {...fade(7)}>
        {lastUnit ? (
          <button className="continue card" onClick={open(() => nav.push('unit', { trackId: last.trackId, unitId: last.unitId }))}>
            <span className="unit-ic">
              <Icon name={lastUnit.icon} size={24} />
            </span>
            <div className="cont-body">
              <span className="label-sm">{t.x(lastTrack.title)}</span>
              <strong>{t.x(lastUnit.title)}</strong>
              {last.lessonId && <span className="muted sm">{t.x(lastUnit.lessons.find((l) => l.id === last.lessonId)?.title)}</span>}
            </div>
            <span className="btn btn-primary btn-sm">
              <PlayCircle size={16} /> {t('continueBtn')}
            </span>
          </button>
        ) : (
          <div className="continue card empty-cont">
            <span className="unit-ic soft">
              <Trophy size={24} />
            </span>
            <div className="cont-body">
              <strong>{t('keepGoing')}</strong>
              <span className="muted sm">{t('continueEmpty')}</span>
            </div>
          </div>
        )}
      </motion.section>
    </Screen>
  );
}
