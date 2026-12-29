import { useRef, useState } from 'react';
import { ArrowLeftRight, Download, FolderInput, Send } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useUI } from './Overlay.jsx';
import { isNative } from '../lib/env.js';
import { buildFile, deliverFile, readFile } from '../lib/transfer.js';
import { sound } from '../lib/sound.js';

// keep names, dates and numbers in one piece inside Arabic sentences
const iso = (v) => `\u2068${v}\u2069`;

export default function Transfer() {
  const { t, lang, user, progress, importProgress } = useApp();
  const ui = useUI();
  const input = useRef(null);
  const [busy, setBusy] = useState(false);

  const save = async (mode) => {
    sound.tap();
    setBusy(true);
    try {
      const done = await deliverFile(await buildFile(user, progress), mode);
      if (done && mode === 'save') ui.toast(t('xferSaved'));
    } catch {
      ui.toast(t('xferSaveFailed'), 'error');
    }
    setBusy(false);
  };
  const load = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    let data;
    try {
      data = await readFile(f);
    } catch {
      ui.toast(t('xferBadFile'), 'error');
      return;
    }
    const d = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(data.exportedAt || Date.now()));
    const ok = await ui.confirm({
      title: t('xferLoadQ'),
      message: t('xferLoadMsg', { name: iso(data.name || ''), d: iso(d), xp: iso(data.progress.totalXp || 0), n: iso(Object.keys(data.progress.lessons || {}).length) }),
      confirmLabel: t('xferLoadYes'),
      cancelLabel: t('cancel'),
    });
    if (!ok) return;
    setBusy(true);
    try {
      await importProgress(data);
      sound.complete();
      ui.toast(t('xferLoaded'));
    } catch {
      ui.toast(t('xferBadFile'), 'error');
    }
    setBusy(false);
  };

  return (
    <section className="card transfer">
      <h2 className="sec-title">
        <span className="xfer-title">
          <ArrowLeftRight size={18} /> {t('xferTitle')}
        </span>
      </h2>
      <p className="muted sm">{t('xferSub')}</p>
      <div className="xfer-actions">
        <button className="btn btn-primary" disabled={busy} onClick={() => save('save')}>
          <Download size={18} /> {t('xferSave')}
        </button>
        {isNative() && (
          <button className="btn btn-ghost" disabled={busy} onClick={() => save('share')}>
            <Send size={18} className="flip-rtl" /> {t('xferShare')}
          </button>
        )}
        <button className="btn btn-ghost" disabled={busy} onClick={() => (sound.tap(), input.current?.click())}>
          <FolderInput size={18} /> {t('xferLoad')}
        </button>
        {/* no "accept" on Android: files received through chat apps often lose their .json type and would be greyed out */}
        <input ref={input} type="file" accept={isNative() ? undefined : '.json,application/json'} hidden onChange={load} data-testid="xfer-input" />
      </div>
    </section>
  );
}
