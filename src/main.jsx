import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './desktop.css';
import { initAudioUnlock } from './lib/sound.js';
import { inIframe, isNative } from './lib/env.js';

initAudioUnlock();
createRoot(document.getElementById('root')).render(<App />);

// Service worker: production PWA build only, never in the single-file preview, iframes or native shell
if (import.meta.env.PROD && !__SINGLE__ && !inIframe() && !isNative() && 'serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Web/PWA: a full-screen video turns to landscape (the APK does this natively in MainActivity.java)
if (!isNative()) {
  document.addEventListener('fullscreenchange', () => {
    const o = window.screen?.orientation;
    if (document.fullscreenElement) o?.lock?.('landscape')?.catch(() => {});
    else {
      try { o?.unlock?.(); } catch { /* not supported */ }
    }
  });
}
