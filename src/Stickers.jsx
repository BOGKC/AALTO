import React from 'react';

/* ============================================================
   MENO Stickers — themed inline-SVG illustrations that replace
   all emoji. Zero network, zero credits, infinitely scalable.
   Bubbly-retro look: bold rounded shapes, jewel palette, a soft
   gloss highlight on each. viewBox is 0 0 48 48.
   ============================================================ */

const P = {
  accent: '#33d17a', accentDark: '#1C7A47',
  violet: '#9c52f2', violetDark: '#4E2585',
  blue: '#5C7FD6', blueDark: '#273F82',
  red: '#E0655A', redDark: '#8A2A20',
  purple: '#AB86E0', purpleDark: '#5F3F97',
  gold: '#F2C844', goldDark: '#9A7616',
  cream: '#F4EAD0', wood: '#B07A45', woodDark: '#7A4E28',
  water: '#4EC9E0', waterDark: '#1E7C99',
  white: '#EEF4FF', ink: '#1A2238', stone: '#9FB0CE',
};

// soft top gloss reused on round shapes
const Gloss = ({ cx = 18, cy = 15, rx = 8, ry = 4 }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#ffffff" opacity="0.35" />
);

const GLYPHS = {
  /* ---- vibes ---- */
  sun: (
    <g>
      {[...Array(8)].map((_, i) => (
        <rect key={i} x="22" y="2" width="4" height="9" rx="2" fill={P.gold}
          transform={`rotate(${i * 45} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="12" fill={P.gold} stroke={P.goldDark} strokeWidth="2" />
      <Gloss cx="20" cy="19" rx="6" ry="3" />
    </g>
  ),
  coin: (
    <g>
      <circle cx="24" cy="24" r="15" fill={P.gold} stroke={P.goldDark} strokeWidth="2.5" />
      <circle cx="24" cy="24" r="10.5" fill="none" stroke={P.goldDark} strokeWidth="1.5" opacity="0.7" />
      <text x="24" y="31" textAnchor="middle" fontSize="16" fontWeight="800" fill={P.goldDark} fontFamily="'Baloo 2', sans-serif">€</text>
      <Gloss cx="19" cy="16" rx="6" ry="3" />
    </g>
  ),
  cabin: (
    <g>
      <path d="M8 24 L24 11 L40 24 Z" fill={P.red} stroke={P.redDark} strokeWidth="2" strokeLinejoin="round" />
      <rect x="12" y="24" width="24" height="15" fill={P.wood} stroke={P.woodDark} strokeWidth="2" />
      <rect x="20" y="29" width="8" height="10" fill={P.woodDark} />
      <rect x="14" y="26" width="5" height="5" fill={P.gold} />
      <Gloss cx="18" cy="18" rx="4" ry="2" />
    </g>
  ),
  flag: (
    <g>
      <rect x="10" y="6" width="3" height="36" rx="1.5" fill={P.woodDark} />
      <rect x="13" y="8" width="27" height="19" fill={P.white} stroke={P.stone} strokeWidth="1" />
      <rect x="20" y="8" width="5" height="19" fill={P.blue} />
      <rect x="13" y="14" width="27" height="5" fill={P.blue} />
      <Gloss cx="17" cy="11" rx="3" ry="1.5" />
    </g>
  ),
  rain: (
    <g>
      <path d="M14 26 a8 8 0 0 1 1-15 a10 10 0 0 1 19 3 a7 7 0 0 1 -2 12 Z" fill={P.stone} stroke={P.blueDark} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="15" y="31" width="3.5" height="8" rx="1.75" fill={P.water} transform="rotate(12 16 35)" />
      <rect x="23" y="31" width="3.5" height="8" rx="1.75" fill={P.water} transform="rotate(12 24 35)" />
      <rect x="31" y="31" width="3.5" height="8" rx="1.75" fill={P.water} transform="rotate(12 32 35)" />
      <Gloss cx="18" cy="14" rx="5" ry="2.5" />
    </g>
  ),
  cloud: (
    <g>
      <path d="M14 32 a9 9 0 0 1 1-17 a11 11 0 0 1 21 3 a8 8 0 0 1 -2 14 Z" fill={P.stone} stroke={P.blueDark} strokeWidth="1.5" strokeLinejoin="round" />
      <Gloss cx="19" cy="18" rx="6" ry="3" />
    </g>
  ),

  /* ---- stop types ---- */
  bar: (
    <g>
      <path d="M12 10 L36 10 L26 25 L26 37 L22 37 L22 25 Z" fill={P.water} stroke={P.waterDark} strokeWidth="2" strokeLinejoin="round" />
      <rect x="17" y="37" width="14" height="3" rx="1.5" fill={P.waterDark} />
      <circle cx="30" cy="15" r="2.5" fill={P.red} />
      <Gloss cx="20" cy="14" rx="4" ry="2" />
    </g>
  ),
  park: (
    <g>
      <rect x="22" y="24" width="4" height="15" fill={P.woodDark} />
      <circle cx="24" cy="18" r="13" fill={P.accent} stroke={P.accentDark} strokeWidth="2" />
      <circle cx="17" cy="22" r="7" fill={P.accent} stroke={P.accentDark} strokeWidth="2" />
      <circle cx="31" cy="22" r="7" fill={P.accent} stroke={P.accentDark} strokeWidth="2" />
      <Gloss cx="20" cy="13" rx="5" ry="2.5" />
    </g>
  ),
  cafe: (
    <g>
      <path d="M11 20 h22 v8 a11 11 0 0 1 -22 0 Z" fill={P.cream} stroke={P.woodDark} strokeWidth="2" />
      <path d="M33 21 a5 5 0 0 1 0 10" fill="none" stroke={P.woodDark} strokeWidth="2" />
      <rect x="8" y="34" width="30" height="3" rx="1.5" fill={P.woodDark} />
      <path d="M18 12 q3 3 0 6 M24 12 q3 3 0 6" stroke={P.stone} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Gloss cx="17" cy="24" rx="4" ry="2" />
    </g>
  ),
  sauna: (
    <g>
      <path d="M12 20 q12 -6 24 0 v16 q-12 5 -24 0 Z" fill={P.wood} stroke={P.woodDark} strokeWidth="2" strokeLinejoin="round" />
      <rect x="16" y="24" width="16" height="2.5" rx="1.25" fill={P.woodDark} opacity="0.6" />
      <rect x="16" y="29" width="16" height="2.5" rx="1.25" fill={P.woodDark} opacity="0.6" />
      <path d="M18 13 q3 3 0 6 M24 11 q3 3 0 6 M30 13 q3 3 0 6" stroke={P.red} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Gloss cx="19" cy="21" rx="5" ry="2" />
    </g>
  ),
  lake: (
    <g>
      <circle cx="34" cy="14" r="6" fill={P.gold} />
      <rect x="7" y="24" width="34" height="15" rx="4" fill={P.water} stroke={P.waterDark} strokeWidth="2" />
      <path d="M10 29 q4 -3 8 0 t8 0 t8 0" stroke={P.white} strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M10 34 q4 -3 8 0 t8 0 t8 0" stroke={P.white} strokeWidth="1.5" fill="none" opacity="0.5" />
    </g>
  ),
  activity: (
    <g>
      <path d="M26 4 L12 27 L22 27 L20 44 L36 20 L25 20 Z" fill={P.accent} stroke={P.accentDark} strokeWidth="2" strokeLinejoin="round" />
      <Gloss cx="20" cy="14" rx="4" ry="2" />
    </g>
  ),
  museum: (
    <g>
      <path d="M6 16 L24 6 L42 16 Z" fill={P.blue} stroke={P.blueDark} strokeWidth="2" strokeLinejoin="round" />
      <rect x="9" y="18" width="4" height="16" fill={P.stone} />
      <rect x="18" y="18" width="4" height="16" fill={P.stone} />
      <rect x="26" y="18" width="4" height="16" fill={P.stone} />
      <rect x="35" y="18" width="4" height="16" fill={P.stone} />
      <rect x="6" y="35" width="36" height="5" rx="1.5" fill={P.blueDark} />
      <Gloss cx="18" cy="12" rx="5" ry="2" />
    </g>
  ),

  /* ---- misc ---- */
  city: (
    <g>
      <rect x="8" y="18" width="10" height="21" fill={P.blue} stroke={P.blueDark} strokeWidth="1.5" />
      <rect x="19" y="10" width="11" height="29" fill={P.purple} stroke={P.purpleDark} strokeWidth="1.5" />
      <rect x="31" y="22" width="9" height="17" fill={P.accent} stroke={P.accentDark} strokeWidth="1.5" />
      {[22, 22, 28, 28].map((x, i) => <rect key={i} x={x} y={15 + (i % 2) * 6} width="3" height="3" fill={P.gold} />)}
      <rect x="11" y="22" width="3" height="3" fill={P.gold} /><rect x="34" y="26" width="3" height="3" fill={P.gold} />
      <Gloss cx="14" cy="21" rx="3" ry="1.5" />
    </g>
  ),
  compass: (
    <g>
      <circle cx="24" cy="24" r="16" fill={P.blue} stroke={P.blueDark} strokeWidth="2.5" />
      <path d="M24 12 L28 24 L24 36 L20 24 Z" fill={P.white} />
      <path d="M24 12 L28 24 L24 24 Z" fill={P.red} />
      <circle cx="24" cy="24" r="2.5" fill={P.gold} />
      <Gloss cx="19" cy="16" rx="5" ry="2.5" />
    </g>
  ),
  sparkle: (
    <g>
      <path d="M24 4 L28 20 L44 24 L28 28 L24 44 L20 28 L4 24 L20 20 Z" fill={P.violet} stroke={P.violetDark} strokeWidth="1.5" strokeLinejoin="round" />
      <Gloss cx="20" cy="18" rx="3" ry="1.5" />
    </g>
  ),
};

export function Sticker({ name, size = 32, style }) {
  const glyph = GLYPHS[name] || GLYPHS.sparkle;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: 'block', ...style }} aria-hidden="true">
      {glyph}
    </svg>
  );
}

/* ============================================================
   Avatars — 6 bubbly character faces. Coloured discs with a
   simple face + one accessory each. Used for user + friends.
   ============================================================ */
const AV = [
  { bg: '#3E5FB0', bg2: '#273F82', acc: '#33ff7d' }, // headphones
  { bg: '#8B63C7', bg2: '#5F3F97', acc: '#F2C844' }, // astronaut visor
  { bg: '#C24638', bg2: '#8A2A20', acc: '#F4EAD0' }, // beret
  { bg: '#1FCB63', bg2: '#0C6E38', acc: '#EEF4FF' }, // cap
  { bg: '#D6A82C', bg2: '#9A7616', acc: '#5C7FD6' }, // glasses
  { bg: '#4EC9E0', bg2: '#1E7C99', acc: '#8A2A20' }, // hair tuft
];

function Face({ acc }) {
  return (
    <g>
      <ellipse cx="24" cy="28" rx="12" ry="11" fill="#F6D4B0" />
      <circle cx="19.5" cy="27" r="1.8" fill="#2A2338" />
      <circle cx="28.5" cy="27" r="1.8" fill="#2A2338" />
      <path d="M20 32 q4 3.5 8 0" stroke="#2A2338" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="20" cy="15" rx="7" ry="4" fill="#ffffff" opacity="0.18" />
    </g>
  );
}

export function Avatar({ index = 0, size = 40, src }) {
  if (src) return <img src={src} width={size} height={size} alt="" style={{ display: 'block', width: size, height: size, objectFit: 'cover' }} />;
  const a = AV[((index % AV.length) + AV.length) % AV.length];
  const accessory = () => {
    switch (index % AV.length) {
      case 0: return <g><path d="M12 24 a12 12 0 0 1 24 0" fill="none" stroke={a.acc} strokeWidth="3" /><rect x="9" y="23" width="5" height="8" rx="2.5" fill={a.acc} /><rect x="34" y="23" width="5" height="8" rx="2.5" fill={a.acc} /></g>;
      case 1: return <path d="M14 24 q10 -8 20 0 l0 4 q-10 5 -20 0 Z" fill={a.acc} opacity="0.85" />;
      case 2: return <ellipse cx="26" cy="15" rx="10" ry="4" fill={a.acc} transform="rotate(-12 26 15)" />;
      case 3: return <g><path d="M13 18 a11 8 0 0 1 22 0 Z" fill={a.acc} /><rect x="33" y="16" width="7" height="3" rx="1.5" fill={a.acc} /></g>;
      case 4: return <g><circle cx="19.5" cy="27" r="4" fill="none" stroke={a.acc} strokeWidth="2" /><circle cx="28.5" cy="27" r="4" fill="none" stroke={a.acc} strokeWidth="2" /><path d="M23.5 27 h1" stroke={a.acc} strokeWidth="2" /></g>;
      default: return <path d="M16 17 q3 -6 8 -5 q5 -1 8 5 q-8 -3 -16 0 Z" fill={a.acc} />;
    }
  };
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: 'block' }} aria-hidden="true">
      <defs>
        <radialGradient id={`avg${index}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor={a.bg} />
          <stop offset="100%" stopColor={a.bg2} />
        </radialGradient>
      </defs>
      <rect width="48" height="48" fill={`url(#avg${index})`} />
      <Face acc={a.acc} />
      {accessory()}
    </svg>
  );
}
