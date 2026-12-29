import { motion } from 'framer-motion';
import { BarChart3, Home, Map, Sparkles, UserRound } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from './Nav.jsx';
import { sound } from '../lib/sound.js';
import { haptic } from '../lib/haptics.js';

export const ITEMS = [
  { id: 'home', icon: Home, label: 'tabHome' },
  { id: 'paths', icon: Map, label: 'tabPaths' },
  { id: 'quizzes', icon: Sparkles, label: 'tabQuizzes', featured: true },
  { id: 'progress', icon: BarChart3, label: 'tabProgress' },
  { id: 'profile', icon: UserRound, label: 'tabProfile' },
];

export default function BottomBar() {
  const { t } = useApp();
  const nav = useNav();
  const active = nav.top.name;
  const go = (id) => {
    sound.tap();
    haptic.light();
    nav.tab(id);
  };
  return (
    <nav className="bbar-wrap" aria-label="Main">
      <div className="bbar">
        {ITEMS.map((it) => {
          const on = active === it.id;
          const I = it.icon;
          if (it.featured)
            return (
              <button key={it.id} className={'bb-item bb-feature' + (on ? ' on' : '')} onClick={() => go(it.id)} aria-label={t(it.label)} aria-current={on ? 'page' : undefined}>
                <span className="bb-fab">
                  <I size={26} strokeWidth={2.2} />
                </span>
                <span className="bb-label">{t(it.label)}</span>
              </button>
            );
          return (
            <button key={it.id} className={'bb-item' + (on ? ' on' : '')} onClick={() => go(it.id)} aria-label={t(it.label)} aria-current={on ? 'page' : undefined}>
              {on && <motion.span layoutId="bb-ind" className="bb-ind" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
              <I size={22} strokeWidth={on ? 2.4 : 2} />
              <span className="bb-label">{t(it.label)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
