import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, Eye, EyeOff, Languages as LangIcon, Lock, LogIn, ListChecks, Map, ShieldCheck, User, UserPlus, AtSign } from 'lucide-react';
import { useApp } from '../store.jsx';
import Logo from '../components/Logo.jsx';
import Avatar from '../components/Avatar.jsx';
import { sound } from '../lib/sound.js';
import { haptic } from '../lib/haptics.js';
import useIsDesktop from '../lib/useIsDesktop.js';
import { CodeWindowIllustration } from '../components/Illustrations.jsx';

function AuthSide() {
  const { t } = useApp();
  const points = [
    { icon: Map, k: 'deskAuth1' },
    { icon: ListChecks, k: 'deskAuth2' },
    { icon: BarChart3, k: 'deskAuth3' },
  ];
  return (
    <aside className="auth-side">
      <div className="brand">
        <Logo size={44} />
        <div className="brand-name sm">
          Skill<span>Forge</span>
        </div>
      </div>
      <div className="as-mid">
        <div className="as-art">
          <CodeWindowIllustration />
        </div>
        <h2>{t('tagline')}</h2>
        <ul>
          {points.map((p) => (
            <li key={p.k}>
              <span>
                <p.icon size={19} />
              </span>
              {t(p.k)}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function Field({ icon, label, error, type = 'text', value, onChange, autoComplete, id, toggle }) {
  const [show, setShow] = useState(false);
  const { t } = useApp();
  const isPw = type === 'password';
  return (
    <div className={'field' + (error ? ' has-error' : '')}>
      <label htmlFor={id}>{label}</label>
      <div className="field-box">
        <span className="field-ic">{icon}</span>
        <input
          id={id}
          type={isPw && show ? 'text' : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? id + '-err' : undefined}
          dir={id.includes('name') && !id.includes('user') ? 'auto' : 'ltr'}
          spellCheck={false}
          autoCapitalize="off"
        />
        {isPw && toggle && (
          <button type="button" className="field-eye" onClick={() => setShow((s) => !s)} aria-label={show ? t('hidePassword') : t('showPassword')}>
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <p className="field-err" id={id + '-err'} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Auth() {
  const { t, users, register, login, lang, setSettings } = useApp();
  const desk = useIsDesktop();
  const [mode, setMode] = useState(users.length ? 'login' : 'register');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    sound.tap();
    const er = {};
    if (mode === 'register') {
      if (!name.trim()) er.name = t('errName');
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(username.trim())) er.username = t('errUsername');
      if (pw.length < 6) er.pw = t('errPassword');
      if (pw2 !== pw) er.pw2 = t('errConfirm');
    } else {
      if (!username.trim() || !pw) er.form = t('errLogin');
    }
    setErr(er);
    if (Object.keys(er).length) {
      haptic.error();
      return;
    }
    setBusy(true);
    const r = mode === 'register' ? await register({ name, username, password: pw }) : await login(username, pw);
    setBusy(false);
    if (r?.error) {
      haptic.error();
      setErr(r.error === 'errUsernameTaken' ? { username: t(r.error) } : { form: t(r.error) });
    } else {
      haptic.success();
      sound.complete();
    }
  };

  const switchMode = (m) => {
    setMode(m);
    setErr({});
    setPw('');
    setPw2('');
  };

  return (
    <main className="screen auth">
      {desk && <AuthSide />}
      <div className="auth-top">
        <div className="brand">
          <Logo size={44} />
          <div>
            <div className="brand-name sm">
              Skill<span>Forge</span>
            </div>
            <div className="brand-tag">{t('tagline')}</div>
          </div>
        </div>
        <button className="chip-btn" onClick={() => setSettings({ lang: lang === 'ar' ? 'en' : 'ar' })} aria-label={t('language')}>
          <LangIcon size={16} /> {lang === 'ar' ? 'English' : 'العربية'}
        </button>
      </div>

      <motion.section className="auth-card card" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <h1>{mode === 'register' ? t('register') : t('welcome')}</h1>
        <p className="muted">{t('welcomeSub')}</p>

        <div className="seg auth-seg" role="tablist">
          <button role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'on' : ''} onClick={() => switchMode('login')}>
            <LogIn size={16} /> <span>{t('login')}</span>
          </button>
          <button role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'on' : ''} onClick={() => switchMode('register')}>
            <UserPlus size={16} /> <span>{t('register')}</span>
          </button>
        </div>

        {mode === 'login' && users.length > 0 && (
          <div className="accounts">
            <div className="label-sm">{t('savedAccounts')}</div>
            <div className="acc-row">
              {users.map((u) => (
                <button key={u.id} className={'acc' + (username === u.username ? ' on' : '')} onClick={() => setUsername(u.username)}>
                  <Avatar user={u} size={40} />
                  <span className="acc-name">{u.name}</span>
                  <span className="acc-user" dir="ltr">@{u.username}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={submit} noValidate>
          <AnimatePresence initial={false}>
            {mode === 'register' && (
              <motion.div key="name" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                <Field id="f-name" icon={<User size={18} />} label={t('fullName')} value={name} onChange={setName} error={err.name} autoComplete="name" />
              </motion.div>
            )}
          </AnimatePresence>
          <Field id="f-username" icon={<AtSign size={18} />} label={t('username')} value={username} onChange={setUsername} error={err.username} autoComplete="username" />
          <Field id="f-pw" icon={<Lock size={18} />} label={t('password')} type="password" value={pw} onChange={setPw} error={err.pw} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} toggle />
          <AnimatePresence initial={false}>
            {mode === 'register' && (
              <motion.div key="pw2" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                <Field id="f-pw2" icon={<Lock size={18} />} label={t('confirmPassword')} type="password" value={pw2} onChange={setPw2} error={err.pw2} autoComplete="new-password" toggle />
              </motion.div>
            )}
          </AnimatePresence>
          {err.form && (
            <p className="form-err" role="alert">
              {err.form}
            </p>
          )}
          <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={busy}>
            {mode === 'register' ? t('register') : t('login')}
          </button>
        </form>
        <p className="auth-switch">
          {mode === 'register' ? t('haveAccount') : t('noAccount')}{' '}
          <button className="link" onClick={() => switchMode(mode === 'register' ? 'login' : 'register')}>
            {mode === 'register' ? t('login') : t('register')}
          </button>
        </p>
      </motion.section>
      <p className="local-note">
        <ShieldCheck size={15} /> {t('localNote')}
      </p>
    </main>
  );
}
