import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from './Nav.jsx';
import { sound } from '../lib/sound.js';

// Scroll container per screen; remembers scroll per nav entry
export function Screen({ children, className = '', withBar = false, onScroll, scrollRef }) {
  const nav = useNav();
  const ref = useRef(null);
  const [key] = useState(nav.top.key); // fixed at mount (exiting screens must not use the new top key)
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (scrollRef) scrollRef.current = el;
    const y = nav.scrollMem[key];
    if (y) requestAnimationFrame(() => (el.scrollTop = y));
    return () => {
      nav.scrollMem[key] = el.scrollTop;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <main ref={ref} className={'screen ' + (withBar ? 'with-bar ' : '') + className} onScroll={onScroll} tabIndex={-1}>
      {children}
    </main>
  );
}

export function TopBar({ title, right, onBack, transparent, sub }) {
  const { t } = useApp();
  const nav = useNav();
  return (
    <header className={'topbar' + (transparent ? ' transparent' : '')}>
      <button
        className="icon-btn glass"
        onClick={() => {
          sound.tap();
          (onBack || nav.back)();
        }}
        aria-label={t('back')}
      >
        <ArrowLeft size={20} className="flip-rtl" />
      </button>
      <div className="topbar-title">
        {title && <h1>{title}</h1>}
        {sub && <p>{sub}</p>}
      </div>
      <div className="topbar-right">{right}</div>
    </header>
  );
}

export function Toggle({ checked, onChange, label, id }) {
  return (
    <button
      id={id}
      role="switch"
      aria-checked={!!checked}
      aria-label={label}
      className={'toggle' + (checked ? ' on' : '')}
      onClick={() => {
        sound.tap();
        onChange(!checked);
      }}
    >
      <span />
    </button>
  );
}

export function Segmented({ value, options, onChange, label }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          className={value === o.value ? 'on' : ''}
          onClick={() => {
            sound.tap();
            onChange(o.value);
          }}
        >
          {o.icon}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

export function Empty({ icon, title, text, action }) {
  return (
    <div className="empty">
      <div className="empty-ic">{icon}</div>
      {title && <h3>{title}</h3>}
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}
