import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookMarked, CheckCircle2, ChevronDown, ExternalLink, Lightbulb, ListChecks, Sparkles } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { useUI } from '../components/Overlay.jsx';
import { Screen, TopBar } from '../components/UI.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import { getTrack, getUnit } from '../lib/tracks.js';
import { sound } from '../lib/sound.js';
import { haptic } from '../lib/haptics.js';
import useIsDesktop from '../lib/useIsDesktop.js';

// Desktop: the unit's lessons beside the text, so moving between them needs no trip back
function LessonOutline({ track, unit, current }) {
  const { t, progress } = useApp();
  const nav = useNav();
  return (
    <nav className="lesson-outline" aria-label={t.x(unit.title)}>
      <h2 className="label-sm">{t('tabLessons')}</h2>
      <ol>
        {unit.lessons.map((l, k) => {
          const on = l.id === current.id;
          const done = !!progress.lessons[l.id];
          return (
            <li key={l.id}>
              <button
                className={'lo-item' + (on ? ' on' : '') + (done ? ' done' : '')}
                aria-current={on ? 'page' : undefined}
                onClick={() => {
                  if (on) return;
                  sound.tap();
                  nav.replace('lesson', { trackId: track.id, unitId: unit.id, lessonId: l.id });
                }}
              >
                <span className="lo-n">{done ? <CheckCircle2 size={17} /> : k + 1}</span>
                <span>{t.x(l.title)}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function Lesson({ params }) {
  const { t, progress, completeLesson, setLast } = useApp();
  const nav = useNav();
  const ui = useUI();
  const desk = useIsDesktop();
  const track = getTrack(params.trackId);
  const unit = getUnit(params.trackId, params.unitId);
  const lesson = unit?.lessons.find((l) => l.id === params.lessonId);
  const li = unit ? unit.lessons.indexOf(lesson) : 0;
  const points = (lesson && t.x(lesson.points)) || [];
  const done = !!progress.lessons[lesson?.id];
  const [shown, setShown] = useState(done ? points.length : 1);
  const prevShown = useRef(shown);
  const endRef = useRef(null);
  const scroller = useRef(null);

  useEffect(() => {
    if (lesson) setLast({ trackId: track.id, unitId: unit.id, lessonId: lesson.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id]);

  useEffect(() => {
    const from = prevShown.current;
    prevShown.current = shown;
    if (shown > 1 && scroller.current) {
      const el = scroller.current;
      if (desk) {
        // tall window: bring the first new point into view instead of jumping to the very end
        if (shown > from) requestAnimationFrame(() => el.querySelectorAll('.point')[from]?.scrollIntoView({ block: shown - from > 1 ? 'start' : 'center', behavior: 'smooth' }));
        return;
      }
      requestAnimationFrame(() => el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  if (!lesson) return null;
  const all = shown >= points.length;
  const next = unit.lessons[li + 1];

  const complete = () => {
    const xp = completeLesson(track.id, unit.id, lesson.id);
    sound.complete();
    haptic.success();
    if (xp) ui.toast(t('xpEarned', { n: xp }) + ' · ' + t('completedLesson'));
  };

  return (
    <Screen className="lesson" scrollRef={scroller}>
      <TopBar title={t('lessonOf', { a: li + 1, b: unit.lessons.length })} sub={t.x(unit.title)} />
      <div className="lesson-progress" aria-hidden="true">
        <span style={{ width: `${(Math.min(shown, points.length) / Math.max(1, points.length)) * 100}%` }} />
      </div>
      {desk && <LessonOutline track={track} unit={unit} current={lesson} />}
      <header className="lesson-head">
        <h1 className="display sm">{t.x(lesson.title)}</h1>
        <p className="muted sm">
          <BookMarked size={14} /> {t('minutes', { n: lesson.minutes || 5 })} · {points.length} <ListChecks size={14} />
        </p>
      </header>

      <ol className="points">
        <AnimatePresence initial={false}>
          {points.slice(0, shown).map((p, k) => (
            <motion.li key={k} className="point card" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
              <span className="pt-n">{k + 1}</span>
              <div>
                <span className="label-sm">{t('keyPoint', { n: k + 1 })}</span>
                <p>{p}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      {!all && (
        <div className="pace">
          <button
            className="btn btn-primary btn-lg"
            onClick={() => {
              sound.tap();
              setShown((s) => s + 1);
            }}
          >
            {t('nextPoint')} <ChevronDown size={18} />
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => {
              sound.tap();
              setShown(points.length);
            }}
          >
            {t('allPoints')}
          </button>
        </div>
      )}

      {all && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="lesson-extra" ref={endRef}>
          {lesson.example && (
            <section className="example card">
              <h2>
                <Lightbulb size={18} /> {t('example')}
              </h2>
              <p>{t.x(lesson.example)}</p>
            </section>
          )}
          {lesson.code?.src && (
            <section>
              <h2 className="sec-title">{t('code')}</h2>
              <CodeBlock code={lesson.code.src} lang={lesson.code.lang || 'jsx'} />
            </section>
          )}
          {lesson.sources?.length > 0 && (
            <section className="sources card">
              <h2 className="sec-title">{t('sources')}</h2>
              <ul>
                {lesson.sources.map((s, k) => (
                  <li key={k}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" dir="ltr">
                      <ExternalLink size={14} /> <span>{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="lesson-cta">
            {!done ? (
              <button className="btn btn-success btn-lg btn-block" onClick={complete}>
                <Sparkles size={18} /> {t('markComplete')}
              </button>
            ) : (
              <>
                <div className="done-row">
                  <CheckCircle2 size={20} /> {t('completedLesson')}
                </div>
                {next ? (
                  <button
                    className="btn btn-primary btn-lg btn-block"
                    onClick={() => {
                      sound.tap();
                      nav.replace('lesson', { trackId: track.id, unitId: unit.id, lessonId: next.id });
                    }}
                  >
                    {t('nextLesson')} <ArrowRight size={18} className="flip-rtl" />
                  </button>
                ) : (
                  <button
                    className="btn btn-primary btn-lg btn-block"
                    onClick={() => {
                      sound.tap();
                      nav.replace('quiz', { mode: 'unit', trackId: track.id, unitId: unit.id });
                    }}
                  >
                    {t('startQuiz')} <ArrowRight size={18} className="flip-rtl" />
                  </button>
                )}
              </>
            )}
          </div>
        </motion.div>
      )}
    </Screen>
  );
}
