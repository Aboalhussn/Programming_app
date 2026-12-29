import { useEffect, useRef, useState } from 'react';
import { Clock, ExternalLink, Play, X } from 'lucide-react';
import { useApp } from '../store.jsx';
import { inIframe } from '../lib/env.js';

const GRADS = [
  ['#1D5CF5', '#7DA6FF'],
  ['#0B1B3F', '#2563EB'],
  ['#4F46E5', '#60A5FA'],
  ['#0E7490', '#38BDF8'],
];

export default function VideoCard({ video, index = 0 }) {
  const { t } = useApp();
  const [thumbOk, setThumbOk] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [err, setErr] = useState(false);
  const frame = useRef(null);
  const sandboxed = inIframe();
  const watch = `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`;
  const [a, b] = GRADS[index % GRADS.length];

  useEffect(() => {
    if (!playing) return undefined;
    const onMsg = (e) => {
      if (!/youtube(-nocookie)?\.com$/.test(new URL(e.origin || 'http://x').hostname)) return;
      try {
        const d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        if (d?.event === 'onError' || (d?.event === 'infoDelivery' && d?.info?.errorCode)) setErr(true);
      } catch {
        /* ignore */
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [playing]);

  const onFrameLoad = () => {
    try {
      frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: video.id, channel: 'widget' }), '*');
      frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onError'], id: video.id, channel: 'widget' }), '*');
    } catch {
      /* ignore */
    }
  };

  const thumb = (
    <div className="vthumb" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
      <span className="vthumb-grid" aria-hidden="true" />
      {thumbOk && (
        <img
          src={`https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setThumbOk(false)}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth <= 120) setThumbOk(false); // YouTube's grey placeholder
          }}
        />
      )}
      <span className="vplay" aria-hidden="true">
        <Play size={22} fill="currentColor" />
      </span>
      {video.minutes > 0 && (
        <span className="vdur">
          <Clock size={12} /> {t('minutes', { n: video.minutes })}
        </span>
      )}
    </div>
  );

  return (
    <article className="vcard card">
      {playing && !sandboxed ? (
        <div className="vembed">
          {err ? (
            <div className="verr">
              <p>{t('videoError')}</p>
              <a className="btn btn-primary btn-sm" href={watch} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} /> {t('openYoutube')}
              </a>
            </div>
          ) : (
            <iframe
              ref={frame}
              onLoad={onFrameLoad}
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?enablejsapi=1&rel=0&modestbranding=1&playsinline=1&autoplay=1`}
              title={video.title}
              allow="fullscreen; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
          <button className="icon-btn vclose" onClick={() => setPlaying(false)} aria-label={t('close')}>
            <X size={18} />
          </button>
        </div>
      ) : sandboxed ? (
        <a className="vlink" href={watch} target="_blank" rel="noopener" aria-label={t('playVideo', { t: video.title })}>
          {thumb}
        </a>
      ) : (
        <button className="vlink" onClick={() => setPlaying(true)} aria-label={t('playVideo', { t: video.title })}>
          {thumb}
        </button>
      )}
      <div className="vmeta">
        <h3 dir="ltr">{video.title}</h3>
        <p dir="ltr">{video.channel}</p>
        <a className="vyt" href={watch} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={14} /> {t('openYoutube')}
        </a>
      </div>
    </article>
  );
}
