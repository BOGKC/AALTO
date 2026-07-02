import React, { useState, useEffect, useRef } from 'react';
import {
  Bell, Trash2, Share2, Save, Plus, Search, MapPin, Users, Wallet,
  Target, Rocket, RefreshCw, Zap, PiggyBank, X, Minus, Square,
  Settings, User, Map, ClipboardList, ExternalLink, Check, Info,
  AlertTriangle, ChevronDown, ChevronUp, Loader2,
} from 'lucide-react';

/* ============================================================
   MENO — Finnish Summer Hangout Agent
   Dark premium + Y2K desktop. Single-file React app.
   ============================================================ */

const C = {
  blue: '#3D5A99', blueLight: '#5472B8', blueDark: '#2A3F6F',
  red: '#A83830', redLight: '#C4534A', redDark: '#7A2520',
  purple: '#7B5EA7', purpleLight: '#9B7EC7', purpleDark: '#5A4180',
  gold: '#C9A227', goldLight: '#E8BD3A', goldDark: '#9A7A1A',
  void: '#070B14', surface: '#0D1626', elevated: '#131F35',
  panel: '#1A2842', border: '#243552', borderBright: '#2E4268',
  cyan: '#2DDCBE', glowPurple: '#A855F7', pink: '#EC4899',
  textPrimary: '#F0F4FF', textSecondary: '#8B9EC7', textMuted: '#4A5E82',
  textInverse: '#0D1626', green: '#22C55E', yellow: '#EAB308',
};

const VIBES = [
  { id: 'terassikeli',   label: 'Terassikeli',      emoji: '☀️', color: C.cyan,   desc: 'Terrace weather. Get outside.' },
  { id: 'broke-student', label: 'Broke Student',    emoji: '💸', color: C.gold,   desc: 'Max fun, min euros.' },
  { id: 'mokki',         label: 'Mökki Energy',     emoji: '🏕️', color: C.purple, desc: 'Lake, sauna, slow day.' },
  { id: 'show-around',   label: 'Show Them Around', emoji: '🇫🇮', color: C.blue,   desc: 'Impress your visitors.' },
  { id: 'rainy-rescue',  label: 'Rainy Day Rescue', emoji: '☔', color: C.red,    desc: 'Plan B hits different.' },
];

const CITIES = ['Helsinki', 'Tampere', 'Turku', 'Oulu', 'Espoo', 'Lahti', 'Kuopio', 'Rovaniemi'];

const AVATARS = ['🧑‍💻', '👩‍🎤', '🧑‍🚀', '👩‍🎨', '🧑‍💼', '👩‍💻', '🧑‍🎓', '🧑‍🍳', '🦊', '🐺'];

const MOCK_FRIENDS = [
  { id: 1, name: 'Liisa K.',  avatar: '👩‍🎤', city: 'Helsinki', status: 'online',  lastPlan: 'Terrace Tour HKI' },
  { id: 2, name: 'Mikael T.', avatar: '🧑‍🚀', city: 'Tampere',  status: 'online',  lastPlan: 'Broke & Blissful' },
  { id: 3, name: 'Sofia R.',  avatar: '👩‍🎨', city: 'Turku',    status: 'offline', lastPlan: 'Mökki Sunday' },
  { id: 4, name: 'Aleksi V.', avatar: '🧑‍💼', city: 'Espoo',    status: 'away',    lastPlan: 'Show Them Around' },
  { id: 5, name: 'Nora P.',   avatar: '👩‍💻', city: 'Oulu',     status: 'online',  lastPlan: 'Rainy Day Rescue' },
];

const MOCK_PLANS = [
  { id: 1, title: 'Terrace Tour HKI',   city: 'Helsinki', vibe: '☀️', cost: 45, date: 'Jun 28', stops: 3 },
  { id: 2, title: 'Broke & Blissful',   city: 'Tampere',  vibe: '💸', cost: 22, date: 'Jun 22', stops: 2 },
  { id: 3, title: 'Mökki Sunday Vibes', city: 'Espoo',    vibe: '🏕️', cost: 18, date: 'Jun 15', stops: 2 },
];

const MOCK_ACTIVITY = [
  { id: 1, avatar: '👩‍🎤', text: 'Liisa saved a plan in Helsinki', time: '2h ago' },
  { id: 2, avatar: '🧑‍🚀', text: 'Mikael built Broke & Blissful', time: '5h ago' },
  { id: 3, avatar: '👩‍🎨', text: 'Sofia explored Turku terraces', time: '8h ago' },
  { id: 4, avatar: '🧑‍💻', text: 'You generated Mökki Sunday Vibes', time: 'yesterday' },
  { id: 5, avatar: '👩‍💻', text: 'Nora invited you to Rainy Day Rescue', time: '2d ago' },
];

const FALLBACK_PLAN = {
  title: 'Kallio Terrace Crawl',
  summary: 'A sunny stroll through Helsinki\'s liveliest neighbourhood, chained for good vibes and a fair split.',
  weather: 'sunny',
  totalCost: 42,
  stops: [
    { name: 'Mbar (Lasipalatsi)', type: 'bar', time: '15:00-16:30', cost: 18, why: 'Iconic sunny terrace to kick things off.' },
    { name: 'Sinebrychoff Park', type: 'park', time: '16:45-18:00', cost: 6, why: 'Grab picnic beers, soak up the sun for free.' },
    { name: 'Siltanen', type: 'bar', time: '18:15-20:00', cost: 18, why: 'Rooftop-ish courtyard to close out the evening.' },
  ],
};

const CITY_WEATHER = {
  Helsinki: '22°C ☀️', Tampere: '20°C 🌤️', Turku: '21°C ☀️', Oulu: '17°C 🌥️',
  Espoo: '22°C ☀️', Lahti: '19°C 🌤️', Kuopio: '18°C 🌦️', Rovaniemi: '15°C 🌧️',
};

const MODEL = 'claude-sonnet-4-5';

/* ---------- global style injection ---------- */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Dynapuff:wght@400;500;600;700&display=swap');
html, body, #root, *, *::before, *::after {
  font-family: 'DynaPuff', system-ui, sans-serif;
  box-sizing: border-box;
}
html, body, #root { margin: 0; padding: 0; height: 100%; background: ${C.void}; }
button { font-family: inherit; cursor: pointer; }
input, select, textarea { font-family: inherit; }

@keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes scaleIn { from { opacity: 0; transform: scale(0.6); } to { opacity: 1; transform: scale(1); } }
@keyframes glowPulse { 0%,100% { box-shadow: 0 0 0 0 ${C.cyan}44; } 50% { box-shadow: 0 0 20px 6px ${C.cyan}22; } }
@keyframes goldPulse { 0%,100% { box-shadow: 0 0 0 0 ${C.gold}66; } 50% { box-shadow: 0 0 16px 4px ${C.gold}22; } }
@keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
@keyframes shimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
@keyframes slideRight { from { opacity: 0; transform: translateX(32px); } to { opacity: 1; transform: translateX(0); } }
@keyframes ping { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(2.5); opacity: 0; } }

::-webkit-scrollbar { width: 8px; height: 8px; background: ${C.surface}; }
::-webkit-scrollbar-thumb { background: ${C.border}; }
::-webkit-scrollbar-thumb:hover { background: ${C.borderBright}; }

*:focus-visible { outline: 3px solid ${C.blue}; outline-offset: 3px; }

.meno-hover { transition: all 0.15s ease; }
.meno-hover:active { transform: translateY(1px); }

.range-slider { -webkit-appearance: none; appearance: none; width: 100%; height: 6px;
  background: linear-gradient(135deg, ${C.blue}, ${C.purple});
  border-top: 2px solid ${C.surface}; border-left: 2px solid ${C.surface};
  border-bottom: 2px solid ${C.borderBright}; border-right: 2px solid ${C.borderBright};
  outline: none; cursor: pointer; }
.range-slider::-webkit-slider-thumb { -webkit-appearance: none; appearance: none;
  width: 18px; height: 18px; background: ${C.gold};
  border-top: 2px solid ${C.goldLight}; border-left: 2px solid ${C.goldLight};
  border-bottom: 2px solid ${C.goldDark}; border-right: 2px solid ${C.goldDark};
  cursor: pointer; }
.range-slider::-moz-range-thumb { width: 18px; height: 18px; background: ${C.gold};
  border-top: 2px solid ${C.goldLight}; border-left: 2px solid ${C.goldLight};
  border-bottom: 2px solid ${C.goldDark}; border-right: 2px solid ${C.goldDark};
  border-radius: 0; cursor: pointer; }

@media (max-width: 640px) {
  .meno-sidebar { display: none !important; }
  .meno-tabbar { display: flex !important; }
  .meno-main { padding-bottom: 64px !important; }
  .meno-feature-row, .meno-vibe-row { grid-template-columns: 1fr !important; }
}
.meno-tabbar { display: none; }
`;

/* ---------- reusable bevel helpers ---------- */
const raisedBevel = {
  borderTop: `2px solid ${C.borderBright}`,
  borderLeft: `2px solid ${C.borderBright}`,
  borderBottom: `2px solid ${C.surface}`,
  borderRight: `2px solid ${C.surface}`,
};
const insetBevel = {
  borderTop: `2px solid ${C.surface}`,
  borderLeft: `2px solid ${C.surface}`,
  borderBottom: `2px solid ${C.borderBright}`,
  borderRight: `2px solid ${C.borderBright}`,
};

/* ============================================================
   Ambient background orbs
   ============================================================ */
function Orbs() {
  const orb = (color, size, top, left, dur) => ({
    position: 'absolute', width: size, height: size, top, left,
    background: `radial-gradient(circle, ${color}, transparent 70%)`,
    filter: 'blur(40px)', animation: `float ${dur}s ease-in-out infinite`,
    pointerEvents: 'none',
  });
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      <div style={orb(`${C.cyan}15`, 480, '-10%', '-8%', 7)} />
      <div style={orb(`${C.glowPurple}15`, 520, '40%', '65%', 9)} />
      <div style={orb(`${C.blue}15`, 440, '70%', '10%', 11)} />
    </div>
  );
}

/* ============================================================
   MENO logo mark (2x2 squares)
   ============================================================ */
function LogoMark({ size = 18 }) {
  const sq = (bg) => ({ width: size, height: size, background: bg });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${size}px ${size}px`, gridTemplateRows: `${size}px ${size}px`, gap: 0, animation: 'scaleIn 0.4s ease' }}>
      <div style={sq(C.blue)} />
      <div style={sq(C.red)} />
      <div style={sq(C.purple)} />
      <div style={sq(C.gold)} />
    </div>
  );
}

/* ============================================================
   Toast
   ============================================================ */
function Toast({ notification, onDone }) {
  useEffect(() => {
    if (!notification) return;
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [notification, onDone]);
  if (!notification) return null;
  const map = {
    success: { color: C.green, Icon: Check },
    error: { color: C.red, Icon: AlertTriangle },
    info: { color: C.cyan, Icon: Info },
  };
  const { color, Icon } = map[notification.type] || map.info;
  return (
    <div style={{
      position: 'fixed', top: 20, right: 20, zIndex: 1000,
      background: C.elevated, borderLeft: `3px solid ${color}`,
      padding: '12px 18px', minWidth: 220, display: 'flex', alignItems: 'center', gap: 10,
      boxShadow: '0 8px 24px #00000066', animation: 'slideRight 0.25s ease',
    }}>
      <Icon size={16} color={color} />
      <span style={{ fontSize: 13, color: C.textPrimary }}>{notification.msg}</span>
    </div>
  );
}

/* ============================================================
   Window chrome (Win95/XP style)
   ============================================================ */
function WindowChrome({ title, titleColor = C.blue, onClose, children, maxWidth = 520 }) {
  return (
    <div style={{
      maxWidth, width: '100%', margin: '0 auto', background: C.elevated,
      ...raisedBevel, animation: 'fadeUp 0.3s ease both', position: 'relative', zIndex: 1,
    }}>
      <div style={{
        height: 26, background: `linear-gradient(90deg, ${titleColor}, ${C.blueDark})`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 4px 0 8px',
      }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#fff', letterSpacing: '0.02em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</span>
        <div style={{ display: 'flex', gap: 3 }}>
          <WinBtn Icon={Minus} hover={C.gold} />
          <WinBtn Icon={Square} hover={C.blueLight} iconSize={9} />
          <WinBtn Icon={X} hover={C.red} onClick={onClose} />
        </div>
      </div>
      <div style={{ background: C.elevated, padding: 20 }}>{children}</div>
    </div>
  );
}
function WinBtn({ Icon, hover, onClick, iconSize = 12 }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      className="meno-hover"
      style={{
        width: 18, height: 18, background: h ? hover : C.panel, ...raisedBevel,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
      }}>
      <Icon size={iconSize} color={h && hover === C.red ? '#fff' : C.textPrimary} />
    </button>
  );
}

/* ============================================================
   Beveled gold CTA button
   ============================================================ */
function GoldButton({ children, onClick, disabled, style, full }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick} disabled={disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      className="meno-hover"
      style={{
        width: full ? '100%' : 'auto', padding: '10px 18px',
        background: disabled ? C.border : (h ? `linear-gradient(135deg, ${C.goldLight}, ${C.gold})` : `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`),
        color: disabled ? C.textMuted : C.textInverse, fontWeight: 700,
        borderTop: `2px solid ${disabled ? C.borderBright : C.goldLight}`,
        borderLeft: `2px solid ${disabled ? C.borderBright : C.goldLight}`,
        borderBottom: `2px solid ${disabled ? C.surface : C.goldDark}`,
        borderRight: `2px solid ${disabled ? C.surface : C.goldDark}`,
        animation: disabled ? 'none' : 'goldPulse 2.5s ease-in-out infinite',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        ...style,
      }}>
      {children}
    </button>
  );
}

/* ============================================================
   Outline button
   ============================================================ */
function OutlineButton({ children, onClick, color = C.cyan, style }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      className="meno-hover"
      style={{
        padding: '8px 14px', background: h ? `${color}18` : 'transparent',
        color, border: `1px solid ${color}`, fontWeight: 600, fontSize: 12,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, ...style,
      }}>
      {children}
    </button>
  );
}

/* ============================================================
   LOADING SCREEN
   ============================================================ */
function LoadingScreen({ onDone }) {
  const [barW, setBarW] = useState(0);
  const [typed, setTyped] = useState('');
  const [fading, setFading] = useState(false);
  const full = 'Scanning Finnish summer vibes...';

  useEffect(() => {
    const raf = requestAnimationFrame(() => setBarW(100));
    let i = 0;
    const typer = setInterval(() => {
      i++; setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(typer);
    }, 55);
    const fade = setTimeout(() => setFading(true), 2500);
    const done = setTimeout(onDone, 2800);
    return () => { cancelAnimationFrame(raf); clearInterval(typer); clearTimeout(fade); clearTimeout(done); };
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: C.void, zIndex: 2000,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      opacity: fading ? 0 : 1, transition: 'opacity 0.3s ease', overflow: 'hidden',
    }}>
      <Orbs />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(${C.panel}22 1px, transparent 1px)`,
        backgroundSize: '40px 40px', pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <LogoMark size={18} />
        <div style={{ fontSize: 64, fontWeight: 700, color: C.cyan, animation: 'fadeUp 0.5s ease 0.2s both', marginTop: 20, lineHeight: 1, letterSpacing: '-0.02em' }}>MENO</div>
        <div style={{ fontSize: 14, color: C.textSecondary, animation: 'fadeUp 0.5s ease 0.4s both', marginTop: 8 }}>Finnish Summer Hangout Agent</div>
        <div style={{ width: 200, height: 4, background: C.panel, marginTop: 28, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${barW}%`, background: `linear-gradient(90deg, ${C.cyan}, ${C.glowPurple})`, transition: 'width 2.2s ease' }} />
        </div>
        <div style={{ fontSize: 11, color: C.textMuted, marginTop: 14, minHeight: 14 }}>
          {typed}<span style={{ animation: 'blink 1s step-end infinite' }}>▌</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   LANDING
   ============================================================ */
function Landing({ onEnter, setInputsVibe }) {
  const feature = (icon, title, body, delay) => {
    const [h, setH] = useState(false);
    return (
      <div
        onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
        className="meno-hover"
        style={{
          background: h ? C.panel : C.elevated, border: `1px solid ${h ? `${C.cyan}44` : C.border}`,
          padding: 24, animation: `fadeUp 0.4s ease ${delay}ms both`,
          transform: h ? 'translateY(-4px) scale(1.01)' : 'none',
        }}>
        <div style={{ fontSize: 28 }}>{icon}</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginTop: 10 }}>{title}</div>
        <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 6, lineHeight: 1.5 }}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{ minHeight: '100vh', background: C.surface, position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      {/* navbar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 10, background: `${C.void}CC`,
        backdropFilter: 'blur(12px)', borderBottom: `1px solid ${C.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 24px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <LogoMark size={12} />
          <span style={{ fontSize: 18, fontWeight: 700, color: C.cyan }}>MENO</span>
        </div>
        <GoldButton onClick={onEnter} style={{ padding: '8px 16px', fontSize: 12 }}>Enter App</GoldButton>
      </div>

      {/* hero */}
      <div style={{
        position: 'relative', zIndex: 1, minHeight: '75vh', padding: '60px 24px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 1100, margin: '0 auto',
      }}>
        <div style={{
          position: 'absolute', top: 40, right: 24, background: C.panel,
          border: `1px solid ${C.cyan}44`, padding: '6px 14px', fontSize: 11, color: C.cyan,
          animation: 'float 6s ease-in-out infinite',
        }}>🧊 Build Night 2 · Startup Sauna</div>

        {/* decorative platform silhouettes */}
        <svg width="100%" height="220" viewBox="0 0 800 220" style={{ position: 'absolute', bottom: 20, left: 0, opacity: 0.5, pointerEvents: 'none' }}>
          <rect x="60" y="120" width="180" height="30" fill={C.panel} stroke={`${C.cyan}44`} />
          <rect x="300" y="80" width="220" height="30" fill={C.panel} stroke={`${C.cyan}55`} />
          <rect x="560" y="140" width="160" height="30" fill={C.panel} stroke={`${C.cyan}33`} />
          <rect x="180" y="180" width="120" height="24" fill={C.panel} stroke={`${C.cyan}33`} />
        </svg>

        <h1 style={{ fontSize: 'clamp(40px, 7vw, 64px)', fontWeight: 700, color: C.textPrimary, margin: 0, letterSpacing: '-0.02em', animation: 'fadeUp 0.5s ease both', lineHeight: 1.05 }}>
          Stop Asking. <span style={{ color: C.cyan }}>Start Going.</span>
        </h1>
        <p style={{ fontSize: 14, color: C.textSecondary, maxWidth: 520, marginTop: 18, lineHeight: 1.6, animation: 'fadeUp 0.5s ease 0.1s both' }}>
          MENO kills the group chat. Give it your crew, your budget, and your vibe — it builds a real Finnish summer plan with actual places in seconds.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 26, flexWrap: 'wrap', animation: 'fadeUp 0.5s ease 0.2s both' }}>
          <GoldButton onClick={onEnter}><Rocket size={16} /> Build a Plan</GoldButton>
          <OutlineButton onClick={onEnter} style={{ padding: '10px 18px', fontSize: 13 }}>See How It Works</OutlineButton>
        </div>
      </div>

      {/* feature row */}
      <div className="meno-feature-row" style={{
        position: 'relative', zIndex: 1, maxWidth: 1100, margin: '0 auto', padding: '0 24px 40px',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16,
      }}>
        {feature('🧭', 'Real Finnish Places', 'Finds actual bars, parks, saunas, and lakeside spots — not made-up venues.', 0)}
        {feature('☀️', 'Weather-Aware', 'Checks the forecast. Sunny = terraces. Rainy = indoor rescue mode. Automatically.', 80)}
        {feature('💸', 'Budget Math', 'Total group budget. Split it across stops. Tells you if you\'re over before you spend.', 160)}
      </div>

      {/* vibes preview */}
      <div className="meno-vibe-row" style={{
        position: 'relative', zIndex: 1, maxWidth: 1100, margin: '0 auto', padding: '0 24px 60px',
        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12,
      }}>
        {VIBES.map((v, i) => <VibePreviewCard key={v.id} v={v} i={i} onClick={() => { setInputsVibe(v.id); onEnter(); }} />)}
      </div>

      <div style={{ background: C.void, textAlign: 'center', padding: '20px', fontSize: 10, color: C.textMuted, position: 'relative', zIndex: 1 }}>
        MENO · Built for Build Night 2 · Startup Sauna · July 2026
      </div>
    </div>
  );
}
function VibePreviewCard({ v, i, onClick }) {
  const [h, setH] = useState(false);
  return (
    <div
      onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      className="meno-hover"
      style={{
        background: C.elevated, border: `1px solid ${h ? v.color : C.border}`,
        boxShadow: h ? `0 0 16px ${v.color}44` : 'none', padding: 16, textAlign: 'center',
        animation: `fadeUp 0.4s ease ${i * 80}ms both`,
      }}>
      <div style={{ fontSize: 32 }}>{v.emoji}</div>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, marginTop: 8 }}>{v.label}</div>
      <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4, lineHeight: 1.4 }}>{v.desc}</div>
    </div>
  );
}

/* ============================================================
   SIDEBAR + shell
   ============================================================ */
function Sidebar({ user, screen, activeTab, go, setTab, onSettings }) {
  const links = [
    { id: 'plans', icon: '📋', label: 'Plans', action: () => { go('dashboard'); setTab('plans'); } },
    { id: 'new', icon: '🗺️', label: 'New Plan', action: () => go('planner') },
    { id: 'friends', icon: '👥', label: 'Friends', action: () => go('friends') },
    { id: 'profile', icon: '👤', label: 'Profile', action: () => go('profile') },
    { id: 'settings', icon: '⚙️', label: 'Settings', action: onSettings },
  ];
  const activeId = screen === 'friends' ? 'friends' : screen === 'profile' ? 'profile'
    : screen === 'planner' ? 'new' : 'plans';
  return (
    <div className="meno-sidebar" style={{
      width: 240, flexShrink: 0, background: C.surface, borderRight: `1px solid ${C.border}`,
      display: 'flex', flexDirection: 'column', minHeight: '100vh',
    }}>
      <div style={{ padding: '20px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: C.panel, border: `2px solid ${C.cyan}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{user.avatar}</div>
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderRadius: '50%', background: C.green }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: C.green, animation: 'ping 1.5s ease-out infinite' }} />
          </div>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>{user.name}</div>
          <div style={{ fontSize: 11, color: C.textSecondary }}>📍 {user.city}</div>
        </div>
      </div>
      <div style={{ flex: 1, marginTop: 8 }}>
        {links.map(l => {
          const active = activeId === l.id;
          return <NavLink key={l.id} link={l} active={active} />;
        })}
      </div>
      <div style={{ padding: 16 }}>
        <GoldButton full onClick={() => go('planner')}><Rocket size={15} /> Build a Plan</GoldButton>
      </div>
    </div>
  );
}
function NavLink({ link, active }) {
  const [h, setH] = useState(false);
  return (
    <div
      onClick={link.action} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      className="meno-hover"
      style={{
        height: 40, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20, cursor: 'pointer',
        background: active || h ? C.elevated : 'transparent',
        borderLeft: `3px solid ${active ? C.cyan : 'transparent'}`,
        color: active || h ? C.textPrimary : C.textSecondary, fontSize: 13,
      }}>
      <span>{link.icon}</span><span>{link.label}</span>
    </div>
  );
}
function MobileTabBar({ go, onSettings }) {
  const items = [
    { icon: ClipboardList, action: () => go('dashboard') },
    { icon: Map, action: () => go('planner') },
    { icon: Users, action: () => go('friends') },
    { icon: User, action: () => go('profile') },
    { icon: Settings, action: onSettings },
  ];
  return (
    <div className="meno-tabbar" style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, height: 56, background: C.void,
      borderTop: `1px solid ${C.border}`, justifyContent: 'space-around', alignItems: 'center', zIndex: 50,
    }}>
      {items.map((it, i) => <it.icon key={i} size={22} color={C.textSecondary} onClick={it.action} style={{ cursor: 'pointer' }} />)}
    </div>
  );
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function Dashboard({ user, activeTab, setTab, go, savedPlans, deletePlan, toast }) {
  const weather = CITY_WEATHER[user.city] || '22°C ☀️';
  const allPlans = [...savedPlans, ...MOCK_PLANS];
  return (
    <div className="meno-main" style={{ flex: 1, background: C.surface, padding: '24px 28px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: C.textPrimary, letterSpacing: '-0.02em' }}>Good summer, {user.name}. ☀️</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ position: 'relative' }}>
              <Bell size={20} color={C.textSecondary} />
              <div style={{ position: 'absolute', top: -6, right: -6, background: C.red, color: '#fff', fontSize: 9, fontWeight: 700, width: 15, height: 15, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</div>
            </div>
            <div style={{ fontSize: 12, color: C.textSecondary }}>Helsinki · {weather}</div>
          </div>
        </div>

        {/* tabs */}
        <div style={{ display: 'flex', gap: 24, marginTop: 24, borderBottom: `1px solid ${C.border}` }}>
          {[['plans', 'My Plans'], ['activity', 'Recent Activity'], ['discover', 'Discover']].map(([id, label]) => (
            <div key={id} onClick={() => setTab(id)} className="meno-hover" style={{
              paddingBottom: 10, cursor: 'pointer', fontSize: 14, fontWeight: 600,
              color: activeTab === id ? C.cyan : C.textSecondary,
              borderBottom: `2px solid ${activeTab === id ? C.cyan : 'transparent'}`, marginBottom: -1,
            }}>{label}</div>
          ))}
        </div>

        <div style={{ marginTop: 24 }}>
          {activeTab === 'plans' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              <NewPlanCard onClick={() => go('planner')} />
              {allPlans.map((p, i) => <PlanCard key={p.id} p={p} i={i} onDelete={savedPlans.includes(p) ? () => deletePlan(p.id) : null} onShare={() => toast({ msg: 'Link copied!', type: 'info' })} />)}
            </div>
          )}
          {activeTab === 'activity' && (
            <div style={{ background: C.elevated, border: `1px solid ${C.border}` }}>
              {MOCK_ACTIVITY.map((a, i) => <ActivityRow key={a.id} a={a} last={i === MOCK_ACTIVITY.length - 1} />)}
            </div>
          )}
          {activeTab === 'discover' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
              {[['Helsinki', '🏙️', 12], ['Tampere', '🏭', 7], ['Turku', '⛵', 5]].map(([city, emoji, n], i) => (
                <DiscoverCard key={city} city={city} emoji={emoji} n={n} i={i} onClick={() => go('planner')} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
function NewPlanCard({ onClick }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ background: C.elevated, border: `2px dashed ${h ? `${C.cyan}66` : `${C.cyan}44`}`, padding: 16, minHeight: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}>
      <Plus size={28} color={C.cyan} />
      <div style={{ fontSize: 13, color: C.textSecondary }}>Build a new plan</div>
    </div>
  );
}
function PlanCard({ p, i, onDelete, onShare }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{
        background: C.elevated, border: `1px solid ${h ? `${C.cyan}44` : C.border}`, padding: 16,
        transform: h ? 'translateY(-2px)' : 'none', animation: `fadeUp 0.4s ease ${i * 80}ms both`,
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <span style={{ fontSize: 24 }}>{p.vibe}</span>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary }}>{p.title}</div>
            <div style={{ fontSize: 11, color: C.textSecondary }}>📍 {p.city}</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ background: C.panel, border: `1px solid ${C.gold}44`, color: C.gold, fontSize: 12, fontWeight: 700, padding: '2px 8px' }}>€{p.cost}</div>
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>{p.date}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ background: C.border, color: C.textSecondary, fontSize: 11, padding: '2px 8px' }}>{p.stops} stops</span>
        <OutlineButton onClick={onShare} style={{ padding: '4px 10px', fontSize: 11, marginLeft: 'auto' }}><Share2 size={12} /> Share</OutlineButton>
        {onDelete && h && (
          <button onClick={onDelete} className="meno-hover" style={{ background: 'transparent', border: 'none', padding: 4 }}>
            <Trash2 size={15} color={C.red} />
          </button>
        )}
      </div>
    </div>
  );
}
function ActivityRow({ a, last }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: h ? C.panel : 'transparent', borderBottom: last ? 'none' : `1px solid ${C.panel}`, transition: 'all 0.15s ease' }}>
      <span style={{ fontSize: 24 }}>{a.avatar}</span>
      <div style={{ flex: 1, fontSize: 13, color: C.textPrimary }}>{a.text}</div>
      <div style={{ fontSize: 10, color: C.textMuted }}>{a.time}</div>
    </div>
  );
}
function DiscoverCard({ city, emoji, n, i, onClick }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ background: C.elevated, border: `1px solid ${h ? `${C.cyan}44` : C.border}`, padding: 20, animation: `fadeUp 0.4s ease ${i * 80}ms both`, cursor: 'pointer' }}>
      <div style={{ fontSize: 36 }}>{emoji}</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginTop: 8 }}>{city}</div>
      <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>{n} active plans</div>
      <div style={{ fontSize: 12, color: C.cyan, marginTop: 12 }}>Explore →</div>
    </div>
  );
}

/* ============================================================
   PLANNER
   ============================================================ */
function Planner({ inputs, setInputs, onGenerate, loading, go, apiKey, setApiKey }) {
  const [keyOpen, setKeyOpen] = useState(false);
  const field = (label, right) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
      <span style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary }}>{label}</span>{right}
    </div>
  );
  return (
    <div style={{ minHeight: '100vh', background: C.surface, padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <WindowChrome title="Build Your Plan" onClose={() => go('dashboard')}>
        {/* people */}
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.05s both' }}>
          {field('👥 People', <span style={{ color: C.cyan, fontWeight: 700 }}>{inputs.people}</span>)}
          <input type="range" min={1} max={12} value={inputs.people} className="range-slider"
            onChange={e => setInputs(s => ({ ...s, people: +e.target.value }))} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: C.textMuted, marginTop: 6 }}><span>Solo</span><span>Large crew</span></div>
        </div>
        {/* budget */}
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.1s both' }}>
          {field('💶 Total Budget', <span style={{ color: C.gold, fontWeight: 700 }}>€{inputs.budget}</span>)}
          <input type="range" min={10} max={200} step={10} value={inputs.budget} className="range-slider"
            onChange={e => setInputs(s => ({ ...s, budget: +e.target.value }))} />
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 6 }}>for your whole crew</div>
        </div>
        {/* vibe */}
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.15s both' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, marginBottom: 10 }}>🎯 Vibe</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {VIBES.map(v => <VibeButton key={v.id} v={v} selected={inputs.vibe === v.id} onClick={() => setInputs(s => ({ ...s, vibe: v.id }))} />)}
          </div>
        </div>
        {/* location */}
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.2s both' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, marginBottom: 8 }}>📍 Where?</div>
          <select value={inputs.location} onChange={e => setInputs(s => ({ ...s, location: e.target.value }))}
            style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...insetBevel }}>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {/* api key */}
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.25s both' }}>
          <div onClick={() => setKeyOpen(o => !o)} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 11, color: C.textSecondary }}>
            🔑 Claude API Key {apiKey ? <span style={{ color: C.green }}>✓ set</span> : 'required'}
            <span style={{ color: C.cyan, marginLeft: 'auto' }}>{keyOpen ? 'Hide ↑' : 'Add key ↓'}</span>
          </div>
          {keyOpen && (
            <div style={{ marginTop: 10 }}>
              <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="sk-ant-..."
                style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...insetBevel }} />
              <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" style={{ fontSize: 11, color: C.cyan, display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                console.anthropic.com <ExternalLink size={11} />
              </a>
            </div>
          )}
        </div>
        {/* generate */}
        <GoldButton full disabled={loading} onClick={onGenerate} style={{ height: 48, fontSize: 16 }}>
          {loading ? <><Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Building your plan...</> : <>Generate Plan <Rocket size={17} /></>}
        </GoldButton>
      </WindowChrome>
    </div>
  );
}
function VibeButton({ v, selected, onClick }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{
        position: 'relative', background: selected ? C.purple : (h ? C.elevated : C.surface),
        borderTop: `${selected ? 2 : 1}px solid ${selected ? C.purpleLight : (h ? `${C.cyan}44` : C.border)}`,
        borderLeft: `${selected ? 2 : 1}px solid ${selected ? C.purpleLight : (h ? `${C.cyan}44` : C.border)}`,
        borderBottom: `${selected ? 2 : 1}px solid ${selected ? C.purpleDark : (h ? `${C.cyan}44` : C.border)}`,
        borderRight: `${selected ? 2 : 1}px solid ${selected ? C.purpleDark : (h ? `${C.cyan}44` : C.border)}`,
        padding: 12, textAlign: 'center', color: selected ? '#fff' : C.textSecondary,
      }}>
      <div style={{ position: 'absolute', top: 5, right: 5, width: 5, height: 5, borderRadius: '50%', background: C.gold, opacity: selected ? 1 : 0.5 }} />
      <div style={{ fontSize: 20 }}>{v.emoji}</div>
      <div style={{ fontSize: 11, fontWeight: 600, marginTop: 4 }}>{v.label}</div>
    </button>
  );
}

/* ============================================================
   PLAN OUTPUT
   ============================================================ */
function PlanScreen({ plan, inputs, go, savePlan, toast, onTweak, loading }) {
  const vibe = VIBES.find(v => v.id === inputs.vibe);
  const over = plan.totalCost > inputs.budget;
  const diff = plan.totalCost - inputs.budget;
  return (
    <div style={{ minHeight: '100vh', background: C.surface, padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <WindowChrome title={plan.title} onClose={() => go('dashboard')} maxWidth={560}>
        {loading && <SkeletonPlan />}
        {!loading && <>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.textPrimary, animation: 'fadeUp 0.3s ease both', letterSpacing: '-0.02em' }}>{plan.title}</div>
          <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 6, animation: 'fadeUp 0.3s ease 0.08s both', lineHeight: 1.5 }}>{plan.summary}</div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
            <Tag bg={C.panel} border={`${C.purple}44`} color={C.purpleLight}>{vibe?.emoji} {vibe?.label}</Tag>
            <Tag bg={C.panel} border={C.border} color={C.textSecondary}>📍 {inputs.location}</Tag>
            <Tag bg={C.panel} border={C.border} color={C.textSecondary}>{plan.weather === 'rainy' ? '☔' : plan.weather === 'mixed' ? '🌤️' : '☀️'} {plan.weather}</Tag>
          </div>

          {plan.weather === 'rainy' && (
            <div style={{ marginTop: 14, background: `${C.blue}22`, borderLeft: `3px solid ${C.blue}`, padding: '8px 12px', fontSize: 12, color: C.textSecondary }}>
              ☔ Rainy forecast — indoor-first stops selected.
            </div>
          )}

          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {plan.stops.map((s, i) => <StopCard key={i} s={s} i={i} />)}
          </div>

          {/* cost bar */}
          <div style={{ marginTop: 18, background: `${C.gold}11`, borderTop: `1px solid ${C.gold}44`, borderBottom: `1px solid ${C.gold}44`, padding: '14px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, color: C.textSecondary }}>Total</div>
              <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>
                Budget: €{inputs.budget} — {over ? <span style={{ color: C.red }}>⚠️ €{diff} over</span> : <span style={{ color: C.green }}>✅ On budget</span>}
              </div>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: over ? C.red : C.purple }}>€{plan.totalCost}</div>
          </div>

          {/* share row */}
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <OutlineButton color={C.cyan} onClick={() => toast({ msg: 'Link copied!', type: 'info' })} style={{ flex: 1 }}><Share2 size={13} /> Share Plan</OutlineButton>
            <OutlineButton color={C.gold} onClick={() => { savePlan(plan); toast({ msg: 'Plan saved!', type: 'success' }); }} style={{ flex: 1 }}><Save size={13} /> Save Plan</OutlineButton>
          </div>

          {/* tweak buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 10 }}>
            <TweakButton onClick={() => onTweak('Make it cheaper — cut the total cost significantly.')}><PiggyBank size={13} /> Cheaper</TweakButton>
            <TweakButton onClick={() => onTweak('Make it more active — add movement, sport, or adventure.')}><Zap size={13} /> More Active</TweakButton>
            <TweakButton onClick={() => go('planner')}><RefreshCw size={13} /> New Plan</TweakButton>
          </div>
        </>}
      </WindowChrome>
    </div>
  );
}
function Tag({ children, bg, border, color }) {
  return <span style={{ background: bg, border: `1px solid ${border}`, color, fontSize: 11, padding: '3px 10px' }}>{children}</span>;
}
function StopCard({ s, i }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        background: h ? C.elevated : C.surface, borderLeft: `4px solid ${h ? C.purple : C.blue}`,
        borderTop: `1px solid ${C.panel}`, borderRight: `1px solid ${C.panel}`, borderBottom: `1px solid ${C.panel}`,
        padding: 14, display: 'flex', justifyContent: 'space-between', gap: 12,
        transition: 'all 0.15s ease', animation: `fadeUp 0.4s ease ${i * 80}ms both`,
      }}>
      <div style={{ display: 'flex', gap: 12, flex: 1 }}>
        <div style={{ width: 20, height: 20, borderRadius: '50%', background: C.blue, color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>{s.name}</div>
          <div style={{ fontSize: 10, fontWeight: 600, color: C.purple, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 2 }}>{s.type}</div>
          <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4, lineHeight: 1.4 }}>{s.why}</div>
        </div>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: C.red }}>€{s.cost}</div>
        <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{s.time}</div>
      </div>
    </div>
  );
}
function TweakButton({ children, onClick }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ background: C.elevated, border: `1px solid ${h ? `${C.cyan}44` : C.border}`, color: h ? C.textPrimary : C.textSecondary, fontSize: 12, padding: '10px 6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
      {children}
    </button>
  );
}
function SkeletonPlan() {
  const bar = (w) => (
    <div style={{ height: 14, width: w, marginBottom: 10, background: `linear-gradient(90deg, ${C.panel} 25%, ${C.border} 50%, ${C.panel} 75%)`, backgroundSize: '800px 100%', animation: 'shimmer 1.4s infinite linear' }} />
  );
  return (
    <div>
      {bar('60%')}{bar('90%')}
      <div style={{ marginTop: 16 }}>{[0, 1, 2].map(i => <div key={i} style={{ marginBottom: 10 }}>{bar('100%')}{bar('70%')}</div>)}</div>
    </div>
  );
}

/* ============================================================
   FRIENDS
   ============================================================ */
function Friends({ toast }) {
  const [query, setQuery] = useState('');
  const [pending, setPending] = useState([
    { id: 101, name: 'Emil H.', avatar: '🧑‍🎤', city: 'Vaasa' },
    { id: 102, name: 'Venla S.', avatar: '👩‍🔬', city: 'Jyväskylä' },
  ]);
  const [newFriend, setNewFriend] = useState('');
  const filtered = MOCK_FRIENDS.filter(f => f.name.toLowerCase().includes(query.toLowerCase()) || f.city.toLowerCase().includes(query.toLowerCase()));
  const online = MOCK_FRIENDS.filter(f => f.status === 'online').length;
  return (
    <div className="meno-main" style={{ flex: 1, background: C.surface, padding: '24px 28px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 760 }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: C.textPrimary, letterSpacing: '-0.02em' }}>👥 Your Crew</div>
        <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4 }}>{MOCK_FRIENDS.length} friends · {online} online</div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 18, background: C.surface, padding: '10px 14px', ...insetBevel }}>
          <Search size={15} color={C.textMuted} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search friends..."
            style={{ flex: 1, background: 'transparent', border: 'none', color: C.textPrimary, fontSize: 12, outline: 'none' }} />
        </div>

        {pending.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, marginBottom: 8 }}>{pending.length} pending</div>
            <div style={{ background: C.elevated, border: `1px solid ${C.border}` }}>
              {pending.map((p, i) => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: i === pending.length - 1 ? 'none' : `1px solid ${C.panel}` }}>
                  <span style={{ fontSize: 22 }}>{p.avatar}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: C.textSecondary }}>📍 {p.city}</div>
                  </div>
                  <OutlineButton color={C.green} onClick={() => { setPending(ps => ps.filter(x => x.id !== p.id)); toast({ msg: `${p.name} added! 🎉`, type: 'success' }); }} style={{ padding: '4px 12px', fontSize: 11 }}>Accept</OutlineButton>
                  <OutlineButton color={C.red} onClick={() => { setPending(ps => ps.filter(x => x.id !== p.id)); toast({ msg: 'Request declined', type: 'info' }); }} style={{ padding: '4px 12px', fontSize: 11 }}>Decline</OutlineButton>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: 20, background: C.elevated, border: `1px solid ${C.border}` }}>
          {filtered.map((f, i) => <FriendRow key={f.id} f={f} last={i === filtered.length - 1} toast={toast} />)}
          {filtered.length === 0 && <div style={{ padding: 20, fontSize: 12, color: C.textMuted, textAlign: 'center' }}>No friends match "{query}"</div>}
        </div>

        <div style={{ marginTop: 20, border: `2px dashed ${C.border}`, padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, marginBottom: 10 }}>➕ Add a friend by username</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <input value={newFriend} onChange={e => setNewFriend(e.target.value)} placeholder="@username"
              style={{ flex: 1, background: C.surface, color: C.textPrimary, fontSize: 12, padding: 10, ...insetBevel }} />
            <GoldButton onClick={() => { if (newFriend.trim()) { setPending(ps => [...ps, { id: Date.now(), name: newFriend, avatar: '🧑', city: 'Finland' }]); setNewFriend(''); toast({ msg: 'Invite sent! 🎉', type: 'success' }); } }} style={{ padding: '8px 16px', fontSize: 12 }}>Send Invite</GoldButton>
          </div>
        </div>
      </div>
    </div>
  );
}
function FriendRow({ f, last, toast }) {
  const [h, setH] = useState(false);
  const statusColor = f.status === 'online' ? C.green : f.status === 'away' ? C.yellow : C.textMuted;
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: h ? C.panel : 'transparent', borderBottom: last ? 'none' : `1px solid ${C.panel}`, transition: 'all 0.15s ease' }}>
      <div style={{ position: 'relative' }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{f.avatar}</div>
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderRadius: '50%', background: statusColor }}>
          {f.status === 'online' && <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: statusColor, animation: 'ping 1.5s ease-out infinite' }} />}
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>{f.name}</div>
        <div style={{ fontSize: 11, color: C.textSecondary }}>📍 {f.city}</div>
      </div>
      <span style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.textSecondary, fontSize: 10, padding: '3px 8px' }}>{f.lastPlan}</span>
      {h && <GoldButton onClick={() => toast({ msg: `Invited ${f.name}! 🎉`, type: 'success' })} style={{ padding: '5px 10px', fontSize: 11 }}>Invite to plan</GoldButton>}
    </div>
  );
}

/* ============================================================
   PROFILE
   ============================================================ */
function Profile({ user, setUser, go, toast, savedCount, onReset }) {
  const [name, setName] = useState(user.name);
  const [city, setCity] = useState(user.city);
  const [vibe, setVibe] = useState(inputsDefaultVibe(user));
  const [dangerOpen, setDangerOpen] = useState(false);
  const cycleAvatar = () => {
    const idx = AVATARS.indexOf(user.avatar);
    setUser(u => ({ ...u, avatar: AVATARS[(idx + 1) % AVATARS.length] }));
  };
  const stats = [
    ['Plans built', savedCount + MOCK_PLANS.length],
    ['Friends', MOCK_FRIENDS.length],
    ['Cities explored', 4],
  ];
  return (
    <div style={{ minHeight: '100vh', background: C.surface, padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <WindowChrome title="Your Profile" onClose={() => go('dashboard')} maxWidth={480}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>{user.avatar}</div>
          <div onClick={cycleAvatar} className="meno-hover" style={{ fontSize: 11, color: C.cyan, marginTop: 8, cursor: 'pointer' }}>Change avatar</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 20 }}>
          {stats.map(([label, n]) => (
            <div key={label} style={{ background: C.surface, border: `1px solid ${C.border}`, padding: 14, textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: C.cyan }}>{n}</div>
              <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.textSecondary, marginBottom: 6 }}>Name</div>
            <input value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...insetBevel }} />
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.textSecondary, marginBottom: 6 }}>Home city</div>
            <select value={city} onChange={e => setCity(e.target.value)} style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...insetBevel }}>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.textSecondary, marginBottom: 6 }}>Preferred vibe</div>
            <select value={vibe} onChange={e => setVibe(e.target.value)} style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...insetBevel }}>
              {VIBES.map(v => <option key={v.id} value={v.id}>{v.emoji} {v.label}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <GoldButton full onClick={() => { setUser(u => ({ ...u, name, city })); toast({ msg: 'Profile updated! ✅', type: 'success' }); }}>Save Profile</GoldButton>
        </div>

        <div style={{ marginTop: 20, borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
          <div onClick={() => setDangerOpen(o => !o)} style={{ fontSize: 11, color: C.red, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
            Danger zone {dangerOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </div>
          {dangerOpen && (
            <div style={{ marginTop: 10 }}>
              <OutlineButton color={C.red} onClick={onReset} style={{ width: '100%' }}>Reset App</OutlineButton>
            </div>
          )}
        </div>
      </WindowChrome>
    </div>
  );
}
function inputsDefaultVibe(user) { return user.vibe || 'terassikeli'; }

/* ============================================================
   API KEY MODAL
   ============================================================ */
function ApiKeyModal({ apiKey, setApiKey, onClose, onSubmit }) {
  const [faqOpen, setFaqOpen] = useState(false);
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: `${C.void}88`, backdropFilter: 'blur(8px)', zIndex: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, animation: 'fadeIn 0.2s ease' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 420 }}>
        <WindowChrome title="API Key Required" onClose={onClose} maxWidth={420}>
          <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.5 }}>
            Get a free key at{' '}
            <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" style={{ color: C.cyan }}>console.anthropic.com</a>.
          </div>
          <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="sk-ant-..." autoFocus
            style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, marginTop: 14, ...insetBevel }} />
          <div style={{ marginTop: 14 }}>
            <GoldButton full disabled={!apiKey} onClick={onSubmit}>Save & Generate</GoldButton>
          </div>
          <div style={{ marginTop: 14 }}>
            <div onClick={() => setFaqOpen(o => !o)} style={{ fontSize: 11, color: C.textSecondary, cursor: 'pointer' }}>
              What is an API key? {faqOpen ? '↑' : '↓'}
            </div>
            {faqOpen && <div style={{ fontSize: 11, color: C.textMuted, marginTop: 6, lineHeight: 1.5 }}>
              An API key lets MENO call Claude directly from your browser to generate real plans. It stays in this session only and is never stored or sent anywhere but Anthropic.
            </div>}
          </div>
        </WindowChrome>
      </div>
    </div>
  );
}

/* ============================================================
   SETTINGS MODAL
   ============================================================ */
function SettingsModal({ onClose, apiKey, setApiKey, toast }) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: `${C.void}88`, backdropFilter: 'blur(8px)', zIndex: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, animation: 'fadeIn 0.2s ease' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 420 }}>
        <WindowChrome title="Settings" onClose={onClose} maxWidth={420}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.textSecondary, marginBottom: 6 }}>Claude API Key</div>
          <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="sk-ant-..."
            style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...insetBevel }} />
          <div style={{ marginTop: 14 }}>
            <GoldButton full onClick={() => { toast({ msg: 'Settings saved! ✅', type: 'success' }); onClose(); }}>Save</GoldButton>
          </div>
        </WindowChrome>
      </div>
    </div>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */
export default function App() {
  const [screen, setScreen] = useState('loading');
  const [user, setUser] = useState({ name: 'Rami', avatar: '🧑‍💻', city: 'Espoo', plans: [], friends: [], vibe: 'terassikeli' });
  const [inputs, setInputs] = useState({ people: 3, budget: 50, vibe: 'terassikeli', location: 'Helsinki' });
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [notification, setNotification] = useState(null);
  const [activeTab, setActiveTab] = useState('plans');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const toast = (n) => setNotification(n);
  const savePlan = (p) => setUser(u => ({ ...u, plans: [{ ...p, id: makeId(), city: inputs.location, vibe: VIBES.find(v => v.id === inputs.vibe)?.emoji || '☀️', cost: p.totalCost, date: 'Today', stops: p.stops.length, title: p.title }, ...u.plans] }));
  const deletePlan = (id) => setUser(u => ({ ...u, plans: u.plans.filter(p => p.id !== id) }));

  const doGenerate = async (modifier = '') => {
    if (!apiKey) { setShowKeyModal(true); return; }
    setShowKeyModal(false);
    setLoading(true);
    setScreen('plan');
    try {
      const vibeLabel = VIBES.find(v => v.id === inputs.vibe)?.label;
      const userMsg = `
You are MENO, a Finnish summer hangout planner. Build ONE real hangout plan.

Details:
- Group: ${inputs.people} people
- Total budget: €${inputs.budget} (for ALL of them, not per person)
- Vibe: ${vibeLabel}
- City: ${inputs.location}, Finland
- Season: Finnish summer
${modifier ? `- Extra instruction: ${modifier}` : ''}

Rules:
1. Use only real, currently-open places in ${inputs.location}
2. Keep total cost at or under €${inputs.budget}
3. 2–3 stops, chained logically
4. Consider weather (summer = outdoor when possible, rainy rescue = indoor)
5. Cost per stop is group total estimate, realistic for Finland
6. Be concise but specific

Respond ONLY with this JSON (no markdown, no preamble):
{
  "title": "catchy plan name",
  "summary": "one sentence why this fits their vibe",
  "weather": "sunny|rainy|mixed",
  "totalCost": number,
  "stops": [
    { "name": "real place name", "type": "bar|park|café|sauna|lake|activity|museum", "time": "HH:MM-HH:MM", "cost": number, "why": "one line reason" }
  ]
}`;
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({ model: MODEL, max_tokens: 1000, messages: [{ role: 'user', content: userMsg }] }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const raw = data.content[0].text.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(raw);
      setPlan(parsed);
      toast({ msg: 'Plan generated! 🎉', type: 'success' });
    } catch (e) {
      // Demo never stalls: fall back to a preloaded plan.
      setPlan(FALLBACK_PLAN);
      toast({ msg: 'Using a sample plan (API unavailable).', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const resetApp = () => {
    setUser({ name: 'Rami', avatar: '🧑‍💻', city: 'Espoo', plans: [], friends: [], vibe: 'terassikeli' });
    setInputs({ people: 3, budget: 50, vibe: 'terassikeli', location: 'Helsinki' });
    setPlan(null); setApiKey(''); setScreen('landing');
  };

  const shellScreens = ['dashboard', 'friends'];
  const isShell = shellScreens.includes(screen);

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Toast notification={notification} onDone={() => setNotification(null)} />

      {screen === 'loading' && <LoadingScreen onDone={() => setScreen('landing')} />}
      {screen === 'landing' && <Landing onEnter={() => setScreen('dashboard')} setInputsVibe={(v) => setInputs(s => ({ ...s, vibe: v }))} />}

      {isShell && (
        <div style={{ display: 'flex', minHeight: '100vh', background: C.surface }}>
          <Sidebar user={user} screen={screen} activeTab={activeTab} go={setScreen} setTab={setActiveTab} onSettings={() => setShowSettings(true)} />
          {screen === 'dashboard' && <Dashboard user={user} activeTab={activeTab} setTab={setActiveTab} go={setScreen} savedPlans={user.plans} deletePlan={deletePlan} toast={toast} />}
          {screen === 'friends' && <Friends toast={toast} />}
          <MobileTabBar go={setScreen} onSettings={() => setShowSettings(true)} />
        </div>
      )}

      {screen === 'planner' && <Planner inputs={inputs} setInputs={setInputs} onGenerate={() => doGenerate()} loading={loading} go={setScreen} apiKey={apiKey} setApiKey={setApiKey} />}
      {screen === 'plan' && plan && <PlanScreen plan={plan} inputs={inputs} go={setScreen} savePlan={savePlan} toast={toast} onTweak={doGenerate} loading={loading} />}
      {screen === 'plan' && !plan && loading && (
        <div style={{ minHeight: '100vh', background: C.surface, padding: '40px 20px' }}>
          <WindowChrome title="Building your plan..." onClose={() => setScreen('planner')} maxWidth={560}><SkeletonPlan /></WindowChrome>
        </div>
      )}
      {screen === 'profile' && <Profile user={user} setUser={setUser} go={setScreen} toast={toast} savedCount={user.plans.length} onReset={resetApp} />}

      {showKeyModal && <ApiKeyModal apiKey={apiKey} setApiKey={setApiKey} onClose={() => setShowKeyModal(false)} onSubmit={() => doGenerate()} />}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} apiKey={apiKey} setApiKey={setApiKey} toast={toast} />}
    </>
  );
}

function makeId() { return 'p' + Math.floor(performance.now() * 1000).toString(36) + Math.floor(performance.now()).toString(36); }
