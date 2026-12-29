import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, Reorder, motion, useDragControls } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUp, Check, CheckCircle2, GripVertical, RotateCcw, Sparkles, X, XCircle } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { useUI } from '../components/Overlay.jsx';
import { Empty } from '../components/UI.jsx';
import { Confetti, TrophyIllustration } from '../components/Illustrations.jsx';
import { TRACK_LIST, getTrack, getUnit, questionsOf } from '../lib/tracks.js';
import { sound } from '../lib/sound.js';
import { haptic } from '../lib/haptics.js';
import useIsDesktop from '../lib/useIsDesktop.js';

function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function buildSession(params, progress) {
  if (params.mode === 'unit') {
    const unit = getUnit(params.trackId, params.unitId);
    return questionsOf(unit).map((q, i) => ({ t: params.trackId, u: params.unitId, i, q }));
  }
  if (params.mode === 'review') {
    return (progress.mistakes || [])
      .map((m) => ({ ...m, q: questionsOf(getUnit(m.t, m.u))[m.i] }))
      .filter((x) => x.q)
      .slice(-10)
      .reverse();
  }
  // daily mix
  const pool = [];
  TRACK_LIST.forEach((tr) => tr.units.forEach((u) => progress.quiz?.[u.id]?.passed && questionsOf(u).forEach((q, i) => pool.push({ t: tr.id, u: u.id, i, q }))));
  return shuffle(pool).slice(0, 8);
}

const isCodeLike = (v) => typeof v === 'string' || Array.isArray(v);

function initialAnswer(q, tx) {
  if (q.type === 'order') {
    const n = (tx(q.items) || []).length;
    let o = shuffle([...Array(n).keys()]);
    let guard = 0;
    while (n > 1 && o.every((v, i) => v === i) && guard++ < 10) o = shuffle(o);
    // never start already solved (for 2 items a reshuffle can keep the order; rotate as a last resort)
    if (n > 1 && o.every((v, i) => v === i)) o = [...o.slice(1), o[0]];
    return o;
  }
  return null;
}
function checkAnswer(q, a) {
  if (q.type === 'order') return Array.isArray(a) && a.every((v, i) => v === i);
  if (q.type === 'tf') return a === !!q.answer;
  return a === q.answer;
}
function correctText(q, t) {
  switch (q.type) {
    case 'mcq':
      return t.x(q.options)?.[q.answer];
    case 'fill':
      return t.x(q.options)?.[q.answer];
    case 'tf':
      return q.answer ? t('true') : t('false');
    case 'order':
      return (t.x(q.items) || []).join('  →  ');
    case 'bug':
      return `#${q.answer + 1}  ${(t.x(q.lines) || [])[q.answer] || ''}`;
    default:
      return '';
  }
}

// answers that are code (language-neutral arrays/strings) render in monospace LTR; prose keeps the UI font
function isCodeAnswer(q) {
  if (q.type === 'mcq') return Array.isArray(q.options);
  if (q.type === 'fill') return Array.isArray(q.options) || isCodeLike(q.template);
  if (q.type === 'order') return Array.isArray(q.items);
  if (q.type === 'bug') return Array.isArray(q.lines);
  return false;
}

/* ---------- question type views ---------- */
function MCQ({ q, answer, setAnswer, locked }) {
  const { t } = useApp();
  const desk = useIsDesktop();
  const opts = t.x(q.options) || [];
  const neutral = Array.isArray(q.options);
  return (
    <div className="opts" role="radiogroup">
      {opts.map((o, k) => {
        const state = locked ? (k === q.answer ? ' right' : k === answer ? ' wrong' : '') : '';
        return (
          <button key={k} role="radio" aria-checked={answer === k} disabled={locked} className={'opt' + (answer === k ? ' sel' : '') + state} onClick={() => setAnswer(k)}>
            <span className="opt-k">{desk ? k + 1 : String.fromCharCode(65 + k)}</span>
            <span className={'opt-t' + (neutral ? ' mono-ish' : '')} dir={neutral || !/[\u0600-\u06FF]/.test(o) ? 'auto' : undefined}>
              {o}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function TF({ q, answer, setAnswer, locked }) {
  const { t } = useApp();
  return (
    <div className="tf" role="radiogroup">
      {[true, false].map((v) => {
        const state = locked ? (v === !!q.answer ? ' right' : v === answer ? ' wrong' : '') : '';
        return (
          <button key={String(v)} role="radio" aria-checked={answer === v} disabled={locked} className={'tf-btn' + (answer === v ? ' sel' : '') + state} onClick={() => setAnswer(v)}>
            {v ? <Check size={26} /> : <X size={26} />}
            <span>{v ? t('true') : t('false')}</span>
          </button>
        );
      })}
    </div>
  );
}

function Fill({ q, answer, setAnswer, locked }) {
  const { t } = useApp();
  const code = isCodeLike(q.template);
  const tpl = String(t.x(q.template) || '');
  const parts = tpl.split(/_{3,}/);
  const opts = t.x(q.options) || [];
  const neutralOpts = Array.isArray(q.options);
  const filled = answer != null ? opts[answer] : null;
  const blank = (
    <span className={'blank' + (filled != null ? ' filled' : '') + (locked ? (answer === q.answer ? ' right' : ' wrong') : '')}>{filled ?? '      '}</span>
  );
  return (
    <>
      <div className={'fill-tpl' + (code ? ' code-tpl' : '')} dir={code ? 'ltr' : undefined}>
        {parts.map((p, k) => (
          <span key={k}>
            {p}
            {k < parts.length - 1 && blank}
          </span>
        ))}
      </div>
      <div className="label-sm center">{t('chooseWord')}</div>
      <div className="chips">
        {opts.map((o, k) => (
          <button
            key={k}
            disabled={locked}
            className={'chip-opt' + (answer === k ? ' sel' : '') + (locked && k === q.answer ? ' right' : '') + (neutralOpts || code ? ' mono' : '')}
            dir={neutralOpts || code ? 'ltr' : undefined}
            onClick={() => setAnswer(answer === k ? null : k)}
          >
            {o}
          </button>
        ))}
      </div>
    </>
  );
}

function OrderItem({ value, label, index, count, move, locked, mono }) {
  const controls = useDragControls();
  const { t } = useApp();
  return (
    <Reorder.Item value={value} dragListener={false} dragControls={controls} className={'ord-item' + (locked ? (value === index ? ' right' : ' wrong') : '')} whileDrag={{ scale: 1.03, boxShadow: '0 14px 30px rgba(29,92,245,.25)' }}>
      <span
        className="ord-handle"
        onPointerDown={(e) => {
          if (!locked) controls.start(e);
        }}
        style={{ touchAction: 'none' }}
        aria-hidden="true"
      >
        <GripVertical size={20} />
      </span>
      <span className="ord-n">{index + 1}</span>
      <span className={'ord-t' + (mono ? ' mono' : '')} dir={mono ? 'ltr' : undefined}>
        {label}
      </span>
      <span className="ord-btns">
        <button className="icon-btn sm" disabled={locked || index === 0} onClick={() => move(index, -1)} aria-label={t('moveUp') + ': ' + label}>
          <ArrowUp size={16} />
        </button>
        <button className="icon-btn sm" disabled={locked || index === count - 1} onClick={() => move(index, 1)} aria-label={t('moveDown') + ': ' + label}>
          <ArrowDown size={16} />
        </button>
      </span>
    </Reorder.Item>
  );
}

function Order({ q, answer, setAnswer, locked }) {
  const { t } = useApp();
  const items = t.x(q.items) || [];
  const order = answer || [];
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= order.length) return;
    const n = [...order];
    [n[i], n[j]] = [n[j], n[i]];
    sound.tap();
    setAnswer(n);
  };
  return (
    <>
      <p className="hint">{t('dragHint')}</p>
      <Reorder.Group axis="y" values={order} onReorder={(v) => !locked && setAnswer(v)} className="ord-list" as="ol">
        {order.map((v, i) => (
          <OrderItem key={v} value={v} label={items[v]} index={i} count={order.length} move={move} locked={locked} mono={Array.isArray(q.items)} />
        ))}
      </Reorder.Group>
    </>
  );
}

function Bug({ q, answer, setAnswer, locked }) {
  const { t } = useApp();
  const lines = t.x(q.lines) || [];
  const code = Array.isArray(q.lines);
  return (
    <>
      <p className="hint">{t('tapLine')}</p>
      <div className={'bug-code' + (code ? ' is-code' : '')} dir={code ? 'ltr' : undefined} role="radiogroup">
        {lines.map((l, k) => {
          const state = locked ? (k === q.answer ? ' right' : k === answer ? ' wrong' : '') : '';
          return (
            <button key={k} role="radio" aria-checked={answer === k} disabled={locked} className={'bug-line' + (answer === k ? ' sel' : '') + state} onClick={() => setAnswer(k)}>
              {code ? <span className="ln">{k + 1}</span> : <span className="ln-dot" aria-hidden="true" />}
              <code>{l || ' '}</code>
            </button>
          );
        })}
      </div>
    </>
  );
}

const VIEWS = { mcq: MCQ, tf: TF, fill: Fill, order: Order, bug: Bug };

export default function Quiz({ params }) {
  const app = useApp();
  const { t, progress, recordQuiz } = app;
  const nav = useNav();
  const ui = useUI();
  const desk = useIsDesktop();
  const [seed, setSeed] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const session = useMemo(() => buildSession(params, progress), [seed]);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState(() => (session[0] ? initialAnswer(session[0].q, t.x) : null));
  const [phase, setPhase] = useState('answer');
  const [items, setItems] = useState([]);
  const [result, setResult] = useState(null);
  const cur = session[idx];
  const unit = params.mode === 'unit' ? getUnit(params.trackId, params.unitId) : null;
  const title = unit ? t.x(unit.title) : params.mode === 'review' ? t('reviewMistakes') : t('dailyMix');

  // `go`: where to jump after leaving (sidebar); without it we just step back
  const confirmQuit = useCallback(async (go) => {
    const exit = typeof go === 'function' ? go : nav.forceBack;
    if (phase === 'results' || (idx === 0 && phase === 'answer' && answer == null)) {
      exit();
      return;
    }
    const ok = await ui.confirm({ title: t('quitQuiz'), message: t('quitQuizMsg'), confirmLabel: t('quit'), cancelLabel: t('keepPlaying'), danger: true });
    if (ok) exit();
  }, [phase, idx, answer, nav, ui, t]);

  useEffect(() => {
    if (phase !== 'results') nav.setGuard(confirmQuit);
    else nav.setGuard(null);
    return () => nav.setGuard(null);
  }, [confirmQuit, phase, nav]);

  // Desktop keyboard: 1-9 choose an answer, Enter checks / continues
  const keyRef = useRef(null);
  useEffect(() => {
    if (!desk) return undefined;
    const onKey = (e) => keyRef.current?.(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [desk]);

  if (!session.length) {
    return (
      <main className="screen quiz">
        <div className="quiz-top">
          <button className="icon-btn glass" onClick={() => nav.forceBack()} aria-label={t('close')}>
            <X size={20} />
          </button>
        </div>
        <Empty icon={<Sparkles size={28} />} title={title} text={params.mode === 'review' ? t('noMistakes') : t('needCompleted')} />
      </main>
    );
  }

  const answered = cur && (cur.q.type === 'order' ? true : answer != null);

  const check = () => {
    const ok = checkAnswer(cur.q, answer);
    setItems((a) => [...a, { t: cur.t, u: cur.u, i: cur.i, ok }]);
    setPhase('feedback');
    if (ok) {
      sound.correct();
      haptic.success();
    } else {
      sound.wrong();
      haptic.error();
    }
  };

  const next = () => {
    sound.tap();
    if (idx + 1 < session.length) {
      const n = idx + 1;
      setIdx(n);
      setAnswer(initialAnswer(session[n].q, t.x));
      setPhase('answer');
    } else {
      const r = recordQuiz({ mode: params.mode, trackId: params.trackId, unitId: params.unitId, items });
      setResult(r);
      setPhase('results');
      if (r.passed) sound.complete();
    }
  };

  const retry = () => {
    sound.tap();
    setSeed((s) => s + 1);
    setIdx(0);
    setItems([]);
    setResult(null);
    setPhase('answer');
    setAnswer(null);
  };
  // after retry the session changes; reset answer for first question
  useEffect(() => {
    if (session[0]) setAnswer(initialAnswer(session[0].q, t.x));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  keyRef.current = (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || phase === 'results') return;
    const el = e.target;
    if (el?.closest?.('input, textarea, select, [contenteditable="true"]') || document.querySelector('.scrim')) return;
    if (e.key === 'Enter') {
      const btn = el?.closest?.('button, a');
      const inAnswers = btn?.closest('.opts, .tf, .chips, .bug-code');
      const staleNext = phase === 'answer' && btn?.closest('.feedback'); // the "Next" button while it slides away
      if (e.repeat) e.preventDefault();
      else if (!btn || inAnswers || staleNext) {
        e.preventDefault();
        if (phase === 'feedback') next();
        else if (answered) check();
      }
      return; // any other focused button keeps its own Enter
    }
    // by physical key, so an Arabic keyboard layout works too
    const n = /^(?:Digit|Numpad)([1-9])$/.exec(e.code)?.[1];
    if (!n || phase !== 'answer' || e.shiftKey) return;
    const k = n - 1;
    const { type } = cur.q;
    let v;
    if (type === 'tf') v = [true, false][k];
    else if (type === 'bug') v = k < (t.x(cur.q.lines) || []).length ? k : undefined;
    else if (type !== 'order') v = k < (t.x(cur.q.options) || []).length ? k : undefined;
    if (v === undefined) return;
    e.preventDefault();
    sound.tap();
    setAnswer(v);
  };

  if (phase === 'results' && result) {
    const nextUnitIdx = unit ? getTrack(params.trackId).units.indexOf(unit) + 1 : -1;
    const nextUnit = unit && result.passed ? getTrack(params.trackId).units[nextUnitIdx] : null;
    return (
      <main className="screen quiz results">
        <div className="res-stage">
          {result.passed && <Confetti />}
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}>
            <TrophyIllustration win={result.passed} size={160} />
          </motion.div>
        </div>
        <motion.div className="res-card card" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }}>
          <span className="label-sm">{title}</span>
          <h1 className="display sm">{result.perfect ? t('perfect') : result.passed ? t('passed') : t('notPassed')}</h1>
          <div className="res-score">
            <b>{result.pct}%</b>
            <span>{t('scoreLine', { a: result.correct, b: result.total })}</span>
          </div>
          {!result.passed && params.mode === 'unit' && <p className="muted">{t('notPassedMsg')}</p>}
          {result.xp > 0 && (
            <div className="res-xp">
              <Sparkles size={18} /> {t('xpEarned', { n: result.xp })}
            </div>
          )}
          <div className="res-actions">
            <button className="btn btn-ghost btn-lg" onClick={retry}>
              <RotateCcw size={18} /> {t('retry')}
            </button>
            {nextUnit ? (
              <button
                className="btn btn-primary btn-lg"
                onClick={() => {
                  sound.tap();
                  nav.replace('unit', { trackId: params.trackId, unitId: nextUnit.id });
                }}
              >
                {t('nextUnit')} <ArrowRight size={18} className="flip-rtl" />
              </button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={() => nav.forceBack()}>
                {t('done')}
              </button>
            )}
          </div>
        </motion.div>
      </main>
    );
  }

  const V = VIEWS[cur.q.type] || MCQ;
  const last = items[items.length - 1];
  const locked = phase === 'feedback';
  return (
    <main className="screen quiz">
      <div className="quiz-top">
        <button className="icon-btn glass" onClick={() => confirmQuit()} aria-label={t('close')}>
          <X size={20} />
        </button>
        <div className="quiz-bar" role="progressbar" aria-valuemin={0} aria-valuemax={session.length} aria-valuenow={idx + (locked ? 1 : 0)}>
          <motion.span animate={{ width: `${((idx + (locked ? 1 : 0)) / session.length) * 100}%` }} />
        </div>
        <span className="quiz-count">
          {idx + 1}/{session.length}
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.section key={seed + '-' + idx} className="q-body" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2 }}>
          <span className="label-sm">
            {t('question', { a: idx + 1, b: session.length })} · {title}
          </span>
          <h1 className="q-text">{t.x(cur.q.q)}</h1>
          <V q={cur.q} answer={answer} setAnswer={(v) => (sound.tap(), setAnswer(v))} locked={locked} />
        </motion.section>
      </AnimatePresence>

      <div className="q-foot">
        {desk && !locked && (
          <p className="kbd-hint" aria-hidden="true">
            {cur.q.type !== 'order' && (
              <span>
                <kbd>1</kbd>–<kbd>{{ tf: 2, bug: Math.min(9, (t.x(cur.q.lines) || []).length) }[cur.q.type] || (t.x(cur.q.options) || []).length}</kbd> {t('deskKeyPick')}
              </span>
            )}
            <span>
              <kbd>Enter</kbd> {t('deskKeyCheck')}
            </span>
          </p>
        )}
        {!locked && (
          <button className="btn btn-primary btn-lg btn-block" disabled={!answered} onClick={check}>
            {t('check')}
          </button>
        )}
      </div>

      <AnimatePresence>
        {locked && last && (
          <motion.div className={'feedback ' + (last.ok ? 'ok' : 'bad')} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 32 }} role="status" aria-live="assertive">
            <div className="fb-head">
              {last.ok ? <CheckCircle2 size={26} /> : <XCircle size={26} />}
              <strong>{last.ok ? t('correct') : t('wrong')}</strong>
            </div>
            {!last.ok && (
              <p className="fb-correct">
                {t('correctAnswer', { a: '' })}
                <span dir={isCodeAnswer(cur.q) ? 'ltr' : 'auto'} className={isCodeAnswer(cur.q) ? 'code-ans' : undefined}>
                  {correctText(cur.q, t)}
                </span>
              </p>
            )}
            {cur.q.why && <p className="fb-why">{t.x(cur.q.why)}</p>}
            <button className={'btn btn-lg btn-block ' + (last.ok ? 'btn-success' : 'btn-danger')} onClick={next} autoFocus>
              {t('next')} <ArrowRight size={18} className="flip-rtl" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
