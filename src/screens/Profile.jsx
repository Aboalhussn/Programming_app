import { useEffect, useRef, useState } from 'react';
import { pushBackHandler } from '../lib/backstack.js';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Camera, ChevronRight, Flame, Image as ImageIcon, Map as MapIcon, Pencil, Settings, Sparkles, Trash2, Trophy, X } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { useUI } from '../components/Overlay.jsx';
import { Empty, Screen } from '../components/UI.jsx';
import Fold from '../components/Fold.jsx';
import Transfer from '../components/Transfer.jsx';
import Avatar, { AVATAR_PRESETS, PresetAvatar, useImageURL } from '../components/Avatar.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import { getUnit, startedTracks, trackProgress } from '../lib/tracks.js';
import { compressImage } from '../lib/db.js';
import { sound } from '../lib/sound.js';

function GalleryItem({ g, onOpen }) {
  const url = useImageURL(g.key);
  const { t } = useApp();
  const u = getUnit(g.trackId, g.unitId);
  return (
    <button className="g-item" onClick={() => onOpen(g, url)} aria-label={t.x(u?.title) || ''}>
      {url ? <img src={url} alt="" loading="lazy" /> : <span className="skeleton" />}
      <span className="g-cap">{t.x(u?.title)}</span>
    </button>
  );
}

function EditSheet({ onClose }) {
  const { t, user, updateUser, setAvatarPhoto, setAvatarPreset } = useApp();
  const ui = useUI();
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username);
  const [err, setErr] = useState('');
  const file = useRef(null);
  useEffect(() => pushBackHandler(onClose), [onClose]);
  const onFile = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const b = await compressImage(f, 512, 0.88);
      await setAvatarPhoto(b);
      sound.tap();
    } catch {
      ui.toast(t('needImage'), 'error');
    }
  };
  const save = () => {
    if (!name.trim()) return setErr(t('errName'));
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username.trim())) return setErr(t('errUsername'));
    const r = updateUser({ name: name.trim(), username });
    if (r.error) return setErr(t(r.error));
    sound.complete();
    ui.toast(t('saved'));
    onClose();
  };
  return (
    <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="sheet" role="dialog" aria-modal="true" aria-labelledby="edit-title" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 34 }} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grab" />
        <div className="sheet-head">
          <h2 id="edit-title">{t('editProfile')}</h2>
          <button className="icon-btn" onClick={onClose} aria-label={t('close')}>
            <X size={18} />
          </button>
        </div>
        <div className="edit-avatar">
          <Avatar user={user} size={84} />
          <input ref={file} type="file" accept="image/*" hidden onChange={onFile} />
          <button className="btn btn-ghost btn-sm" onClick={() => file.current?.click()}>
            <Camera size={16} /> {t('uploadPhoto')}
          </button>
        </div>
        <div className="label-sm">{t('pickAvatar')}</div>
        <div className="preset-row" role="radiogroup">
          {AVATAR_PRESETS.map((_, i) => (
            <button key={i} role="radio" aria-checked={user.avatar?.type === 'preset' && user.avatar.index === i} className={'preset' + (user.avatar?.type === 'preset' && user.avatar.index === i ? ' on' : '')} onClick={() => (sound.tap(), setAvatarPreset(i))} aria-label={`Avatar ${i + 1}`}>
              <PresetAvatar index={i} size={46} />
            </button>
          ))}
        </div>
        <div className="field">
          <label htmlFor="e-name">{t('fullName')}</label>
          <div className="field-box">
            <input id="e-name" value={name} onChange={(e) => setName(e.target.value)} dir="auto" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="e-user">{t('username')}</label>
          <div className="field-box">
            <span className="field-ic">@</span>
            <input id="e-user" value={username} onChange={(e) => setUsername(e.target.value)} dir="ltr" autoCapitalize="off" />
          </div>
        </div>
        {err && (
          <p className="form-err" role="alert">
            {err}
          </p>
        )}
        <div className="sheet-actions">
          <button className="btn btn-ghost btn-lg" onClick={onClose}>
            {t('cancel')}
          </button>
          <button className="btn btn-primary btn-lg" onClick={save}>
            {t('save')}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Profile() {
  const { t, user, progress, streak, lang, deleteGalleryItem } = useApp();
  const nav = useNav();
  const ui = useUI();
  const [edit, setEdit] = useState(false);
  const [view, setView] = useState(null);
  const started = startedTracks(progress);
  const since = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { month: 'long', year: 'numeric' }).format(new Date(user.createdAt || Date.now()));
  const stats = [
    { icon: Sparkles, v: progress.totalXp, l: t('totalXp') },
    { icon: Flame, v: streak, l: t('streak') },
    { icon: BookOpen, v: Object.keys(progress.lessons || {}).length, l: t('lessonsDone') },
    { icon: Trophy, v: Object.values(progress.quiz || {}).filter((q) => q.passed).length, l: t('quizzesPassed') },
  ];
  const del = async () => {
    const ok = await ui.confirm({ title: t('deleteDesignQ'), message: t('deleteDesignMsg'), confirmLabel: t('deleteImage'), cancelLabel: t('cancel'), danger: true });
    if (ok) {
      await deleteGalleryItem(view.g.key);
      setView(null);
    }
  };
  return (
    <Screen withBar className="profile">
      <header className="prof-head card">
        <div className="prof-bg" aria-hidden="true" />
        <button className="icon-btn glass prof-settings" onClick={() => (sound.tap(), nav.push('settings'))} aria-label={t('settings')}>
          <Settings size={19} />
        </button>
        <div className="prof-av">
          <Avatar user={user} size={96} />
          <button className="av-edit" onClick={() => setEdit(true)} aria-label={t('changePhoto')}>
            <Pencil size={15} />
          </button>
        </div>
        <h1>{user.name}</h1>
        <p className="muted" dir="ltr">
          @{user.username}
        </p>
        <p className="muted sm">{t('memberSince', { d: since })}</p>
        <button className="btn btn-ghost btn-sm" onClick={() => (sound.tap(), setEdit(true))}>
          <Pencil size={15} /> {t('editProfile')}
        </button>
      </header>
      <div className="stat-grid four">
        {stats.map((s, i) => (
          <div key={i} className="stat card">
            <s.icon size={18} />
            <b>{s.v}</b>
            <span>{s.l}</span>
          </div>
        ))}
      </div>
      <Fold icon={<MapIcon size={19} />} title={t('perTrack')} count={started.length}>
        {started.length ? (
          <div className="prof-tracks">
            {started.map((tr) => {
              const p = trackProgress(tr, progress);
              return (
                <button key={tr.id} className="pt-item" onClick={() => (sound.tap(), nav.push('track', { trackId: tr.id }))}>
                  <ProgressRing value={p} size={58} stroke={6} label={`${Math.round(p * 100)}%`}>
                    <span className="ring-txt">{Math.round(p * 100)}%</span>
                  </ProgressRing>
                  <strong>{t.x(tr.title)}</strong>
                </button>
              );
            })}
          </div>
        ) : (
          <Empty icon={<MapIcon size={26} />} text={t('noStarted')} />
        )}
      </Fold>
      <Fold icon={<ImageIcon size={19} />} title={t('gallery')} count={(progress.gallery || []).length}>
        {(progress.gallery || []).length ? (
          <div className="gallery">
            {progress.gallery.map((g) => (
              <GalleryItem key={g.key} g={g} onOpen={(g2, url) => setView({ g: g2, url })} />
            ))}
          </div>
        ) : (
          <Empty icon={<ImageIcon size={26} />} text={t('galleryEmpty')} />
        )}
      </Fold>
      <Transfer />
      <button className="row-link card" onClick={() => (sound.tap(), nav.push('settings'))}>
        <Settings size={20} /> <span>{t('settings')}</span> <ChevronRight size={18} className="flip-rtl muted" />
      </button>
      <AnimatePresence>{edit && <EditSheet onClose={() => setEdit(false)} />}</AnimatePresence>
      <AnimatePresence>
        {view && (
          <motion.div className="scrim viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setView(null)}>
            <motion.figure initial={{ scale: 0.94 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}>
              {view.url && <img src={view.url} alt="" />}
              <figcaption>
                <span>{t.x(getUnit(view.g.trackId, view.g.unitId)?.title)}</span>
                <span className="viewer-actions">
                  <button className="btn btn-danger btn-sm" onClick={del}>
                    <Trash2 size={15} /> {t('deleteImage')}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setView(null)}>
                    {t('close')}
                  </button>
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Screen>
  );
}
