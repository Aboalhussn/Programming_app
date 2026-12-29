import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ImagePlus, Loader2, Send, Target } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { useUI } from '../components/Overlay.jsx';
import { Screen, TopBar } from '../components/UI.jsx';
import { getTrack, getUnit } from '../lib/tracks.js';
import { compressImage } from '../lib/db.js';
import { sound } from '../lib/sound.js';
import { haptic } from '../lib/haptics.js';

export default function Challenge({ params }) {
  const { t, submitChallenge } = useApp();
  const nav = useNav();
  const ui = useUI();
  const track = getTrack(params.trackId);
  const unit = getUnit(params.trackId, params.unitId);
  const c = unit?.challenge;
  const items = (c && t.x(c.checklist)) || [];
  const [checked, setChecked] = useState(() => items.map(() => false));
  const [blob, setBlob] = useState(null);
  const [url, setUrl] = useState(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);
  if (!c) return null;
  const allTicked = checked.length > 0 && checked.every(Boolean);

  const takeFile = async (f) => {
    if (!f) return;
    setBusy(true);
    try {
      const b = await compressImage(f, 1600, 0.85);
      setBlob(b);
      setUrl(URL.createObjectURL(b));
    } catch {
      ui.toast(t('needImage'), 'error');
    }
    setBusy(false);
  };
  const onFile = (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    takeFile(f);
  };
  // desktop: drop an image from the file explorer
  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (!busy) takeFile(e.dataTransfer.files?.[0]);
  };

  const submit = async () => {
    if (!blob) {
      haptic.error();
      ui.toast(t('needImage'), 'error');
      return;
    }
    setBusy(true);
    const xp = await submitChallenge(track.id, unit.id, blob);
    setBusy(false);
    sound.complete();
    haptic.success();
    ui.toast(t('submitted') + (xp ? ' ' + t('xpEarned', { n: xp }) : ''));
    nav.back();
  };

  return (
    <Screen className="challenge">
      <TopBar title={c.kind === 'code' ? t('codeChallenge') : t('designChallenge')} sub={t.x(unit.title)} />
      <motion.section className="brief card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="brief-head">
          <span className="unit-ic">
            <Target size={22} />
          </span>
          <h2>{t('brief')}</h2>
          <span className="xp-tag">+{c.xp || 50} XP</span>
        </div>
        <p>{t.x(c.brief)}</p>
      </motion.section>

      <section className="upload">
        <h2 className="sec-title">{t('uploadImage')}</h2>
        <input ref={fileRef} type="file" accept="image/*" onChange={onFile} hidden id="ch-file" />
        <button className={'dropzone card' + (url ? ' has' : '') + (dragging ? ' drag' : '')} onClick={() => fileRef.current?.click()} onDragOver={(e) => (e.preventDefault(), setDragging(true))} onDragLeave={() => setDragging(false)} onDrop={onDrop} disabled={busy} aria-describedby="ch-hint">
          {url ? (
            <img src={url} alt="" />
          ) : (
            <span className="dz-empty">
              {busy ? <Loader2 size={30} className="spin" /> : <ImagePlus size={30} />}
              <strong>{busy ? t('processing') : t('uploadImage')}</strong>
              <span className="muted sm" id="ch-hint">
                {t('uploadHint')}
              </span>
            </span>
          )}
        </button>
        {url && (
          <button className="btn btn-ghost btn-sm" onClick={() => fileRef.current?.click()}>
            <ImagePlus size={16} /> {t('changeImage')}
          </button>
        )}
      </section>

      <section className="checklist card">
        <h2 className="sec-title">{t('checklist')}</h2>
        <p className="muted sm">{t('checklistHint')}</p>
        <ul>
          {items.map((it, k) => (
            <li key={k}>
              <button
                role="checkbox"
                aria-checked={checked[k]}
                className={'check-row' + (checked[k] ? ' on' : '')}
                onClick={() => {
                  sound.tap();
                  haptic.light();
                  setChecked((a) => a.map((v, i) => (i === k ? !v : v)));
                }}
              >
                <span className="cbox">{checked[k] && <Check size={16} strokeWidth={3} />}</span>
                <span>{it}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="sticky-cta">
        <button className="btn btn-primary btn-lg btn-block" disabled={!allTicked || !blob || busy} onClick={submit}>
          <Send size={18} className="flip-rtl" /> {t('submit')}
        </button>
      </div>
    </Screen>
  );
}
