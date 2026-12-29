import { motion } from 'framer-motion';
import { ArrowRight, Lock, PenTool } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { Screen } from '../components/UI.jsx';
import ProgressRing, { Bar } from '../components/ProgressRing.jsx';
import LangLogo from '../components/LangLogo.jsx';
import { LANGS, PROG_LANGS, DEVOPS_TOOLS, TRACK_MAP, levelProgress, trackProgress, unitStatuses } from '../lib/tracks.js';
import { sound } from '../lib/sound.js';
import useIsDesktop from '../lib/useIsDesktop.js';

// languages listed but without a track yet (none today: all 7 are active) — the section is hidden when empty
const SOON_LANGS = LANGS.filter((l) => !PROG_LANGS.includes(l));

function TrackBlock({ track, onOpen, accent, icon, title, sub, i }) {
  const { t, progress } = useApp();
  const pct = trackProgress(track, progress);
  const st = unitStatuses(track, progress);
  const done = st.filter((s) => s === 'done').length;
  return (
    <motion.button className={'path-card card ' + accent} onClick={onOpen} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
      <div className="pc-top">
        <span className={'pc-ic ' + accent}>{icon}</span>
        <div className="pc-title">
          <h2>{title}</h2>
          <p>{sub}</p>
        </div>
        <ProgressRing value={pct} size={54} stroke={6} label={`${Math.round(pct * 100)}%`}>
          <span className="ring-txt">{Math.round(pct * 100)}%</span>
        </ProgressRing>
      </div>
      <div className="pc-levels">
        {(track.levels || []).map((lv) => (
          <div key={lv.id} className="pc-level">
            <span>{t.x(lv.title)}</span>
            <Bar value={levelProgress(track, lv.id, progress)} />
          </div>
        ))}
      </div>
      <div className="pc-foot">
        <span className="muted sm">
          {done}/{track.units.length} · {t('unitsCount', { n: track.units.length })}
        </span>
        <span className="link">
          {pct > 0 ? t('continue') : t('start')} <ArrowRight size={14} className="flip-rtl" />
        </span>
      </div>
    </motion.button>
  );
}

export default function Paths() {
  const { t, lang } = useApp();
  const nav = useNav();
  const desk = useIsDesktop(); // desktop: cards sit in a grid under section headings
  const go = (fn) => () => {
    sound.tap();
    fn();
  };
  return (
    <Screen withBar className="paths">
      <header className="page-head">
        <h1 className="display sm">{t('pathsTitle')}</h1>
        <p className="muted">{t('pathsSub')}</p>
      </header>
      <TrackBlock i={0} track={TRACK_MAP.uiux} accent="blue" icon={<PenTool size={24} />} title={t('uiuxCardTitle')} sub={t.x(TRACK_MAP.uiux.subtitle) || t('fromBeginnerPro')} onOpen={go(() => nav.push('track', { trackId: 'uiux' }))} />
      {desk && <h2 className="desk-group">{t('progCardTitle')}</h2>}
      {PROG_LANGS.map((l, i) => (
        <TrackBlock
          key={l.id}
          i={i + 1}
          track={TRACK_MAP[l.id]}
          accent="logo"
          icon={<LangLogo lang={l} size={30} />}
          title={(desk ? '' : t('progCardTitle') + ' · ') + ((lang === 'ar' && l.nameAr) || l.name)}
          sub={t.x(TRACK_MAP[l.id].subtitle) || t('fromBeginnerPro')}
          onOpen={go(() => nav.push('track', { trackId: l.id }))}
        />
      ))}
      {desk && <h2 className="desk-group">{t('devopsCardTitle')}</h2>}
      {DEVOPS_TOOLS.map((l, i) => (
        <TrackBlock
          key={l.id}
          i={PROG_LANGS.length + i + 1}
          track={TRACK_MAP[l.id]}
          accent="logo"
          icon={<LangLogo lang={l} size={30} />}
          title={(desk ? '' : t('devopsCardTitle') + ' · ') + ((lang === 'ar' && l.nameAr) || l.name)}
          sub={t.x(TRACK_MAP[l.id].subtitle) || t('fromBeginnerPro')}
          onOpen={go(() => nav.push('track', { trackId: l.id }))}
        />
      ))}
      {SOON_LANGS.length > 0 && (
        <>
          <div className="sec-head">
            <h2>{t('comingSoon')}</h2>
          </div>
          <div className="soon-row">
            {SOON_LANGS.map((l) => (
              <div key={l.id} className="soon-chip card" aria-disabled="true">
                <span className="soon-ic" style={{ '--lc': l.color }}>
                  <LangLogo lang={l} size={20} />
                </span>
                <span>{(lang === 'ar' && l.nameAr) || l.name}</span>
                <Lock size={13} className="muted" />
              </div>
            ))}
          </div>
        </>
      )}
    </Screen>
  );
}
