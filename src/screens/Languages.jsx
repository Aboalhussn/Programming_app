import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Settings } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { Screen, TopBar } from '../components/UI.jsx';
import LangLogo from '../components/LangLogo.jsx';
import { CodeWindowIllustration, PipelineIllustration } from '../components/Illustrations.jsx';
import { LANGS, PROG_LANGS, DEVOPS_LIST, DEVOPS_TOOLS, trackProgress, getTrack } from '../lib/tracks.js';
import { sound } from '../lib/sound.js';
import { haptic } from '../lib/haptics.js';
import useIsDesktop from '../lib/useIsDesktop.js';

// Picker for a section: 'programming' (languages) or 'devops' (Linux, Docker, Kubernetes, OpenShift)
export default function Languages({ params }) {
  const section = params?.section || 'programming';
  const { t, lang, progress } = useApp();
  const nav = useNav();
  const desk = useIsDesktop();
  const devops = section === 'devops';
  const ALL = devops ? DEVOPS_LIST : LANGS;
  const ACTIVE = devops ? DEVOPS_TOOLS : PROG_LANGS;
  // default: the item the user has progressed most in, else the first active one
  const [sel, setSel] = useState(() => {
    let best = ACTIVE[0]?.id || ALL[0]?.id;
    let bestPct = 0;
    for (const l of ACTIVE) {
      const p = trackProgress(getTrack(l.id), progress);
      if (p > bestPct) {
        bestPct = p;
        best = l.id;
      }
    }
    return best;
  });
  return (
    <Screen className={'langs' + (devops ? ' devops' : '')}>
      <TopBar
        transparent
        right={
          <button className="icon-btn glass" onClick={() => nav.push('settings')} aria-label={t('settings')}>
            <Settings size={19} />
          </button>
        }
      />
      <div className="langs-hero">
        {devops ? <PipelineIllustration /> : <CodeWindowIllustration />}
      </div>
      <header className="page-head tight">
        <h1 className="display">{devops ? t('devopsCardTitle') : t('programming')}</h1>
        <p className="muted">{devops ? t('chooseDevops') : t('chooseLang')}</p>
      </header>
      <div className={'lang-grid' + (devops ? ' two' : '')} role="radiogroup" aria-label={devops ? t('chooseDevops') : t('chooseLang')}>
        {ALL.map((l, i) => {
          const active = l.status === 'active';
          const on = sel === l.id;
          return (
            <motion.button
              key={l.id}
              role="radio"
              aria-checked={on}
              aria-disabled={!active}
              className={'lang-tile card' + (on ? ' on' : '') + (active ? '' : ' soon')}
              onClick={() => {
                if (!active) {
                  haptic.error();
                  return;
                }
                sound.tap();
                setSel(l.id);
              }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.03 * i }}
            >
              {on && (
                <span className="lt-check">
                  <Check size={13} strokeWidth={3} />
                </span>
              )}
              <span className="lt-ic" style={{ '--lc': l.color }}>
                <LangLogo lang={l} size={34} />
              </span>
              {devops && <span className="lt-step">{i + 1}</span>}
              <span className="lt-name" dir={lang === 'ar' && l.nameAr ? 'rtl' : 'ltr'}>
                {(lang === 'ar' && l.nameAr) || l.name}
              </span>
              {(devops || desk) && <span className="lt-desc">{t.x(l.desc)}</span>}
              {!active && <span className="soon-badge">{t('soon')}</span>}
            </motion.button>
          );
        })}
      </div>
      <div className="sticky-cta">
        <button
          className="btn btn-primary btn-lg btn-block"
          disabled={!ACTIVE.some((l) => l.id === sel)}
          onClick={() => {
            sound.tap();
            nav.push('track', { trackId: sel });
          }}
        >
          {t('continue')} <ArrowRight size={18} className="flip-rtl" />
        </button>
      </div>
    </Screen>
  );
}
