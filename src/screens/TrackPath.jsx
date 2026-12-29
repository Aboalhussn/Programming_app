import { useEffect, useRef, useState } from 'react';
import LangLogo, { hasLogo } from '../components/LangLogo.jsx';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Check, CheckCircle2, CircleHelp, Clock, Layers, Lock, Play, Target } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { useUI } from '../components/Overlay.jsx';
import { Screen, TopBar } from '../components/UI.jsx';
import { Bar } from '../components/ProgressRing.jsx';
import Icon from '../components/Icon.jsx';
import { LaptopIllustration, PenIllustration } from '../components/Illustrations.jsx';
import { getTrack, langOf, questionsOf, trackProgress, unitStatuses } from '../lib/tracks.js';
import { sound } from '../lib/sound.js';
import { haptic } from '../lib/haptics.js';
import useIsDesktop from '../lib/useIsDesktop.js';

const TABS = [
  { id: 'path', icon: Layers, label: 'tabPath' },
  { id: 'projects', icon: Briefcase, label: 'tabProjects' },
  { id: 'quizzes', icon: CircleHelp, label: 'tabQuizzes' },
];

function StatusPill({ s, t }) {
  if (s === 'done')
    return (
      <span className="tag ok">
        {t('completed')} <Check size={13} strokeWidth={3} />
      </span>
    );
  if (s === 'locked') return <span className="tag muted-tag">{t('locked')}</span>;
  return <span className="tag primary">{t('start')}</span>;
}

export default function TrackPath({ params }) {
  const { t, progress } = useApp();
  const nav = useNav();
  const ui = useUI();
  const desk = useIsDesktop();
  const track = getTrack(params.trackId);
  const statuses = unitStatuses(track, progress);
  const [memKey] = useState(nav.top.key + ':tab');
  const [tab, setTab] = useState(nav.scrollMem[memKey] || 'path');
  const currentRef = useRef(null);
  const scroller = useRef(null);
  const pct = trackProgress(track, progress);
  const doneCount = statuses.filter((s) => s === 'done').length;

  useEffect(() => {
    nav.scrollMem[memKey] = tab;
  }, [tab, memKey, nav.scrollMem]);
  useEffect(() => {
    const el = scroller.current;
    const c = currentRef.current;
    if (!el || !c || nav.scrollMem[memKey.slice(0, -4)]) return;
    const top = c.getBoundingClientRect().top - el.getBoundingClientRect().top;
    if (top > el.clientHeight * 0.75) el.scrollTop = top - el.clientHeight * 0.35;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!track) return null;
  const currentUnit = track.units[statuses.indexOf('current')];

  const guard = (s, fn) => {
    if (s === 'locked') {
      haptic.error();
      ui.toast(t('unitLockedMsg'), 'info');
      return;
    }
    sound.tap();
    haptic.light();
    fn();
  };

  const unitMinutes = (u) => (u.lessons || []).reduce((a, l) => a + (l.minutes || 5), 0);

  return (
    <Screen className="track" scrollRef={scroller}>
      <TopBar transparent />
      <motion.header className="track-hero card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="th-main">
          <span className="chip chip-primary">{t.x(track.title)}</span>
          <h1 className="display sm">{t('fromBeginnerPro')}</h1>
          <p className="muted">{t.x(track.subtitle)}</p>
        </div>
        <span className="th-art">{track.id === 'uiux' ? <PenIllustration size={84} /> : hasLogo(track.id) ? <span className="th-logo"><LangLogo lang={langOf(track.id)} size={56} /></span> : <LaptopIllustration size={84} />}</span>
        <div className="th-prog">
          <Bar value={pct} />
          <span>
            {doneCount}/{track.units.length} · {Math.round(pct * 100)}%
          </span>
        </div>
        {desk && currentUnit && (
          <button className="btn btn-primary btn-block th-cta" onClick={() => (sound.tap(), nav.push('unit', { trackId: track.id, unitId: currentUnit.id }))}>
            <Play size={16} fill="currentColor" className="flip-rtl" /> {pct > 0 ? t('continue') : t('start')}
          </button>
        )}
      </motion.header>

      <div className="seg track-tabs" role="tablist">
        {TABS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            className={tab === x.id ? 'on' : ''}
            onClick={() => {
              sound.tap();
              setTab(x.id);
            }}
          >
            <x.icon size={16} /> <span>{t(x.label)}</span>
          </button>
        ))}
      </div>

      {tab === 'path' &&
        (track.levels || []).map((lv) => {
          const units = track.units.filter((u) => u.level === lv.id);
          if (!units.length) return null;
          const lvDone = units.filter((u) => statuses[track.units.indexOf(u)] === 'done').length;
          return (
            <section key={lv.id} className="level">
              <div className="level-head">
                <h2>{t.x(lv.title)}</h2>
                <span className="muted sm">
                  {lvDone}/{units.length}
                </span>
              </div>
              <ol className="timeline">
                {units.map((u) => {
                  const i = track.units.indexOf(u);
                  const s = statuses[i];
                  return (
                    <li key={u.id} className={'tl-item tl-' + s} ref={s === 'current' ? currentRef : undefined}>
                      <span className="tl-dot" aria-hidden="true">
                        {s === 'done' ? <Check size={15} strokeWidth={3} /> : s === 'locked' ? <Lock size={13} /> : <Play size={13} fill="currentColor" />}
                      </span>
                      <button
                        className={'unit-card card' + (s === 'current' ? ' is-current' : '') + (s === 'locked' ? ' is-locked' : '')}
                        onClick={() => guard(s, () => nav.push('unit', { trackId: track.id, unitId: u.id }))}
                        aria-label={`${t('levelUnit', { n: i + 1 })}: ${t.x(u.title)} — ${s === 'done' ? t('completed') : s === 'locked' ? t('locked') : t('start')}`}
                      >
                        <span className="uc-ic">
                          <Icon name={u.icon} size={22} />
                        </span>
                        <span className="uc-body">
                          <span className="uc-n">{t('levelUnit', { n: i + 1 })}</span>
                          <strong>{t.x(u.title)}</strong>
                          <span className="uc-desc">{t.x(u.desc)}</span>
                          <span className="uc-meta">
                            <span>
                              <BookOpen size={13} /> {t('lessonsCount', { n: u.lessons.length })}
                            </span>
                            <span>
                              <Clock size={13} /> {t('minutes', { n: unitMinutes(u) })}
                            </span>
                            <StatusPill s={s} t={t} />
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}

      {tab === 'projects' && (
        <ul className="plain-list">
          {track.units
            .filter((u) => u.challenge)
            .map((u) => {
              const i = track.units.indexOf(u);
              const s = statuses[i];
              const done = progress.challenges?.[u.id];
              return (
                <li key={u.id}>
                  <button className={'proj-card card' + (s === 'locked' ? ' is-locked' : '')} onClick={() => guard(s, () => nav.push('challenge', { trackId: track.id, unitId: u.id }))}>
                    <span className="uc-ic soft">{s === 'locked' ? <Lock size={18} /> : done ? <CheckCircle2 size={20} /> : <Target size={20} />}</span>
                    <span className="uc-body">
                      <span className="uc-n">
                        {t('levelUnit', { n: i + 1 })} · {u.challenge.kind === 'code' ? t('codeChallenge') : t('designChallenge')}
                      </span>
                      <strong>{t.x(u.title)}</strong>
                      <span className="uc-desc">{t.x(u.challenge.brief)}</span>
                    </span>
                    {done ? <span className="tag ok">{t('challengeDone')}</span> : s === 'locked' ? <span className="tag muted-tag">{t('locked')}</span> : <span className="xp-tag">+{u.challenge.xp || 50}</span>}
                  </button>
                </li>
              );
            })}
        </ul>
      )}

      {tab === 'quizzes' && (
        <ul className="plain-list">
          {track.units.map((u, i) => {
            const s = statuses[i];
            const q = progress.quiz?.[u.id];
            return (
              <li key={u.id}>
                <button className={'qrow card' + (s === 'locked' ? ' is-locked' : '')} onClick={() => guard(s, () => nav.push('quiz', { mode: 'unit', trackId: track.id, unitId: u.id }))}>
                  <span className="uc-ic sm">{s === 'locked' ? <Lock size={18} /> : <Icon name={u.icon} size={20} />}</span>
                  <span className="qr-body">
                    <strong>{t.x(u.title)}</strong>
                    <span className="muted sm">
                      {t('qCount', { n: questionsOf(u).length })} · {t.x(track.levels.find((l) => l.id === u.level)?.title)}
                    </span>
                  </span>
                  {s === 'locked' ? <span className="tag muted-tag">{t('locked')}</span> : q ? <span className={'tag ' + (q.passed ? 'ok' : 'warn')}>{q.best}%</span> : <span className="tag primary">{t('start')}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Screen>
  );
}
