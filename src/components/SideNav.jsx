import { useEffect } from 'react';
import { Flame, Settings, Sparkles } from 'lucide-react';
import { useApp } from '../store.jsx';
import { TABS, useNav } from './Nav.jsx';
import { ITEMS } from './BottomBar.jsx';
import Logo from './Logo.jsx';
import Avatar from './Avatar.jsx';
import { runTopBackHandler } from '../lib/backstack.js';
import { sound } from '../lib/sound.js';

// Which sidebar entry owns the current screen.
export function ownerOf(stack) {
  const top = stack[stack.length - 1];
  if (TABS.includes(top.name) || top.name === 'settings') return top.name;
  if (top.name === 'quiz' && top.params?.mode !== 'unit') return 'quizzes';
  for (let i = stack.length - 1; i >= 0; i--) {
    const n = stack[i].name;
    // learning screens opened from Home, Profile… still belong to Paths
    if (n === 'track' || n === 'languages' || n === 'unit') return 'paths';
    if (TABS.includes(n)) return n;
  }
  return 'home';
}

// Desktop only (see useIsDesktop): persistent navigation at the inline-start edge.
export default function SideNav() {
  const { t, user, streak, progress } = useApp();
  const nav = useNav();
  const active = ownerOf(nav.stack);

  // Esc closes an open sheet (confirm dialogs already handle Esc themselves)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !document.querySelector('.dialog')) runTopBackHandler();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id) => {
    if (nav.top.name === id) return;
    sound.tap();
    nav.leave(() => nav.tab(id));
  };
  const openSettings = () => {
    if (nav.top.name === 'settings') return;
    sound.tap();
    // coming from a quiz the settings take its place, so Back does not restart it
    const fromQuiz = nav.top.name === 'quiz';
    nav.leave(() => (fromQuiz ? nav.replace('settings') : nav.push('settings')));
  };

  return (
    <aside className="sidenav">
      <button className="sn-brand" onClick={() => go('home')} aria-label={'SkillForge — ' + t('tabHome')}>
        <Logo size={38} />
        <span className="brand-name sm">
          Skill<span>Forge</span>
        </span>
      </button>
      <nav className="sn-list" aria-label={t('deskNav')}>
        {ITEMS.map((it) => {
          const on = active === it.id;
          const I = it.icon;
          return (
            <button key={it.id} className={'sn-item' + (it.featured ? ' sn-feature' : '') + (on ? ' on' : '')} onClick={() => go(it.id)} aria-current={on ? 'page' : undefined}>
              <span className="sn-ic">
                <I size={20} strokeWidth={2.2} />
              </span>
              <span className="sn-label">{t(it.label)}</span>
            </button>
          );
        })}
      </nav>
      <div className="sn-foot">
        <button className={'sn-item' + (active === 'settings' ? ' on' : '')} onClick={openSettings} aria-current={active === 'settings' ? 'page' : undefined}>
          <span className="sn-ic">
            <Settings size={20} strokeWidth={2.2} />
          </span>
          <span className="sn-label">{t('settings')}</span>
        </button>
        <button className="sn-user" onClick={() => go('profile')} aria-label={`${user?.name} — ${t('tabProfile')}`}>
          <Avatar user={user} size={40} />
          <span className="sn-who">
            <strong dir="auto">{user?.name}</strong>
            <span className="sn-stats">
              <span className="sn-streak" title={t('streak')}>
                <Flame size={14} /> {streak}
              </span>
              <span className="sn-xp" title={t('totalXp')}>
                <Sparkles size={13} /> {progress.totalXp} XP
              </span>
            </span>
          </span>
        </button>
      </div>
    </aside>
  );
}
