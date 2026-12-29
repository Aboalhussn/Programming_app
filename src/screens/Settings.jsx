import { Bell, Globe, LogOut, Monitor, Moon, RotateCcw, Sun, Target, Users, Vibrate, Volume2 } from 'lucide-react';
import { useApp } from '../store.jsx';
import { useNav } from '../components/Nav.jsx';
import { useUI } from '../components/Overlay.jsx';
import { Screen, Segmented, Toggle, TopBar } from '../components/UI.jsx';
import Logo from '../components/Logo.jsx';
import { requestNotifPermission } from '../lib/reminder.js';
import { sound } from '../lib/sound.js';
import { haptic } from '../lib/haptics.js';
import useIsDesktop from '../lib/useIsDesktop.js';

function Row({ icon, label, sub, children, htmlFor }) {
  return (
    <div className="set-row">
      <span className="set-ic">{icon}</span>
      <div className="set-txt">
        {htmlFor ? <label htmlFor={htmlFor}>{label}</label> : <span className="set-label">{label}</span>}
        {sub && <span className="muted sm">{sub}</span>}
      </div>
      <div className="set-ctl">{children}</div>
    </div>
  );
}

export default function Settings() {
  const { t, settings, setSettings, logout, resetProgress } = useApp();
  const ui = useUI();
  const nav = useNav();
  const desk = useIsDesktop(); // computers have no vibration motor

  const toggleReminder = async (on) => {
    setSettings({ reminder: on });
    if (on) {
      const ok = await requestNotifPermission();
      if (!ok) ui.toast(t('notifBlocked'), 'info');
    }
  };
  const doReset = async () => {
    const ok = await ui.confirm({ title: t('resetQ'), message: t('resetMsg'), confirmLabel: t('reset'), cancelLabel: t('cancel'), danger: true });
    if (ok) {
      await resetProgress();
      haptic.success();
      ui.toast(t('progressReset'));
    }
  };
  const doLogout = async (sw) => {
    const ok = await ui.confirm({ title: sw ? t('switchAccount') : t('logoutQ'), message: t('logoutMsg'), confirmLabel: sw ? t('switchAccount') : t('logout'), cancelLabel: t('cancel') });
    if (ok) {
      nav.reset('home');
      logout();
    }
  };

  return (
    <Screen className="settings">
      <TopBar title={t('settings')} />
      <h2 className="set-group">{t('preferences')}</h2>
      <section className="card set-card">
        <Row icon={<Globe size={19} />} label={t('language')}>
          <Segmented
            label={t('language')}
            value={settings.lang}
            onChange={(v) => setSettings({ lang: v })}
            options={[
              { value: 'en', label: 'English' },
              { value: 'ar', label: 'العربية' },
            ]}
          />
        </Row>
        <div className="set-block">
          <div className="set-block-head">
            <span className="set-ic">
              <Sun size={19} />
            </span>
            <span className="set-label">{t('theme')}</span>
          </div>
          <Segmented
            label={t('theme')}
            value={settings.theme}
            onChange={(v) => setSettings({ theme: v })}
            options={[
              { value: 'light', label: t('light'), icon: <Sun size={15} /> },
              { value: 'dark', label: t('dark'), icon: <Moon size={15} /> },
              { value: 'system', label: t('system'), icon: <Monitor size={15} /> },
            ]}
          />
        </div>
      </section>

      <h2 className="set-group">{t('learning')}</h2>
      <section className="card set-card">
        <div className="set-block">
          <div className="set-block-head">
            <span className="set-ic">
              <Target size={19} />
            </span>
            <span className="set-label">{t('goal')}</span>
            <span className="muted sm">{t('goalSub')}</span>
          </div>
          <Segmented label={t('goal')} value={settings.goal} onChange={(v) => setSettings({ goal: v })} options={[10, 20, 30, 50].map((n) => ({ value: n, label: String(n) }))} />
        </div>
        <Row icon={<Bell size={19} />} label={t('reminder')} sub={t('reminderSub')}>
          <Toggle checked={settings.reminder} onChange={toggleReminder} label={t('reminder')} />
        </Row>
        {settings.reminder && (
          <Row icon={<span className="set-ic-blank" />} label={t('reminderTime')} htmlFor="rem-time">
            <input id="rem-time" type="time" className="time-input" value={settings.reminderTime} onChange={(e) => setSettings({ reminderTime: e.target.value || '19:00' })} dir="ltr" />
          </Row>
        )}
      </section>

      <section className="card set-card">
        <Row icon={<Volume2 size={19} />} label={t('sounds')}>
          <Toggle checked={settings.sound} onChange={(v) => setSettings({ sound: v })} label={t('sounds')} />
        </Row>
        {settings.sound && (
          <Row icon={<span className="set-ic-blank" />} label={t('volume')} htmlFor="vol">
            <input
              id="vol"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.volume}
              onChange={(e) => setSettings({ volume: parseFloat(e.target.value) })}
              onPointerUp={() => sound.correct()}
              onKeyUp={() => sound.tap()}
              className="range"
              style={{ '--v': settings.volume }}
            />
          </Row>
        )}
        {!desk && <Row icon={<Vibrate size={19} />} label={t('haptics')}>
          <Toggle
            checked={settings.haptics}
            onChange={(v) => {
              setSettings({ haptics: v });
              if (v) setTimeout(() => haptic.light(), 30);
            }}
            label={t('haptics')}
          />
        </Row>}
      </section>

      <h2 className="set-group">{t('account')}</h2>
      <section className="card set-card">
        <button className="set-row btnrow" onClick={() => doLogout(true)}>
          <span className="set-ic">
            <Users size={19} />
          </span>
          <span className="set-label">{t('switchAccount')}</span>
        </button>
        <button className="set-row btnrow danger" onClick={doReset}>
          <span className="set-ic">
            <RotateCcw size={19} />
          </span>
          <span className="set-label">{t('resetProgress')}</span>
        </button>
        <button className="set-row btnrow danger" onClick={() => doLogout(false)}>
          <span className="set-ic">
            <LogOut size={19} className="flip-rtl" />
          </span>
          <span className="set-label">{t('logout')}</span>
        </button>
      </section>
      <div className="about">
        <Logo size={32} />
        <div>
          <strong>SkillForge</strong>
          <span className="muted sm">
            {t('tagline')} · {t('version', { v: '1.0.0' })}
          </span>
        </div>
      </div>
    </Screen>
  );
}
