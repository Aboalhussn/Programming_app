import { motion } from 'framer-motion';
import { ArrowRight, Lock, RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { Empty, Screen } from '../components/UI.jsx';
import Icon from '../components/Icon.jsx';
import { TRACK_LIST, questionsOf, unitStatuses } from '../lib/tracks.js';
import { sound } from '../lib/sound.js';
import useIsDesktop from '../lib/useIsDesktop.js';

export default function Quizzes() {
  const { t, progress } = useApp();
  const nav = useNav();
  const desk = useIsDesktop();
  const anyPassed = Object.values(progress.quiz || {}).some((q) => q.passed);
  const mistakes = (progress.mistakes || []).length;
  const go = (p) => () => {
    sound.tap();
    nav.push('quiz', p);
  };
  const groups = TRACK_LIST.map((tr) => {
    const st = unitStatuses(tr, progress);
    const open = tr.units.filter((u, i) => st[i] !== 'locked' && questionsOf(u).length);
    return (
      <section key={tr.id} className="qgroup">
        <h3 className="label-sm">{t.x(tr.title)}</h3>
        {open.length ? (
          <ul className="qlist">
            {open.map((u) => {
              const q = progress.quiz[u.id];
              return (
                <li key={u.id}>
                  <button className="qrow card" onClick={go({ mode: 'unit', trackId: tr.id, unitId: u.id })}>
                    <span className="unit-ic sm">
                      <Icon name={u.icon} size={20} />
                    </span>
                    <span className="qr-body">
                      <strong>{t.x(u.title)}</strong>
                      <span className="muted sm">
                        {t('qCount', { n: questionsOf(u).length })} · {t.x(tr.levels.find((l) => l.id === u.level)?.title)}
                      </span>
                    </span>
                    {q ? <span className={'tag ' + (q.passed ? 'ok' : 'warn')}>{q.best}%</span> : <span className="tag primary">{t('start')}</span>}
                    <ArrowRight size={16} className="flip-rtl muted" />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <Empty icon={<Sparkles size={24} />} text={t('noUnlocked')} />
        )}
      </section>
    );
  });
  return (
    <Screen withBar className="quizzes">
      <header className="page-head">
        <h1 className="display sm">{t('quizzesTitle')}</h1>
        <p className="muted">{t('quizzesSub')}</p>
      </header>
      <div className="feature-grid">
        <motion.button className={'feature-card mix' + (anyPassed ? '' : ' disabled')} onClick={anyPassed ? go({ mode: 'daily' }) : undefined} aria-disabled={!anyPassed} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <span className="fc-ic">
            <Shuffle size={24} />
          </span>
          <strong>{t('dailyMix')}</strong>
          <span className="fc-sub">{anyPassed ? t('dailyMixSub') : t('needCompleted')}</span>
          {!anyPassed && <Lock size={16} className="fc-lock" />}
        </motion.button>
        <motion.button className={'feature-card review' + (mistakes ? '' : ' disabled')} onClick={mistakes ? go({ mode: 'review' }) : undefined} aria-disabled={!mistakes} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <span className="fc-ic">
            <RotateCcw size={24} />
          </span>
          <strong>{t('reviewMistakes')}</strong>
          <span className="fc-sub">{mistakes ? t('reviewMistakesSub', { n: mistakes }) : t('noMistakes')}</span>
        </motion.button>
      </div>
      <div className="sec-head">
        <h2>{t('unitQuizzes')}</h2>
      </div>
      {desk ? <div className="qgroups">{groups}</div> : groups}
    </Screen>
  );
}
