import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2, Circle, Clock, ClipboardCheck, ImagePlus, ListChecks, PlayCircle, Sparkles, Target, Trophy, Video } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { Empty, Screen, TopBar } from '../components/UI.jsx';
import { Bar } from '../components/ProgressRing.jsx';
import Icon from '../components/Icon.jsx';
import VideoCard from '../components/VideoCard.jsx';
import { useImageURL } from '../components/Avatar.jsx';
import { getTrack, getUnit, questionsOf, unitProgress } from '../lib/tracks.js';
import { sound } from '../lib/sound.js';
import useIsDesktop from '../lib/useIsDesktop.js';

const TABS = [
  { id: 'lessons', icon: BookOpen, label: 'tabLessons' },
  { id: 'videos', icon: Video, label: 'tabVideos' },
  { id: 'quiz', icon: ListChecks, label: 'tabQuiz' },
  { id: 'challenge', icon: Target, label: 'tabChallenge' },
];

export default function Unit({ params }) {
  const { t, progress, setLast } = useApp();
  const nav = useNav();
  const desk = useIsDesktop();
  const track = getTrack(params.trackId);
  const unit = getUnit(params.trackId, params.unitId);
  const [memKey] = useState(nav.top.key + ':tab');
  const [tab, setTab] = useState(nav.scrollMem[memKey] || params.tab || 'lessons');
  useEffect(() => {
    nav.scrollMem[memKey] = tab;
  }, [tab, memKey, nav.scrollMem]);
  useEffect(() => {
    if (unit) setLast({ trackId: track.id, unitId: unit.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit?.id]);
  if (!unit) return null;
  const i = track.units.indexOf(unit);
  const level = track.levels.find((l) => l.id === unit.level);
  const qBest = progress.quiz[unit.id];
  const ch = progress.challenges[unit.id];
  const lessonsDone = unit.lessons.filter((l) => progress.lessons[l.id]).length;

  const lessons = (
    <ol className="lesson-list">
      {unit.lessons.map((l, k) => {
        const done = !!progress.lessons[l.id];
        return (
          <li key={l.id}>
            <button
              className={'lesson-item card' + (done ? ' done' : '')}
              onClick={() => {
                sound.tap();
                nav.push('lesson', { trackId: track.id, unitId: unit.id, lessonId: l.id });
              }}
            >
              <span className="li-num">{done ? <CheckCircle2 size={22} /> : k + 1}</span>
              <span className="li-body">
                <strong>{t.x(l.title)}</strong>
                <span className="muted sm">
                  <Clock size={13} /> {t('minutes', { n: l.minutes || 5 })}
                </span>
              </span>
              {done ? <span className="tag ok">{t('completed')}</span> : <span className="tag primary">{t('start')}</span>}
            </button>
          </li>
        );
      })}
    </ol>
  );
  const videos = (unit.videos || []).length ? (
    <div className="video-list">
      {unit.videos.map((v, k) => (
        <VideoCard key={v.id + k} video={v} index={k} />
      ))}
    </div>
  ) : (
    <Empty icon={<PlayCircle size={28} />} text={t('noVideos')} />
  );
  const quiz = (
    <div className="quiz-intro card">
      <div className="qi-badge">
        <Sparkles size={28} />
      </div>
      <h2>{t('tabQuiz')}</h2>
      <p className="muted">{t('quizIntro', { n: questionsOf(unit).length })}</p>
      {qBest && (
        <p className={'tag ' + (qBest.passed ? 'ok' : 'warn')}>
          {t('bestScore', { n: qBest.best })}
        </p>
      )}
      <button
        className="btn btn-primary btn-lg btn-block"
        disabled={!questionsOf(unit).length}
        onClick={() => {
          sound.tap();
          nav.push('quiz', { mode: 'unit', trackId: track.id, unitId: unit.id });
        }}
      >
        {qBest ? t('retakeQuiz') : t('startQuiz')} <ArrowRight size={18} className="flip-rtl" />
      </button>
    </div>
  );
  const challenge = unit.challenge && <ChallengePreview track={track} unit={unit} done={ch} />;

  return (
    <Screen className="unit">
      <TopBar transparent title={t('levelUnit', { n: i + 1 })} />
      <motion.header className="unit-hero card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="uh-top">
          <span className="unit-ic lg">
            <Icon name={unit.icon} size={30} />
          </span>
          <div>
            <span className="chip">{t.x(level?.title)}</span>
            <h1>{t.x(unit.title)}</h1>
          </div>
        </div>
        <p className="muted">{t.x(unit.desc)}</p>
        <div className="uh-prog">
          <Bar value={unitProgress(unit, progress)} />
          <span>{Math.round(unitProgress(unit, progress) * 100)}%</span>
        </div>
        <div className="uh-meta">
          <span>
            <BookOpen size={14} /> {lessonsDone}/{unit.lessons.length}
          </span>
          <span>
            <Video size={14} /> {(unit.videos || []).length}
          </span>
          <span>
            <Trophy size={14} /> {qBest ? qBest.best + '%' : '—'}
          </span>
          <span>
            <Target size={14} /> {ch ? t('challengeDone') : '—'}
          </span>
        </div>
      </motion.header>

      {desk ? (
        <div className="unit-cols">
          <div className="uc-main">
            <section aria-labelledby="u-lessons">
              <h2 className="desk-group" id="u-lessons">{t('tabLessons')}</h2>
              {lessons}
            </section>
            <section aria-labelledby="u-videos">
              <h2 className="desk-group" id="u-videos">{t('tabVideos')}</h2>
              {videos}
            </section>
          </div>
          <div className="uc-side">
            {quiz}
            {challenge}
          </div>
        </div>
      ) : (
        <>
          <div className="tabs" role="tablist" aria-label={t.x(unit.title)}>
            {TABS.map((x) => {
              const I = x.icon;
              const on = tab === x.id;
              return (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={on}
                  className={on ? 'on' : ''}
                  onClick={() => {
                    sound.tap();
                    setTab(x.id);
                  }}
                >
                  {on && <motion.span layoutId="unit-tab" className="tab-ind" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                  <I size={16} />
                  <span>{t(x.label)}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.section key={tab} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} className="tabpanel">
              {tab === 'lessons' && lessons}
              {tab === 'videos' && videos}
              {tab === 'quiz' && quiz}
              {tab === 'challenge' && challenge}
            </motion.section>
          </AnimatePresence>
        </>
      )}
    </Screen>
  );
}

function ChallengePreview({ track, unit, done }) {
  const { t } = useApp();
  const nav = useNav();
  const url = useImageURL(done?.key);
  const c = unit.challenge;
  return (
    <div className="ch-preview card">
      <div className="chp-head">
        <span className="unit-ic soft">{c.kind === 'code' ? <Icon name="Code2" size={22} /> : <ImagePlus size={22} />}</span>
        <div>
          <span className="label-sm">{c.kind === 'code' ? t('codeChallenge') : t('designChallenge')}</span>
          <strong className="xp-tag">+{c.xp || 50} XP</strong>
        </div>
      </div>
      <p className="chp-brief">{t.x(c.brief)}</p>
      <ul className="chp-list">
        {(t.x(c.checklist) || []).slice(0, 3).map((x, k) => (
          <li key={k}>
            {done ? <CheckCircle2 size={16} className="c-ok" /> : <Circle size={16} />} {x}
          </li>
        ))}
      </ul>
      {url && <img className="chp-img" src={url} alt="" />}
      <button
        className="btn btn-primary btn-lg btn-block"
        onClick={() => {
          sound.tap();
          nav.push('challenge', { trackId: track.id, unitId: unit.id });
        }}
      >
        <ClipboardCheck size={18} /> {done ? t('changeImage') : t('start')}
      </button>
    </div>
  );
}
