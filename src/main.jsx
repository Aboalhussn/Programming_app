import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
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
