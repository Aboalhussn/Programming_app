// Flat 2D illustrations (inline SVG): 2–3 blues + one warm accent.
const B1 = '#1D5CF5';
const B2 = '#6E9BFF';
const B3 = '#DCE7FF';
const ACC = '#FF8A3D';

export function PenIllustration({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <rect x="6" y="6" width="108" height="108" rx="28" fill={B3} />
      <path d="M22 86 C 30 40, 70 96, 98 34" fill="none" stroke={B2} strokeWidth="4" strokeLinecap="round" />
      <line x1="22" y1="86" x2="30" y2="46" stroke={B1} strokeWidth="2" strokeDasharray="3 3" />
      <line x1="98" y1="34" x2="86" y2="74" stroke={B1} strokeWidth="2" strokeDasharray="3 3" />
      <rect x="16" y="80" width="12" height="12" rx="3" fill="#fff" stroke={B1} strokeWidth="2.5" />
      <rect x="92" y="28" width="12" height="12" rx="3" fill="#fff" stroke={B1} strokeWidth="2.5" />
      <circle cx="30" cy="46" r="4.5" fill={B1} />
      <circle cx="86" cy="74" r="4.5" fill={B1} />
      <g transform="translate(60 58) rotate(-18)">
        <path d="M0 -30 C 8 -20 17 -9 18 2 C 19 9 15 15 10 19 L 6 24 L -6 24 L -10 19 C -15 15 -19 9 -18 2 C -17 -9 -8 -20 0 -30 Z" fill={B1} />
        <path d="M0 -30 C 8 -20 17 -9 18 2 C 19 9 15 15 10 19 L 6 24 L 0 24 Z" fill="#1447D6" />
        <line x1="0" y1="-26" x2="0" y2="-4" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="1" r="4.5" fill="#fff" />
        <rect x="-10" y="24" width="20" height="8" rx="3" fill={B2} />
      </g>
      <path d="M96 84 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill={ACC} />
    </svg>
  );
}

export function LaptopIllustration({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <rect x="6" y="6" width="108" height="108" rx="28" fill={B3} />
      <rect x="24" y="30" width="72" height="48" rx="7" fill="#0B1B3F" />
      <rect x="29" y="35" width="62" height="38" rx="4" fill={B1} />
      <path d="M50 46 L42 54 L50 62" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M70 46 L78 54 L70 62" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="63" y1="44" x2="57" y2="64" stroke={B3} strokeWidth="4" strokeLinecap="round" />
      <path d="M16 80 H104 L98 90 H22 Z" fill={B2} />
      <rect x="50" y="80" width="20" height="4" rx="2" fill="#fff" opacity=".7" />
      <path d="M94 20 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill={ACC} />
    </svg>
  );
}

export function CodeWindowIllustration() {
  return (
    <svg viewBox="0 0 320 170" width="100%" height="100%" aria-hidden="true" className="codewin-svg">
      <circle cx="40" cy="40" r="22" fill={B3} />
      <rect x="250" y="112" width="44" height="44" rx="12" fill={B3} />
      <rect x="70" y="18" width="180" height="128" rx="16" fill="#0B1B3F" />
      <rect x="70" y="18" width="180" height="26" rx="13" fill="#1A2D66" />
      <rect x="70" y="32" width="180" height="12" fill="#1A2D66" />
      <circle cx="88" cy="31" r="4" fill="#FF6B6B" />
      <circle cx="101" cy="31" r="4" fill="#FBBF24" />
      <circle cx="114" cy="31" r="4" fill="#4ADE80" />
      <rect x="88" y="58" width="46" height="7" rx="3.5" fill={B2} />
      <rect x="140" y="58" width="60" height="7" rx="3.5" fill="#7DD3FC" />
      <rect x="100" y="74" width="80" height="7" rx="3.5" fill="#A5B4FC" />
      <rect x="100" y="90" width="54" height="7" rx="3.5" fill={B2} />
      <rect x="160" y="90" width="40" height="7" rx="3.5" fill={ACC} />
      <rect x="88" y="106" width="70" height="7" rx="3.5" fill="#7DD3FC" />
      <rect x="88" y="122" width="34" height="7" rx="3.5" fill={B2} />
      <g transform="translate(262 40)">
        <rect x="-20" y="-20" width="40" height="40" rx="11" fill={B1} />
        <path d="M-6 -7 L-12 0 L-6 7 M6 -7 L12 0 L6 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M44 118 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill={ACC} />
    </svg>
  );
}

export function TrophyIllustration({ win = true, size = 150 }) {
  const cup = win ? '#FFC94A' : '#C7D3EE';
  const cupD = win ? '#F2A516' : '#A9B8DA';
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" aria-hidden="true">
      <circle className="ill-disc" cx="70" cy="70" r="64" fill={B3} />
      <path d="M44 34 H96 V58 C96 74 84 86 70 86 C56 86 44 74 44 58 Z" fill={cup} />
      <path d="M70 34 H96 V58 C96 74 84 86 70 86 Z" fill={cupD} />
      <path d="M44 42 H32 C32 58 40 64 48 64" fill="none" stroke={cup} strokeWidth="6" strokeLinecap="round" />
      <path d="M96 42 H108 C108 58 100 64 92 64" fill="none" stroke={cupD} strokeWidth="6" strokeLinecap="round" />
      <rect x="64" y="84" width="12" height="16" fill={cupD} />
      <rect x="50" y="98" width="40" height="12" rx="4" fill={B1} />
      <rect x="44" y="108" width="52" height="8" rx="4" fill="#1447D6" />
      <path d="M70 46 l3.5 7 7.5 1 -5.5 5.3 1.4 7.6 -6.9 -3.7 -6.9 3.7 1.4 -7.6 -5.5 -5.3 7.5 -1z" fill="#fff" opacity=".9" />
    </svg>
  );
}

export function Confetti({ count = 26 }) {
  const cols = [B1, B2, ACC, '#16A34A', '#FBBF24'];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: cols[i % cols.length],
            animationDelay: `${(i % 9) * 0.18}s`,
            animationDuration: `${2.4 + (i % 5) * 0.35}s`,
            transform: `rotate(${i * 29}deg)`,
          }}
        />
      ))}
    </div>
  );
}

// Soft decorative background shapes, fixed behind all content
export function BgShapes() {
  return (
    <div className="bg-shapes" aria-hidden="true">
      <span className="bs bs-blob1" />
      <span className="bs bs-blob2" />
      <span className="bs bs-ring" />
      <span className="bs bs-square" />
      <span className="bs bs-dots" />
    </div>
  );
}
