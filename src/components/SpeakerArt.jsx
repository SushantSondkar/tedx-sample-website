/**
 * Deterministic abstract SVG portrait/badge artwork seeded from the speaker's name.
 * Uses TED red and warm editorial tones with zero external image assets.
 */

const PALETTES = [
  ['#eb0028', '#ff6b4a', '#ffe4be', '#1c060b'],
  ['#b80020', '#f59e0b', '#fff0d6', '#1a0a04'],
  ['#d60036', '#ff5e7e', '#ffd9c7', '#1e0610'],
  ['#c41e1e', '#f5b971', '#ffefd1', '#1a0c05'],
  ['#9e001b', '#ff3b5c', '#ffd6a5', '#160408'],
];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function SpeakerArt({ name, size = 72, className = '' }) {
  const seed = hashString(name);
  const rand = (offset) => {
    const x = Math.sin(seed + offset * 97.31) * 10000;
    return x - Math.floor(x);
  };

  const [primary, secondary, warm, dark] = PALETTES[seed % PALETTES.length];
  const gradId = `sp-grad-${seed}`;
  const orbId = `sp-orb-${seed}`;

  const cx1 = 22 + Math.round(rand(1) * 56);
  const cy1 = 20 + Math.round(rand(2) * 55);
  const r1 = 22 + Math.round(rand(3) * 18);

  const cx2 = 18 + Math.round(rand(4) * 64);
  const cy2 = 22 + Math.round(rand(5) * 58);
  const r2 = 12 + Math.round(rand(6) * 14);

  const angle = Math.round(rand(7) * 160) - 80;
  const arcY = 30 + Math.round(rand(8) * 40);

  return (
    <svg
      className={`speaker-art ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={dark} />
          <stop offset="55%" stopColor={primary} stopOpacity="0.88" />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <radialGradient id={orbId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={warm} stopOpacity="0.95" />
          <stop offset="52%" stopColor={secondary} stopOpacity="0.8" />
          <stop offset="100%" stopColor={primary} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="100" height="100" rx="22" fill={`url(#${gradId})`} />

      {/* Spotlight wedge */}
      <g transform={`rotate(${angle} 50 50)`}>
        <polygon points="50,-8 10,108 90,108" fill={warm} fillOpacity="0.16" />
      </g>

      {/* Primary luminous orb */}
      <circle cx={cx1} cy={cy1} r={r1} fill={`url(#${orbId})`} />

      {/* Secondary geometric ring */}
      <circle
        cx={cx2}
        cy={cy2}
        r={r2}
        fill="none"
        stroke={warm}
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />

      {/* Horizon sweep arc */}
      <path
        d={`M -6 ${arcY + 26} Q 50 ${arcY - 22} 106 ${arcY + 18}`}
        fill="none"
        stroke={warm}
        strokeOpacity="0.5"
        strokeWidth="1.4"
      />

      {/* Crisp spark dot */}
      <circle cx={18 + Math.round(rand(9) * 64)} cy={18 + Math.round(rand(10) * 60)} r="3" fill={warm} />
      <rect x="0.75" y="0.75" width="98.5" height="98.5" rx="21.25" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
    </svg>
  );
}
