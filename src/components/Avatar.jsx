import { useEffect, useState } from 'react';
import { getImage } from '../lib/db.js';

export const AVATAR_PRESETS = [
  ['#4D86FF', '#1D5CF5', 0],
  ['#7DD3FC', '#2563EB', 1],
  ['#A78BFA', '#4F46E5', 2],
  ['#5EEAD4', '#0D9488', 0],
  ['#FDBA74', '#F97316', 1],
  ['#F9A8D4', '#DB2777', 2],
  ['#86EFAC', '#16A34A', 1],
  ['#CBD5E1', '#334155', 0],
];

export function PresetAvatar({ index = 0, size = 56 }) {
  const [a, b, shape] = AVATAR_PRESETS[index % AVATAR_PRESETS.length];
  const id = 'av' + index;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <radialGradient id={id + 'h'} cx="0.3" cy="0.25" r="0.6">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="32" fill={`url(#${id})`} />
      {shape === 0 && <circle cx="32" cy="38" r="17" fill="#fff" opacity=".95" />}
      {shape === 1 && <rect x="15" y="22" width="34" height="32" rx="12" fill="#fff" opacity=".95" />}
      {shape === 2 && <path d="M32 18 L52 52 H12 Z" fill="#fff" opacity=".95" strokeLinejoin="round" />}
      <circle cx="26" cy="38" r="2.8" fill="#0B1B3F" />
      <circle cx="38" cy="38" r="2.8" fill="#0B1B3F" />
      <path d="M27 45 q5 4 10 0" stroke="#0B1B3F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <rect width="64" height="64" rx="32" fill={`url(#${id}h)`} />
    </svg>
  );
}

export function useImageURL(key) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    let u = null;
    let alive = true;
    if (!key) {
      setUrl(null);
      return undefined;
    }
    getImage(key).then((blob) => {
      if (!alive || !blob) return;
      u = URL.createObjectURL(blob);
      setUrl(u);
    });
    return () => {
      alive = false;
      if (u) URL.revokeObjectURL(u);
    };
  }, [key]);
  return url;
}

export default function Avatar({ user, size = 56 }) {
  const av = user?.avatar || { type: 'preset', index: 0 };
  const url = useImageURL(av.type === 'photo' ? av.key : null);
  return (
    <span className="avatar" style={{ width: size, height: size }}>
      {av.type === 'photo' && url ? <img src={url} alt="" width={size} height={size} /> : <PresetAvatar index={av.index || 0} size={size} />}
    </span>
  );
}
