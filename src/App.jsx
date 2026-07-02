import React, { useState, useEffect } from 'react';
import {
  Bell, Trash2, Share2, Save, Plus, Search, MapPin, Wallet,
  Rocket, RefreshCw, Zap, PiggyBank, X, Minus, Square,
  Settings, User, Map, ClipboardList, ExternalLink, Check, Info,
  AlertTriangle, ChevronDown, ChevronUp, Loader2, Users, Pencil,
  ArrowLeft, Clock,
} from 'lucide-react';
import { Sticker, Avatar } from './Stickers.jsx';

/* ============================================================
   MENO — Finnish Summer Hangout Agent
   Dark premium · bubbly-retro · keyless real-place search.
   ============================================================ */

const C = {
  // Highlight / accent (new)
  accent: '#33ff7d', accentDim: '#1FCB63', accentDark: '#0C6E38', accentGlow: '#33ff7d',
  // Primaries — deepened, jewel-toned for a premium feel
  blue: '#3E5FB0', blueLight: '#5C7FD6', blueDark: '#273F82',
  red: '#C24638', redLight: '#E0655A', redDark: '#8A2A20',
  purple: '#8B63C7', purpleLight: '#AB86E0', purpleDark: '#5F3F97',
  gold: '#D6A82C', goldLight: '#F2C844', goldDark: '#9A7616',
  // Textured dark stack
  void: '#04060D', surface: '#080D1A', elevated: '#0F1728',
  panel: '#16213A', border: '#233350', borderBright: '#33477040',
  borderSolid: '#334770',
  // Text
  textPrimary: '#EEF4FF', textSecondary: '#93A6CC', textMuted: '#5A6E92', textInverse: '#04060D',
  green: '#33ff7d', yellow: '#F2C844',
};

// Grain + gloss textures (zero network, zero credits)
const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

const DISPLAY = { fontFamily: "'Baloo 2', system-ui, sans-serif", fontWeight: 800 };

const VIBES = [
  { id: 'terrace', label: 'Terrace Weather',  sticker: 'sun',   color: C.accent, desc: 'Sunny out? Get outside.' },
  { id: 'broke',   label: 'Broke Student',    sticker: 'coin',  color: C.gold,   desc: 'Max fun, min euros.' },
  { id: 'cabin',   label: 'Cabin Energy',     sticker: 'cabin', color: C.purple, desc: 'Lake, sauna, slow day.' },
  { id: 'tour',    label: 'Show Them Around', sticker: 'flag',  color: C.blue,   desc: 'Impress your visitors.' },
  { id: 'rainy',   label: 'Rainy Day Rescue', sticker: 'rain',  color: C.red,    desc: 'Plan B hits different.' },
];

const CITIES = ['Helsinki', 'Tampere', 'Turku', 'Oulu', 'Espoo', 'Lahti', 'Kuopio', 'Rovaniemi'];

const CITY_WEATHER = {
  Helsinki: ['22°C', 'sunny'], Tampere: ['20°C', 'mixed'], Turku: ['21°C', 'sunny'], Oulu: ['17°C', 'mixed'],
  Espoo: ['22°C', 'sunny'], Lahti: ['19°C', 'mixed'], Kuopio: ['18°C', 'mixed'], Rovaniemi: ['15°C', 'rainy'],
};

/* ------------------------------------------------------------
   Real Finnish venue index — MENO "searches" this, no API key,
   no network, no credits. Each: name, type, cost (whole-group
   estimate in €), outdoor flag, vibe tags, one-line reason.
   ------------------------------------------------------------ */
const PLACES = {
  Helsinki: [
    { name: 'Mbar, Lasipalatsi', type: 'bar', cost: 18, outdoor: true, vibes: ['terrace', 'tour'], why: 'Iconic sunny terrace right in the centre.' },
    { name: 'Kaivopuisto Park', type: 'park', cost: 4, outdoor: true, vibes: ['terrace', 'broke', 'tour'], why: 'Sea-view lawn — grab a picnic and settle in.' },
    { name: 'Teurastamo courtyard', type: 'bar', cost: 15, outdoor: true, vibes: ['terrace', 'tour'], why: 'Old abattoir turned buzzing food-and-drink yard.' },
    { name: 'Löyly Sauna', type: 'sauna', cost: 22, outdoor: false, vibes: ['cabin', 'tour'], why: 'Design seaside sauna with a Baltic dip.' },
    { name: 'Allas Sea Pool', type: 'activity', cost: 16, outdoor: true, vibes: ['terrace', 'tour'], why: 'Heated pools over the harbour by the Market Square.' },
    { name: 'Ateneum Art Museum', type: 'museum', cost: 20, outdoor: false, vibes: ['rainy', 'tour'], why: 'Finland\'s national gallery, dry and grand.' },
    { name: 'Oodi Central Library', type: 'activity', cost: 0, outdoor: false, vibes: ['rainy', 'broke'], why: 'Free architectural wonder to wander for hours.' },
    { name: 'Kaffa Roastery', type: 'café', cost: 8, outdoor: false, vibes: ['rainy', 'broke'], why: 'Punavuori roastery for a proper cup.' },
    { name: 'Suomenlinna Sea Fortress', type: 'activity', cost: 8, outdoor: true, vibes: ['tour', 'cabin', 'broke'], why: 'Ferry to a UNESCO island for the afternoon.' },
    { name: 'Hietaniemi Beach', type: 'lake', cost: 0, outdoor: true, vibes: ['terrace', 'broke', 'cabin'], why: 'The city beach — free sand and swimming.' },
    { name: 'Sinebrychoff Park', type: 'park', cost: 6, outdoor: true, vibes: ['broke', 'terrace'], why: 'Local favourite for a cheap sunny hang.' },
  ],
  Tampere: [
    { name: 'Pyynikki Observation Tower café', type: 'café', cost: 5, outdoor: false, vibes: ['tour', 'broke'], why: 'Famous doughnuts and the best ridge view in town.' },
    { name: 'Rajaportti Sauna', type: 'sauna', cost: 9, outdoor: false, vibes: ['cabin', 'tour'], why: 'Finland\'s oldest working public sauna.' },
    { name: 'Laukontori waterfront terrace', type: 'bar', cost: 16, outdoor: true, vibes: ['terrace', 'tour'], why: 'Harbour-side terraces between the two lakes.' },
    { name: 'Pispala shore', type: 'lake', cost: 0, outdoor: true, vibes: ['broke', 'cabin', 'terrace'], why: 'Ridge-side swim spots with a postcard view.' },
    { name: 'Tampere Art Museum', type: 'museum', cost: 14, outdoor: false, vibes: ['rainy', 'tour'], why: 'Cosy galleries when the sky opens up.' },
    { name: 'Kahvila Runo', type: 'café', cost: 8, outdoor: false, vibes: ['rainy', 'broke'], why: 'Bookish café made for a rainy afternoon.' },
    { name: 'Särkänniemi', type: 'activity', cost: 25, outdoor: true, vibes: ['tour'], why: 'Lakeside amusement park and observation tower.' },
  ],
  Turku: [
    { name: 'Aura River terraces (Koulu)', type: 'bar', cost: 17, outdoor: true, vibes: ['terrace', 'tour'], why: 'Riverbank terraces and boat-bars all summer.' },
    { name: 'Ruissalo Beach', type: 'lake', cost: 0, outdoor: true, vibes: ['cabin', 'broke', 'terrace'], why: 'Oak-island beach a short ride from the centre.' },
    { name: 'Turku Castle', type: 'museum', cost: 13, outdoor: false, vibes: ['tour', 'rainy'], why: 'Medieval castle to explore, rain or shine.' },
    { name: 'Föri ferry', type: 'activity', cost: 0, outdoor: true, vibes: ['broke', 'tour'], why: 'Tiny free river ferry — a local ritual.' },
    { name: 'Market Hall (Kauppahalli)', type: 'café', cost: 10, outdoor: false, vibes: ['rainy', 'broke', 'tour'], why: 'Historic hall for snacks and coffee.' },
    { name: 'Kakola Hill sauna', type: 'sauna', cost: 20, outdoor: false, vibes: ['cabin', 'tour'], why: 'Restored hilltop sauna with city views.' },
  ],
  Oulu: [
    { name: 'Nallikari Beach', type: 'lake', cost: 0, outdoor: true, vibes: ['terrace', 'broke', 'cabin'], why: 'Northern white-sand beach on the Gulf.' },
    { name: 'Hupisaaret Park', type: 'park', cost: 0, outdoor: true, vibes: ['broke', 'terrace', 'tour'], why: 'Island parks and streams in the heart of town.' },
    { name: 'Tuba terrace', type: 'bar', cost: 16, outdoor: true, vibes: ['terrace'], why: 'Riverside terrace for a sunny pint.' },
    { name: 'Oulu Market Hall', type: 'café', cost: 10, outdoor: false, vibes: ['rainy', 'broke', 'tour'], why: 'Market-square hall for a cheap warm bite.' },
    { name: 'Tietomaa Science Centre', type: 'museum', cost: 18, outdoor: false, vibes: ['rainy', 'tour'], why: 'Nordic\'s oldest science centre — dry fun.' },
    { name: 'Café Bisketti', type: 'café', cost: 8, outdoor: false, vibes: ['rainy', 'broke'], why: 'Beloved central café for pulla and coffee.' },
  ],
  Espoo: [
    { name: 'Nuuksio National Park', type: 'activity', cost: 6, outdoor: true, vibes: ['cabin', 'broke', 'tour'], why: 'Lakes and forest trails 30 min from the metro.' },
    { name: 'Oittaa Recreation Area', type: 'lake', cost: 10, outdoor: true, vibes: ['cabin', 'terrace', 'broke'], why: 'Lakeside beach, sauna and canoe rental.' },
    { name: 'Haltia Nature Centre', type: 'museum', cost: 15, outdoor: false, vibes: ['rainy', 'tour'], why: 'Finnish nature under one wooden roof.' },
    { name: 'Otaniemi Beach', type: 'lake', cost: 0, outdoor: true, vibes: ['broke', 'terrace'], why: 'Student-side seafront for a free swim.' },
    { name: 'EMMA / WeeGee', type: 'museum', cost: 16, outdoor: false, vibes: ['rainy', 'tour'], why: 'Modern art in the WeeGee complex.' },
    { name: 'Kahvila Kartano', type: 'café', cost: 8, outdoor: false, vibes: ['rainy', 'broke'], why: 'Manor café for a slow afternoon.' },
  ],
  Lahti: [
    { name: 'Vesijärvi harbour terrace', type: 'bar', cost: 16, outdoor: true, vibes: ['terrace', 'tour'], why: 'Lakeside harbour terraces in the sun.' },
    { name: 'Mukkula Beach', type: 'lake', cost: 0, outdoor: true, vibes: ['broke', 'cabin', 'terrace'], why: 'Lake beach with a manor park behind it.' },
    { name: 'Sibelius Hall', type: 'activity', cost: 12, outdoor: false, vibes: ['rainy', 'tour'], why: 'Timber concert hall on the waterfront.' },
    { name: 'Ski Museum', type: 'museum', cost: 12, outdoor: false, vibes: ['rainy', 'tour'], why: 'Ski-jump simulator under the famous towers.' },
    { name: 'Café Cimmo', type: 'café', cost: 7, outdoor: false, vibes: ['rainy', 'broke'], why: 'Central café for a rainy reset.' },
  ],
  Kuopio: [
    { name: 'Puijo Tower', type: 'activity', cost: 12, outdoor: false, vibes: ['tour'], why: 'Revolving views over lakes and forest.' },
    { name: 'Market Square (kalakukko)', type: 'café', cost: 8, outdoor: true, vibes: ['broke', 'tour', 'rainy'], why: 'Try the local fish-pastry on the square.' },
    { name: 'Jätkänkämppä smoke sauna', type: 'sauna', cost: 18, outdoor: false, vibes: ['cabin', 'tour'], why: 'One of the world\'s biggest smoke saunas.' },
    { name: 'Lake Kallavesi cruise', type: 'activity', cost: 22, outdoor: true, vibes: ['tour', 'terrace'], why: 'Steamboat cruise across the lake.' },
    { name: 'Väinölänniemi Beach', type: 'lake', cost: 0, outdoor: true, vibes: ['broke', 'terrace', 'cabin'], why: 'Free peninsula beach and walking loop.' },
  ],
  Rovaniemi: [
    { name: 'Arktikum', type: 'museum', cost: 18, outdoor: false, vibes: ['rainy', 'tour'], why: 'Arctic science and Lapland culture under glass.' },
    { name: 'Ounasvaara trails', type: 'activity', cost: 0, outdoor: true, vibes: ['cabin', 'broke', 'tour'], why: 'Fell-top trails with midnight-sun views.' },
    { name: 'Santa Claus Village', type: 'activity', cost: 0, outdoor: true, vibes: ['tour'], why: 'Cross the Arctic Circle — free to roam.' },
    { name: 'Kauppayhtiö café', type: 'café', cost: 9, outdoor: false, vibes: ['rainy', 'broke', 'tour'], why: 'Retro café-diner packed with character.' },
    { name: 'Riverside sauna', type: 'sauna', cost: 20, outdoor: false, vibes: ['cabin', 'tour'], why: 'Sauna and a dip in the Kemijoki.' },
    { name: 'Koskikatu terrace', type: 'bar', cost: 16, outdoor: true, vibes: ['terrace'], why: 'Main-street terrace for a long light evening.' },
  ],
};

/* ---- helpers ---- */
const shuffle = (arr) => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const fmtTime = (i) => {
  const start = 15 * 60 + i * 105;
  const end = start + 90;
  const p = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  return `${p(start)}–${p(end)}`;
};

function searchPlan(inputs, mod) {
  const city = inputs.location;
  const pool = PLACES[city] || PLACES.Helsinki;
  const vibe = VIBES.find(v => v.id === inputs.vibe);
  const rainy = inputs.vibe === 'rainy';
  let budget = inputs.budget;
  if (mod === 'cheaper') budget = Math.max(10, Math.round(budget * 0.55));

  let cands = pool.filter(p => p.vibes.includes(inputs.vibe));
  if (cands.length < 3) cands = [...pool];
  cands = shuffle(cands);

  // Weather-aware ordering: rainy -> indoor first; summer -> outdoor first.
  cands.sort((a, b) => rainy ? (a.outdoor - b.outdoor) : (b.outdoor - a.outdoor));
  if (mod === 'active') {
    const active = ['activity', 'lake', 'park', 'sauna'];
    cands.sort((a, b) => (active.includes(b.type) ? 1 : 0) - (active.includes(a.type) ? 1 : 0));
  }

  const stops = [];
  let total = 0;
  for (const p of cands) {
    if (stops.length >= 3) break;
    if (total + p.cost <= budget) { stops.push(p); total += p.cost; }
  }
  if (stops.length < 2) {
    for (const p of [...cands].sort((a, b) => a.cost - b.cost)) {
      if (stops.includes(p)) continue;
      stops.push(p); total += p.cost;
      if (stops.length >= 2) break;
    }
  }

  const weather = rainy ? 'rainy' : (Math.random() > 0.78 ? 'mixed' : 'sunny');
  const titles = {
    terrace: `${city} Terrace Crawl`,
    broke: `Broke & Blissful ${city}`,
    cabin: `${city} Cabin & Sauna Day`,
    tour: `Show Them ${city}`,
    rainy: `${city} Rainy Day Rescue`,
  };
  return {
    title: titles[inputs.vibe] || `A Day in ${city}`,
    summary: `A ${vibe.label.toLowerCase()} route through ${city} — ${stops.length} real spots, about €${total} for the whole crew.`,
    weather,
    totalCost: total,
    city,
    vibe: inputs.vibe,
    stops: stops.map((s, i) => ({ name: s.name, type: s.type, cost: s.cost, time: fmtTime(i), why: s.why })),
  };
}

/* ---- seeded, fully-editable saved plans ---- */
const SEED_PLANS = [
  {
    id: 'seed1', title: 'Helsinki Terrace Crawl', city: 'Helsinki', vibe: 'terrace', weather: 'sunny',
    date: 'Jun 28', totalCost: 37,
    stops: [
      { name: 'Mbar, Lasipalatsi', type: 'bar', cost: 18, time: '15:00–16:30', why: 'Iconic sunny terrace right in the centre.' },
      { name: 'Kaivopuisto Park', type: 'park', cost: 4, time: '16:45–18:00', why: 'Sea-view lawn — grab a picnic and settle in.' },
      { name: 'Teurastamo courtyard', type: 'bar', cost: 15, time: '18:15–20:00', why: 'Old abattoir turned buzzing food-and-drink yard.' },
    ],
  },
  {
    id: 'seed2', title: 'Broke & Blissful Tampere', city: 'Tampere', vibe: 'broke', weather: 'mixed',
    date: 'Jun 22', totalCost: 14,
    stops: [
      { name: 'Pispala shore', type: 'lake', cost: 0, time: '15:00–16:30', why: 'Ridge-side swim spots with a postcard view.' },
      { name: 'Pyynikki Observation Tower café', type: 'café', cost: 5, time: '16:45–18:00', why: 'Famous doughnuts and the best ridge view in town.' },
      { name: 'Rajaportti Sauna', type: 'sauna', cost: 9, time: '18:15–19:45', why: 'Finland\'s oldest working public sauna.' },
    ],
  },
  {
    id: 'seed3', title: 'Espoo Cabin & Sauna Day', city: 'Espoo', vibe: 'cabin', weather: 'sunny',
    date: 'Jun 15', totalCost: 16,
    stops: [
      { name: 'Oittaa Recreation Area', type: 'lake', cost: 10, time: '15:00–16:30', why: 'Lakeside beach, sauna and canoe rental.' },
      { name: 'Nuuksio National Park', type: 'activity', cost: 6, time: '16:45–18:15', why: 'Lakes and forest trails 30 min from the metro.' },
    ],
  },
];

const MOCK_FRIENDS = [
  { id: 1, name: 'Liisa K.',  av: 0, city: 'Helsinki', status: 'online',  lastPlan: 'Terrace Tour HKI' },
  { id: 2, name: 'Mikael T.', av: 1, city: 'Tampere',  status: 'online',  lastPlan: 'Broke & Blissful' },
  { id: 3, name: 'Sofia R.',  av: 2, city: 'Turku',    status: 'offline', lastPlan: 'Mökki Sunday' },
  { id: 4, name: 'Aleksi V.', av: 3, city: 'Espoo',    status: 'away',    lastPlan: 'Show Them Around' },
  { id: 5, name: 'Nora P.',   av: 4, city: 'Oulu',     status: 'online',  lastPlan: 'Rainy Day Rescue' },
];

const MOCK_ACTIVITY = [
  { id: 1, av: 0, text: 'Liisa saved a plan in Helsinki', time: '2h ago' },
  { id: 2, av: 1, text: 'Mikael built Broke & Blissful', time: '5h ago' },
  { id: 3, av: 2, text: 'Sofia explored Turku terraces', time: '8h ago' },
  { id: 4, av: 5, text: 'You searched Cabin Energy in Espoo', time: 'yesterday' },
  { id: 5, av: 4, text: 'Nora invited you to Rainy Day Rescue', time: '2d ago' },
];

/* ============================================================
   Global CSS
   ============================================================ */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Fredoka:wght@400;500;600;700&display=swap');
html, body, #root, *, *::before, *::after { font-family: 'Fredoka', system-ui, sans-serif; box-sizing: border-box; }
html, body, #root { margin: 0; padding: 0; height: 100%; background: ${C.void}; color: ${C.textPrimary}; }
button { font-family: inherit; cursor: pointer; }
input, select, textarea { font-family: inherit; }

@keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes scaleIn { from { opacity: 0; transform: scale(0.6); } to { opacity: 1; transform: scale(1); } }
@keyframes glowPulse { 0%,100% { box-shadow: 0 0 0 0 ${C.accent}33; } 50% { box-shadow: 0 0 22px 5px ${C.accent}22; } }
@keyframes goldPulse { 0%,100% { box-shadow: 0 0 0 0 ${C.gold}55; } 50% { box-shadow: 0 0 18px 4px ${C.gold}22; } }
@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes shimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }
@keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
@keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
@keyframes slideRight { from { opacity: 0; transform: translateX(32px); } to { opacity: 1; transform: translateX(0); } }
@keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
@keyframes ping { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(2.6); opacity: 0; } }

::-webkit-scrollbar { width: 9px; height: 9px; background: ${C.surface}; }
::-webkit-scrollbar-thumb { background: ${C.borderSolid}; border: 2px solid ${C.surface}; }
::-webkit-scrollbar-thumb:hover { background: ${C.accent}; }
*:focus-visible { outline: 3px solid ${C.accent}; outline-offset: 3px; }

.meno-hover { transition: all 0.15s ease; }
.meno-hover:active { transform: translateY(1px); }

.range-slider { -webkit-appearance: none; appearance: none; width: 100%; height: 8px;
  background: linear-gradient(90deg, ${C.blue}, ${C.purple}); box-shadow: inset 0 2px 4px #00000066;
  border-top: 2px solid ${C.surface}; border-left: 2px solid ${C.surface};
  border-bottom: 2px solid ${C.borderSolid}; border-right: 2px solid ${C.borderSolid}; outline: none; cursor: pointer; }
.range-slider::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 20px; height: 20px;
  background: linear-gradient(135deg, ${C.accent}, ${C.accentDim}); box-shadow: 0 2px 6px ${C.accent}66;
  border-top: 2px solid #b6ffcf; border-left: 2px solid #b6ffcf;
  border-bottom: 2px solid ${C.accentDark}; border-right: 2px solid ${C.accentDark}; cursor: pointer; }
.range-slider::-moz-range-thumb { width: 20px; height: 20px; border-radius: 0;
  background: linear-gradient(135deg, ${C.accent}, ${C.accentDim});
  border-top: 2px solid #b6ffcf; border-left: 2px solid #b6ffcf;
  border-bottom: 2px solid ${C.accentDark}; border-right: 2px solid ${C.accentDark}; cursor: pointer; }

@media (max-width: 640px) {
  .meno-sidebar { display: none !important; }
  .meno-tabbar { display: flex !important; }
  .meno-main { padding-bottom: 72px !important; }
  .meno-feature-row, .meno-vibe-row { grid-template-columns: 1fr 1fr !important; }
}
.meno-tabbar { display: none; }
`;

/* ---- bevels + textured surfaces ---- */
const raised = {
  borderTop: `2px solid ${C.borderSolid}`, borderLeft: `2px solid ${C.borderSolid}`,
  borderBottom: `2px solid ${C.void}`, borderRight: `2px solid ${C.void}`,
};
const inset = {
  borderTop: `2px solid ${C.void}`, borderLeft: `2px solid ${C.void}`,
  borderBottom: `2px solid ${C.borderSolid}`, borderRight: `2px solid ${C.borderSolid}`,
};
// textured card: subtle top-gloss gradient + inner highlight + shadow
const panelBg = (base = C.elevated) =>
  `linear-gradient(180deg, #ffffff08, #ffffff00 60px), linear-gradient(180deg, ${base}, ${base})`;
const cardShadow = 'inset 0 1px 0 #ffffff10, 0 6px 18px #00000055';

function Grain() {
  return <div style={{ position: 'fixed', inset: 0, backgroundImage: GRAIN, opacity: 0.04, mixBlendMode: 'overlay', pointerEvents: 'none', zIndex: 3000 }} />;
}

/* ============================================================
   Ambient orbs
   ============================================================ */
function Orbs() {
  const orb = (color, size, top, left, dur) => ({
    position: 'absolute', width: size, height: size, top, left,
    background: `radial-gradient(circle, ${color}, transparent 70%)`,
    filter: 'blur(44px)', animation: `float ${dur}s ease-in-out infinite`, pointerEvents: 'none',
  });
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      <div style={orb(`${C.accent}12`, 480, '-12%', '-8%', 7)} />
      <div style={orb(`${C.purple}18`, 520, '38%', '66%', 9)} />
      <div style={orb(`${C.blue}18`, 440, '72%', '8%', 11)} />
    </div>
  );
}

function LogoMark({ size = 18 }) {
  const sq = (bg, extra) => ({ width: size, height: size, background: bg, ...extra });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${size}px ${size}px`, gridTemplateRows: `${size}px ${size}px`, animation: 'scaleIn 0.4s ease', boxShadow: cardShadow }}>
      <div style={sq(C.blue)} /><div style={sq(C.red)} />
      <div style={sq(C.purple)} /><div style={sq(`linear-gradient(135deg, ${C.accent}, ${C.accentDim})`)} />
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
  const map = { success: [C.accent, Check], error: [C.red, AlertTriangle], info: [C.blueLight, Info] };
  const [color, Icon] = map[notification.type] || map.info;
  return (
    <div style={{
      position: 'fixed', top: 20, right: 20, zIndex: 4000, background: panelBg(),
      borderLeft: `4px solid ${color}`, boxShadow: cardShadow, padding: '12px 18px', minWidth: 220,
      display: 'flex', alignItems: 'center', gap: 10, animation: 'slideRight 0.25s ease',
    }}>
      <Icon size={16} color={color} />
      <span style={{ fontSize: 13, color: C.textPrimary }}>{notification.msg}</span>
    </div>
  );
}

/* ============================================================
   Window chrome
   ============================================================ */
function WindowChrome({ title, onClose, children, maxWidth = 520 }) {
  return (
    <div style={{ maxWidth, width: '100%', margin: '0 auto', background: panelBg(), boxShadow: cardShadow, ...raised, animation: 'fadeUp 0.3s ease both', position: 'relative', zIndex: 1 }}>
      <div style={{ height: 28, background: `linear-gradient(180deg, ${C.blueLight}, ${C.blue} 40%, ${C.blueDark})`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 5px 0 10px', boxShadow: 'inset 0 1px 0 #ffffff33' }}>
        <span style={{ ...DISPLAY, fontSize: 13, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textShadow: '0 1px 2px #00000055' }}>{title}</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <WinBtn Icon={Minus} hover={C.gold} />
          <WinBtn Icon={Square} hover={C.blueLight} iconSize={9} />
          <WinBtn Icon={X} hover={C.red} onClick={onClose} />
        </div>
      </div>
      <div style={{ padding: 20 }}>{children}</div>
    </div>
  );
}
function WinBtn({ Icon, hover, onClick, iconSize = 12 }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ width: 19, height: 19, background: h ? hover : C.panel, ...raised, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
      <Icon size={iconSize} color={h && hover === C.red ? '#fff' : C.textPrimary} />
    </button>
  );
}

/* ============================================================
   Buttons
   ============================================================ */
function GoldButton({ children, onClick, disabled, style, full }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} disabled={disabled} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{
        ...DISPLAY, fontSize: 14, width: full ? '100%' : 'auto', padding: '10px 18px',
        background: disabled ? C.border : `linear-gradient(135deg, ${h ? C.goldLight : C.gold}, ${C.goldLight})`,
        color: disabled ? C.textMuted : C.textInverse, textShadow: disabled ? 'none' : '0 1px 0 #ffffff55',
        borderTop: `2px solid ${disabled ? C.borderSolid : '#ffe487'}`, borderLeft: `2px solid ${disabled ? C.borderSolid : '#ffe487'}`,
        borderBottom: `2px solid ${disabled ? C.void : C.goldDark}`, borderRight: `2px solid ${disabled ? C.void : C.goldDark}`,
        animation: disabled ? 'none' : 'goldPulse 2.6s ease-in-out infinite',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, ...style,
      }}>{children}</button>
  );
}
function AccentButton({ children, onClick, disabled, style, full }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} disabled={disabled} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{
        ...DISPLAY, fontSize: 14, width: full ? '100%' : 'auto', padding: '10px 18px',
        background: disabled ? C.border : `linear-gradient(135deg, ${h ? '#5fffa0' : C.accent}, ${C.accentDim})`,
        color: disabled ? C.textMuted : C.textInverse, textShadow: disabled ? 'none' : '0 1px 0 #ffffff55',
        borderTop: '2px solid #b6ffcf', borderLeft: '2px solid #b6ffcf',
        borderBottom: `2px solid ${C.accentDark}`, borderRight: `2px solid ${C.accentDark}`,
        animation: disabled ? 'none' : 'glowPulse 2.6s ease-in-out infinite',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, ...style,
      }}>{children}</button>
  );
}
function OutlineButton({ children, onClick, color = C.accent, style }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ padding: '8px 14px', background: h ? `${color}1F` : 'transparent', color, border: `1.5px solid ${color}`, fontWeight: 600, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, ...style }}>
      {children}
    </button>
  );
}

/* ============================================================
   LOADING
   ============================================================ */
function LoadingScreen({ onDone }) {
  const [barW, setBarW] = useState(0);
  const [typed, setTyped] = useState('');
  const [fading, setFading] = useState(false);
  const full = 'Scanning Finnish summer spots...';
  useEffect(() => {
    const raf = requestAnimationFrame(() => setBarW(100));
    let i = 0;
    const typer = setInterval(() => { i++; setTyped(full.slice(0, i)); if (i >= full.length) clearInterval(typer); }, 55);
    const fade = setTimeout(() => setFading(true), 2500);
    const done = setTimeout(onDone, 2800);
    return () => { cancelAnimationFrame(raf); clearInterval(typer); clearTimeout(fade); clearTimeout(done); };
  }, [onDone]);
  return (
    <div style={{ position: 'fixed', inset: 0, background: C.void, zIndex: 2000, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: fading ? 0 : 1, transition: 'opacity 0.3s ease', overflow: 'hidden' }}>
      <Orbs />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(${C.panel}33 1px, transparent 1px)`, backgroundSize: '40px 40px', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <LogoMark size={18} />
        <div style={{ ...DISPLAY, fontSize: 64, color: C.accent, animation: 'fadeUp 0.5s ease 0.2s both', marginTop: 20, lineHeight: 1, textShadow: `0 0 30px ${C.accent}66` }}>MENO</div>
        <div style={{ fontSize: 14, color: C.textSecondary, animation: 'fadeUp 0.5s ease 0.4s both', marginTop: 8 }}>Finnish Summer Hangout Agent</div>
        <div style={{ width: 200, height: 5, background: C.panel, marginTop: 28, overflow: 'hidden', ...inset }}>
          <div style={{ height: '100%', width: `${barW}%`, background: `linear-gradient(90deg, ${C.accent}, ${C.purpleLight})`, transition: 'width 2.2s ease' }} />
        </div>
        <div style={{ fontSize: 11, color: C.textMuted, marginTop: 14, minHeight: 14 }}>{typed}<span style={{ animation: 'blink 1s step-end infinite' }}>▌</span></div>
      </div>
    </div>
  );
}

/* ============================================================
   LANDING
   ============================================================ */
function Landing({ onEnter, setInputsVibe }) {
  const Feature = ({ icon, title, body, delay }) => {
    const [h, setH] = useState(false);
    return (
      <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
        style={{ background: panelBg(h ? C.panel : C.elevated), border: `1px solid ${h ? C.accent + '55' : C.border}`, boxShadow: cardShadow, padding: 24, animation: `fadeUp 0.4s ease ${delay}ms both`, transform: h ? 'translateY(-4px) scale(1.01)' : 'none' }}>
        <Sticker name={icon} size={40} />
        <div style={{ ...DISPLAY, fontSize: 16, color: C.textPrimary, marginTop: 10 }}>{title}</div>
        <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 6, lineHeight: 1.5 }}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{ minHeight: '100vh', background: C.surface, position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <div style={{ position: 'sticky', top: 0, zIndex: 10, background: `${C.void}CC`, backdropFilter: 'blur(12px)', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><LogoMark size={12} /><span style={{ ...DISPLAY, fontSize: 18, color: C.accent }}>MENO</span></div>
        <AccentButton onClick={onEnter} style={{ padding: '8px 16px', fontSize: 13 }}>Enter App</AccentButton>
      </div>

      <div style={{ position: 'relative', zIndex: 1, minHeight: '75vh', padding: '60px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ position: 'absolute', top: 40, right: 24, background: panelBg(C.panel), border: `1px solid ${C.accent}55`, padding: '6px 14px', fontSize: 11, color: C.accent, animation: 'float 6s ease-in-out infinite', display: 'flex', gap: 6, alignItems: 'center' }}><Sticker name="sparkle" size={14} /> Build Night 2 · Startup Sauna</div>
        <svg width="100%" height="220" viewBox="0 0 800 220" style={{ position: 'absolute', bottom: 20, left: 0, opacity: 0.45, pointerEvents: 'none' }}>
          <rect x="60" y="120" width="180" height="30" fill={C.panel} stroke={`${C.accent}44`} />
          <rect x="300" y="80" width="220" height="30" fill={C.panel} stroke={`${C.accent}55`} />
          <rect x="560" y="140" width="160" height="30" fill={C.panel} stroke={`${C.accent}33`} />
          <rect x="180" y="180" width="120" height="24" fill={C.panel} stroke={`${C.accent}33`} />
        </svg>
        <h1 style={{ ...DISPLAY, fontSize: 'clamp(40px, 7vw, 64px)', color: C.textPrimary, margin: 0, animation: 'fadeUp 0.5s ease both', lineHeight: 1.05 }}>Stop Asking. <span style={{ color: C.accent, textShadow: `0 0 26px ${C.accent}55` }}>Start Going.</span></h1>
        <p style={{ fontSize: 14, color: C.textSecondary, maxWidth: 520, marginTop: 18, lineHeight: 1.6, animation: 'fadeUp 0.5s ease 0.1s both' }}>MENO kills the group chat. Give it your crew, your budget, and your vibe — it searches real Finnish spots and builds a plan in seconds. No sign-up, no API key.</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 26, flexWrap: 'wrap', animation: 'fadeUp 0.5s ease 0.2s both' }}>
          <AccentButton onClick={onEnter}><Search size={16} /> Find a Plan</AccentButton>
          <OutlineButton onClick={onEnter} style={{ padding: '10px 18px', fontSize: 13 }}>See How It Works</OutlineButton>
        </div>
      </div>

      <div className="meno-feature-row" style={{ position: 'relative', zIndex: 1, maxWidth: 1100, margin: '0 auto', padding: '0 24px 40px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <Feature icon="compass" title="Real Finnish Places" body="Searches a curated index of actual bars, parks, saunas and lakeside spots — never made-up venues." delay={0} />
        <Feature icon="sun" title="Weather-Aware" body="Sunny picks terraces, rainy switches to indoor rescue mode — automatically." delay={80} />
        <Feature icon="coin" title="Budget Math" body="One group budget, split across stops. Tells you if you're over before you spend." delay={160} />
      </div>

      <div className="meno-vibe-row" style={{ position: 'relative', zIndex: 1, maxWidth: 1100, margin: '0 auto', padding: '0 24px 60px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {VIBES.map((v, i) => <VibePreviewCard key={v.id} v={v} i={i} onClick={() => { setInputsVibe(v.id); onEnter(); }} />)}
      </div>

      <div style={{ background: C.void, textAlign: 'center', padding: 20, fontSize: 10, color: C.textMuted, position: 'relative', zIndex: 1 }}>MENO · Built for Build Night 2 · Startup Sauna · July 2026</div>
    </div>
  );
}
function VibePreviewCard({ v, i, onClick }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ background: panelBg(), border: `1px solid ${h ? v.color : C.border}`, boxShadow: h ? `0 0 18px ${v.color}55, ${cardShadow}` : cardShadow, padding: 16, textAlign: 'center', animation: `fadeUp 0.4s ease ${i * 80}ms both` }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}><Sticker name={v.sticker} size={40} /></div>
      <div style={{ ...DISPLAY, fontSize: 13, color: C.textPrimary, marginTop: 8 }}>{v.label}</div>
      <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4, lineHeight: 1.4 }}>{v.desc}</div>
    </div>
  );
}

/* ============================================================
   SIDEBAR / SHELL
   ============================================================ */
function Sidebar({ user, screen, go, setTab, onSettings }) {
  const links = [
    { id: 'plans', label: 'Plans', icon: ClipboardList, action: () => { go('dashboard'); setTab('plans'); } },
    { id: 'new', label: 'New Plan', icon: Map, action: () => go('planner') },
    { id: 'friends', label: 'Friends', icon: Users, action: () => go('friends') },
    { id: 'profile', label: 'Profile', icon: User, action: () => go('profile') },
    { id: 'settings', label: 'Settings', icon: Settings, action: onSettings },
  ];
  const activeId = screen === 'friends' ? 'friends' : screen === 'profile' ? 'profile' : screen === 'planner' ? 'new' : 'plans';
  return (
    <div className="meno-sidebar" style={{ width: 240, flexShrink: 0, background: C.surface, borderRight: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div style={{ padding: '20px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', overflow: 'hidden', border: `2px solid ${C.accent}55`, boxShadow: cardShadow }}><Avatar index={user.av} size={48} /></div>
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: 9, height: 9, borderRadius: '50%', background: C.accent }}><div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: C.accent, animation: 'ping 1.6s ease-out infinite' }} /></div>
        </div>
        <div>
          <div style={{ ...DISPLAY, fontSize: 15, color: C.textPrimary }}>{user.name}</div>
          <div style={{ fontSize: 11, color: C.textSecondary, display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={11} /> {user.city}</div>
        </div>
      </div>
      <div style={{ flex: 1, marginTop: 8 }}>{links.map(l => <NavLink key={l.id} link={l} active={activeId === l.id} />)}</div>
      <div style={{ padding: 16 }}><AccentButton full onClick={() => go('planner')}><Search size={15} /> Find a Plan</AccentButton></div>
    </div>
  );
}
function NavLink({ link, active }) {
  const [h, setH] = useState(false);
  const Icon = link.icon;
  return (
    <div onClick={link.action} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ height: 42, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20, cursor: 'pointer', background: active || h ? panelBg(C.elevated) : 'transparent', borderLeft: `3px solid ${active ? C.accent : 'transparent'}`, color: active || h ? C.textPrimary : C.textSecondary, fontSize: 13 }}>
      <Icon size={16} color={active ? C.accent : 'currentColor'} /><span>{link.label}</span>
    </div>
  );
}
function MobileTabBar({ go, onSettings }) {
  const items = [ClipboardList, Map, Users, User, Settings];
  const actions = [() => go('dashboard'), () => go('planner'), () => go('friends'), () => go('profile'), onSettings];
  return (
    <div className="meno-tabbar" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, height: 60, background: C.void, borderTop: `1px solid ${C.border}`, justifyContent: 'space-around', alignItems: 'center', zIndex: 50 }}>
      {items.map((Ic, i) => <Ic key={i} size={22} color={C.textSecondary} onClick={actions[i]} style={{ cursor: 'pointer' }} />)}
    </div>
  );
}

/* ============================================================
   NOTIFICATION BELL
   ============================================================ */
function NotifBell({ notifs, setNotifs }) {
  const [open, setOpen] = useState(false);
  const unread = notifs.filter(n => !n.read).length;
  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next && unread) setNotifs(ns => ns.map(n => ({ ...n, read: true })));
  };
  return (
    <div style={{ position: 'relative' }}>
      <div onClick={toggle} className="meno-hover" style={{ position: 'relative', cursor: 'pointer', padding: 4 }}>
        <Bell size={20} color={open ? C.accent : C.textSecondary} />
        {unread > 0 && <div style={{ position: 'absolute', top: -2, right: -2, background: C.red, color: '#fff', ...DISPLAY, fontSize: 9, minWidth: 16, height: 16, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', boxShadow: `0 0 0 2px ${C.surface}` }}>{unread}</div>}
      </div>
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 90 }} />
          <div style={{ position: 'absolute', top: 34, right: 0, width: 300, background: panelBg(), boxShadow: cardShadow, ...raised, zIndex: 100, animation: 'slideDown 0.18s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderBottom: `1px solid ${C.border}` }}>
              <span style={{ ...DISPLAY, fontSize: 13, color: C.textPrimary }}>Notifications</span>
              {notifs.length > 0 && <span onClick={() => setNotifs([])} className="meno-hover" style={{ fontSize: 11, color: C.accent, cursor: 'pointer' }}>Clear all</span>}
            </div>
            <div style={{ maxHeight: 320, overflowY: 'auto' }}>
              {notifs.length === 0 && <div style={{ padding: 24, textAlign: 'center', fontSize: 12, color: C.textMuted }}>You're all caught up ✨</div>}
              {notifs.map(n => (
                <div key={n.id} style={{ display: 'flex', gap: 10, padding: '12px 14px', borderBottom: `1px solid ${C.panel}`, alignItems: 'flex-start' }}>
                  {!n.read && <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.accent, marginTop: 5, flexShrink: 0 }} />}
                  <div style={{ flex: 1, opacity: n.read ? 0.7 : 1 }}>
                    <div style={{ fontSize: 12, color: C.textPrimary, lineHeight: 1.4 }}>{n.text}</div>
                    <div style={{ fontSize: 10, color: C.textMuted, marginTop: 2 }}>{n.time}</div>
                  </div>
                  <X size={13} color={C.textMuted} className="meno-hover" style={{ cursor: 'pointer', flexShrink: 0 }} onClick={() => setNotifs(ns => ns.filter(x => x.id !== n.id))} />
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function Dashboard({ user, activeTab, setTab, go, plans, deletePlan, toast, notifs, setNotifs, openPlan }) {
  const [temp, wx] = CITY_WEATHER[user.city] || ['22°C', 'sunny'];
  return (
    <div className="meno-main" style={{ flex: 1, background: C.surface, padding: '24px 28px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ ...DISPLAY, fontSize: 24, color: C.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>Good summer, {user.name}. <Sticker name="sun" size={26} /></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <NotifBell notifs={notifs} setNotifs={setNotifs} />
            <div style={{ fontSize: 12, color: C.textSecondary, display: 'flex', alignItems: 'center', gap: 6 }}>{user.city} · {temp} <Sticker name={wx === 'rainy' ? 'rain' : wx === 'mixed' ? 'cloud' : 'sun'} size={18} /></div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24, marginTop: 24, borderBottom: `1px solid ${C.border}` }}>
          {[['plans', 'My Plans'], ['activity', 'Recent Activity'], ['discover', 'Discover']].map(([id, label]) => (
            <div key={id} onClick={() => setTab(id)} className="meno-hover" style={{ paddingBottom: 10, cursor: 'pointer', ...DISPLAY, fontWeight: 600, fontSize: 14, color: activeTab === id ? C.accent : C.textSecondary, borderBottom: `2px solid ${activeTab === id ? C.accent : 'transparent'}`, marginBottom: -1 }}>{label}</div>
          ))}
        </div>

        <div style={{ marginTop: 24 }}>
          {activeTab === 'plans' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              <NewPlanCard onClick={() => go('planner')} />
              {plans.map((p, i) => <PlanCard key={p.id} p={p} i={i} onOpen={() => openPlan(p.id)} onDelete={() => deletePlan(p.id)} onShare={() => toast({ msg: 'Link copied!', type: 'info' })} />)}
            </div>
          )}
          {activeTab === 'activity' && (
            <div style={{ background: panelBg(), boxShadow: cardShadow, border: `1px solid ${C.border}` }}>
              {MOCK_ACTIVITY.map((a, i) => <ActivityRow key={a.id} a={a} last={i === MOCK_ACTIVITY.length - 1} />)}
            </div>
          )}
          {activeTab === 'discover' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
              {[['Helsinki', 12], ['Tampere', 7], ['Turku', 5]].map(([city, n], i) => <DiscoverCard key={city} city={city} n={n} i={i} onClick={() => go('planner')} />)}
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
      style={{ background: panelBg(), border: `2px dashed ${h ? C.accent + '99' : C.accent + '55'}`, boxShadow: cardShadow, padding: 16, minHeight: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}>
      <Plus size={28} color={C.accent} />
      <div style={{ fontSize: 13, color: C.textSecondary }}>Search a new plan</div>
    </div>
  );
}
function PlanCard({ p, i, onOpen, onDelete, onShare }) {
  const [h, setH] = useState(false);
  const vibe = VIBES.find(v => v.id === p.vibe);
  return (
    <div onClick={onOpen} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ background: panelBg(), border: `1px solid ${h ? C.accent + '55' : C.border}`, boxShadow: cardShadow, padding: 16, transform: h ? 'translateY(-2px)' : 'none', animation: `fadeUp 0.4s ease ${i * 80}ms both`, display: 'flex', flexDirection: 'column', gap: 12, cursor: 'pointer' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Sticker name={vibe?.sticker || 'sun'} size={30} />
          <div>
            <div style={{ ...DISPLAY, fontSize: 16, color: C.textPrimary }}>{p.title}</div>
            <div style={{ fontSize: 11, color: C.textSecondary, display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={11} /> {p.city}</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ background: C.panel, border: `1px solid ${C.gold}55`, color: C.gold, ...DISPLAY, fontSize: 12, padding: '2px 8px' }}>€{p.totalCost}</div>
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>{p.date}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ background: C.border, color: C.textSecondary, fontSize: 11, padding: '2px 8px' }}>{p.stops.length} stops</span>
        <span style={{ color: C.accent, fontSize: 11, display: 'flex', alignItems: 'center', gap: 3, marginLeft: 'auto' }}><Pencil size={11} /> Open</span>
        <button onClick={(e) => { e.stopPropagation(); onShare(); }} className="meno-hover" style={{ background: 'transparent', border: 'none', padding: 4 }}><Share2 size={14} color={C.accent} /></button>
        {h && <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="meno-hover" style={{ background: 'transparent', border: 'none', padding: 4 }}><Trash2 size={15} color={C.red} /></button>}
      </div>
    </div>
  );
}
function ActivityRow({ a, last }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: h ? C.panel : 'transparent', borderBottom: last ? 'none' : `1px solid ${C.panel}`, transition: 'all 0.15s ease' }}>
      <div style={{ width: 34, height: 34, borderRadius: '50%', overflow: 'hidden' }}><Avatar index={a.av} size={34} /></div>
      <div style={{ flex: 1, fontSize: 13, color: C.textPrimary }}>{a.text}</div>
      <div style={{ fontSize: 10, color: C.textMuted }}>{a.time}</div>
    </div>
  );
}
function DiscoverCard({ city, n, i, onClick }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ background: panelBg(), border: `1px solid ${h ? C.accent + '55' : C.border}`, boxShadow: cardShadow, padding: 20, cursor: 'pointer', animation: `fadeUp 0.4s ease ${i * 80}ms both` }}>
      <Sticker name="city" size={44} />
      <div style={{ ...DISPLAY, fontSize: 16, color: C.textPrimary, marginTop: 8 }}>{city}</div>
      <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>{n} active plans</div>
      <div style={{ fontSize: 12, color: C.accent, marginTop: 12 }}>Explore →</div>
    </div>
  );
}

/* ============================================================
   PLANNER
   ============================================================ */
function Planner({ inputs, setInputs, onSearch, loading, go }) {
  const Row = ({ label, right }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
      <span style={{ ...DISPLAY, fontSize: 14, color: C.textPrimary }}>{label}</span>{right}
    </div>
  );
  return (
    <div style={{ minHeight: '100vh', background: C.surface, padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <WindowChrome title="Find Your Plan" onClose={() => go('dashboard')}>
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.05s both' }}>
          <Row label={<span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Users size={16} /> People</span>} right={<span style={{ color: C.accent, ...DISPLAY }}>{inputs.people}</span>} />
          <input type="range" min={1} max={12} value={inputs.people} className="range-slider" onChange={e => setInputs(s => ({ ...s, people: +e.target.value }))} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: C.textMuted, marginTop: 6 }}><span>Solo</span><span>Large crew</span></div>
        </div>
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.1s both' }}>
          <Row label={<span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Wallet size={16} /> Total Budget</span>} right={<span style={{ color: C.gold, ...DISPLAY }}>€{inputs.budget}</span>} />
          <input type="range" min={10} max={200} step={10} value={inputs.budget} className="range-slider" onChange={e => setInputs(s => ({ ...s, budget: +e.target.value }))} />
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 6 }}>for your whole crew</div>
        </div>
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.15s both' }}>
          <div style={{ ...DISPLAY, fontSize: 14, color: C.textPrimary, marginBottom: 10 }}>Vibe</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {VIBES.map(v => <VibeButton key={v.id} v={v} selected={inputs.vibe === v.id} onClick={() => setInputs(s => ({ ...s, vibe: v.id }))} />)}
          </div>
        </div>
        <div style={{ marginBottom: 22, animation: 'fadeUp 0.3s ease 0.2s both' }}>
          <div style={{ ...DISPLAY, fontSize: 14, color: C.textPrimary, marginBottom: 8 }}>Where?</div>
          <select value={inputs.location} onChange={e => setInputs(s => ({ ...s, location: e.target.value }))} style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...inset }}>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={{ marginBottom: 18, fontSize: 11, color: C.textMuted, display: 'flex', alignItems: 'center', gap: 6, animation: 'fadeUp 0.3s ease 0.25s both' }}>
          <Check size={13} color={C.accent} /> No API key needed — MENO searches a real Finnish venue index.
        </div>
        <AccentButton full disabled={loading} onClick={onSearch} style={{ height: 48, fontSize: 16 }}>
          {loading ? <><Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Searching spots...</> : <><Search size={17} /> Find Spots</>}
        </AccentButton>
      </WindowChrome>
    </div>
  );
}
function VibeButton({ v, selected, onClick }) {
  const [h, setH] = useState(false);
  const b = selected ? C.purpleLight : (h ? C.accent + '66' : C.border);
  const bd = selected ? C.purpleDark : (h ? C.accent + '66' : C.border);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ position: 'relative', background: selected ? `linear-gradient(135deg, ${C.purple}, ${C.purpleDark})` : (h ? C.elevated : C.surface), borderTop: `${selected ? 2 : 1}px solid ${b}`, borderLeft: `${selected ? 2 : 1}px solid ${b}`, borderBottom: `${selected ? 2 : 1}px solid ${bd}`, borderRight: `${selected ? 2 : 1}px solid ${bd}`, padding: 12, textAlign: 'center', color: selected ? '#fff' : C.textSecondary, boxShadow: selected ? cardShadow : 'none' }}>
      <div style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6, borderRadius: '50%', background: C.accent, opacity: selected ? 1 : 0.4, boxShadow: selected ? `0 0 6px ${C.accent}` : 'none' }} />
      <div style={{ display: 'flex', justifyContent: 'center' }}><Sticker name={v.sticker} size={30} /></div>
      <div style={{ ...DISPLAY, fontSize: 11, fontWeight: 600, marginTop: 4 }}>{v.label}</div>
    </button>
  );
}

/* ============================================================
   PLAN OUTPUT
   ============================================================ */
function PlanScreen({ plan, inputs, go, savePlan, toast, onTweak, loading }) {
  const vibe = VIBES.find(v => v.id === (plan?.vibe || inputs.vibe));
  const over = plan && plan.totalCost > inputs.budget;
  const diff = plan ? plan.totalCost - inputs.budget : 0;
  return (
    <div style={{ minHeight: '100vh', background: C.surface, padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <WindowChrome title={loading ? 'Searching spots...' : plan.title} onClose={() => go('dashboard')} maxWidth={560}>
        {loading && <SkeletonPlan />}
        {!loading && plan && <>
          <div style={{ ...DISPLAY, fontSize: 22, color: C.textPrimary, animation: 'fadeUp 0.3s ease both' }}>{plan.title}</div>
          <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 6, animation: 'fadeUp 0.3s ease 0.08s both', lineHeight: 1.5 }}>{plan.summary}</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
            <Tag border={`${C.purple}66`} color={C.purpleLight}><Sticker name={vibe?.sticker} size={14} /> {vibe?.label}</Tag>
            <Tag border={C.border} color={C.textSecondary}><MapPin size={12} /> {inputs.location}</Tag>
            <Tag border={C.border} color={C.textSecondary}><Sticker name={plan.weather === 'rainy' ? 'rain' : plan.weather === 'mixed' ? 'cloud' : 'sun'} size={14} /> {plan.weather}</Tag>
          </div>
          {plan.weather === 'rainy' && <div style={{ marginTop: 14, background: `${C.blue}22`, borderLeft: `3px solid ${C.blue}`, padding: '8px 12px', fontSize: 12, color: C.textSecondary, display: 'flex', alignItems: 'center', gap: 6 }}><Sticker name="rain" size={16} /> Rainy forecast — indoor-first stops selected.</div>}
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>{plan.stops.map((s, i) => <StopCard key={i} s={s} i={i} />)}</div>
          <div style={{ marginTop: 18, background: `${C.gold}14`, borderTop: `1px solid ${C.gold}55`, borderBottom: `1px solid ${C.gold}55`, padding: '14px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, color: C.textSecondary }}>Total</div>
              <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>Budget: €{inputs.budget} — {over ? <span style={{ color: C.red }}>⚠ €{diff} over</span> : <span style={{ color: C.accent }}>✓ On budget</span>}</div>
            </div>
            <div style={{ ...DISPLAY, fontSize: 24, color: over ? C.red : C.accent }}>€{plan.totalCost}</div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <OutlineButton color={C.accent} onClick={() => toast({ msg: 'Link copied!', type: 'info' })} style={{ flex: 1 }}><Share2 size={13} /> Share Plan</OutlineButton>
            <OutlineButton color={C.gold} onClick={() => { savePlan(plan); toast({ msg: 'Plan saved!', type: 'success' }); }} style={{ flex: 1 }}><Save size={13} /> Save Plan</OutlineButton>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 10 }}>
            <TweakButton onClick={() => onTweak('cheaper')}><PiggyBank size={13} /> Cheaper</TweakButton>
            <TweakButton onClick={() => onTweak('active')}><Zap size={13} /> More Active</TweakButton>
            <TweakButton onClick={() => go('planner')}><RefreshCw size={13} /> New Plan</TweakButton>
          </div>
        </>}
      </WindowChrome>
    </div>
  );
}
function Tag({ children, border, color }) {
  return <span style={{ background: C.panel, border: `1px solid ${border}`, color, fontSize: 11, padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: 5 }}>{children}</span>;
}
function StopCard({ s, i }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ background: h ? panelBg(C.elevated) : C.surface, borderLeft: `4px solid ${h ? C.accent : C.blue}`, borderTop: `1px solid ${C.panel}`, borderRight: `1px solid ${C.panel}`, borderBottom: `1px solid ${C.panel}`, padding: 14, display: 'flex', justifyContent: 'space-between', gap: 12, transition: 'all 0.15s ease', animation: `fadeUp 0.4s ease ${i * 80}ms both` }}>
      <div style={{ display: 'flex', gap: 12, flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 22, height: 22, borderRadius: '50%', background: C.blue, color: '#fff', ...DISPLAY, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</div>
          <Sticker name={s.type === 'café' ? 'cafe' : s.type} size={26} />
        </div>
        <div>
          <div style={{ ...DISPLAY, fontSize: 14, color: C.textPrimary }}>{s.name}</div>
          <div style={{ fontSize: 10, fontWeight: 600, color: C.purpleLight, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 2 }}>{s.type}</div>
          <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4, lineHeight: 1.4 }}>{s.why}</div>
        </div>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ ...DISPLAY, fontSize: 18, color: C.red }}>€{s.cost}</div>
        <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{s.time}</div>
      </div>
    </div>
  );
}
function TweakButton({ children, onClick }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className="meno-hover"
      style={{ background: h ? panelBg(C.elevated) : C.elevated, border: `1px solid ${h ? C.accent + '55' : C.border}`, color: h ? C.textPrimary : C.textSecondary, fontSize: 12, padding: '10px 6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>{children}</button>
  );
}
function SkeletonPlan() {
  const bar = (w) => <div style={{ height: 14, width: w, marginBottom: 10, background: `linear-gradient(90deg, ${C.panel} 25%, ${C.border} 50%, ${C.panel} 75%)`, backgroundSize: '800px 100%', animation: 'shimmer 1.4s infinite linear' }} />;
  return <div>{bar('60%')}{bar('90%')}<div style={{ marginTop: 16 }}>{[0, 1, 2].map(i => <div key={i} style={{ marginBottom: 10 }}>{bar('100%')}{bar('70%')}</div>)}</div></div>;
}

/* ============================================================
   PLAN DETAIL / EDIT
   ============================================================ */
function PlanDetail({ plan, go, onSave, onDelete, toast }) {
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState(plan);
  useEffect(() => { setDraft(plan); setEdit(false); }, [plan]);
  if (!plan) return null;
  const vibe = VIBES.find(v => v.id === draft.vibe);
  const total = draft.stops.reduce((s, x) => s + (+x.cost || 0), 0);
  const setStop = (i, key, val) => setDraft(d => ({ ...d, stops: d.stops.map((s, idx) => idx === i ? { ...s, [key]: val } : s) }));
  const removeStop = (i) => setDraft(d => ({ ...d, stops: d.stops.filter((_, idx) => idx !== i) }));
  const save = () => { onSave({ ...draft, totalCost: total }); setEdit(false); toast({ msg: 'Plan updated!', type: 'success' }); };
  return (
    <div style={{ minHeight: '100vh', background: C.surface, padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <WindowChrome title={draft.title} onClose={() => go('dashboard')} maxWidth={600}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <button onClick={() => go('dashboard')} className="meno-hover" style={{ background: 'transparent', border: 'none', color: C.textSecondary, fontSize: 12, display: 'flex', alignItems: 'center', gap: 5, padding: 0 }}><ArrowLeft size={15} /> Back to plans</button>
          <div style={{ display: 'flex', gap: 8 }}>
            {!edit && <OutlineButton color={C.accent} onClick={() => setEdit(true)} style={{ padding: '6px 12px' }}><Pencil size={13} /> Edit</OutlineButton>}
            {edit && <OutlineButton color={C.textMuted} onClick={() => { setDraft(plan); setEdit(false); }} style={{ padding: '6px 12px' }}>Cancel</OutlineButton>}
            <OutlineButton color={C.red} onClick={() => { onDelete(plan.id); go('dashboard'); toast({ msg: 'Plan deleted', type: 'info' }); }} style={{ padding: '6px 12px' }}><Trash2 size={13} /></OutlineButton>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          {edit ? (
            <input value={draft.title} onChange={e => setDraft(d => ({ ...d, title: e.target.value }))} style={{ width: '100%', background: C.surface, color: C.textPrimary, ...DISPLAY, fontSize: 20, padding: 10, ...inset }} />
          ) : (
            <div style={{ ...DISPLAY, fontSize: 22, color: C.textPrimary }}>{draft.title}</div>
          )}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            <Tag border={`${C.purple}66`} color={C.purpleLight}><Sticker name={vibe?.sticker || 'sun'} size={14} /> {vibe?.label}</Tag>
            <Tag border={C.border} color={C.textSecondary}><MapPin size={12} /> {draft.city}</Tag>
            <Tag border={C.border} color={C.textSecondary}><Clock size={12} /> {draft.stops.length} stops</Tag>
            <Tag border={C.border} color={C.textSecondary}>{draft.date}</Tag>
          </div>
        </div>

        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {draft.stops.map((s, i) => (
            <div key={i} style={{ background: C.surface, borderLeft: `4px solid ${C.blue}`, borderTop: `1px solid ${C.panel}`, borderRight: `1px solid ${C.panel}`, borderBottom: `1px solid ${C.panel}`, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', gap: 12, flex: 1 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: C.blue, color: '#fff', ...DISPLAY, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div>
                    <Sticker name={s.type === 'café' ? 'cafe' : s.type} size={26} />
                  </div>
                  <div style={{ flex: 1 }}>
                    {edit ? <input value={s.name} onChange={e => setStop(i, 'name', e.target.value)} style={{ width: '100%', background: C.elevated, color: C.textPrimary, ...DISPLAY, fontSize: 14, padding: 6, ...inset }} /> : <div style={{ ...DISPLAY, fontSize: 14, color: C.textPrimary }}>{s.name}</div>}
                    <div style={{ fontSize: 10, fontWeight: 600, color: C.purpleLight, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 4 }}>{s.type} · {s.time}</div>
                    {edit ? <textarea value={s.why} onChange={e => setStop(i, 'why', e.target.value)} rows={2} style={{ width: '100%', background: C.elevated, color: C.textSecondary, fontSize: 12, padding: 6, marginTop: 6, ...inset, resize: 'vertical' }} /> : <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4, lineHeight: 1.4 }}>{s.why}</div>}
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  {edit ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}><span style={{ color: C.red, ...DISPLAY }}>€</span><input type="number" value={s.cost} onChange={e => setStop(i, 'cost', +e.target.value)} style={{ width: 56, background: C.elevated, color: C.red, ...DISPLAY, fontSize: 16, padding: 4, ...inset }} /></div>
                  ) : (
                    <div style={{ ...DISPLAY, fontSize: 18, color: C.red }}>€{s.cost}</div>
                  )}
                  {edit && <button onClick={() => removeStop(i)} className="meno-hover" style={{ background: 'transparent', border: 'none', marginTop: 8, padding: 2 }}><Trash2 size={14} color={C.red} /></button>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 18, background: `${C.gold}14`, borderTop: `1px solid ${C.gold}55`, borderBottom: `1px solid ${C.gold}55`, padding: '14px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 12, color: C.textSecondary }}>Total for the crew</div>
          <div style={{ ...DISPLAY, fontSize: 24, color: C.accent }}>€{total}</div>
        </div>

        {edit ? (
          <div style={{ marginTop: 16 }}><AccentButton full onClick={save}><Save size={15} /> Save Changes</AccentButton></div>
        ) : (
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <OutlineButton color={C.accent} onClick={() => toast({ msg: 'Link copied!', type: 'info' })} style={{ flex: 1 }}><Share2 size={13} /> Share</OutlineButton>
            <OutlineButton color={C.gold} onClick={() => setEdit(true)} style={{ flex: 1 }}><Pencil size={13} /> Edit Details</OutlineButton>
          </div>
        )}
      </WindowChrome>
    </div>
  );
}

/* ============================================================
   FRIENDS
   ============================================================ */
function Friends({ toast }) {
  const [query, setQuery] = useState('');
  const [pending, setPending] = useState([
    { id: 101, name: 'Emil H.', av: 3, city: 'Vaasa' },
    { id: 102, name: 'Venla S.', av: 0, city: 'Jyväskylä' },
  ]);
  const [newFriend, setNewFriend] = useState('');
  const filtered = MOCK_FRIENDS.filter(f => f.name.toLowerCase().includes(query.toLowerCase()) || f.city.toLowerCase().includes(query.toLowerCase()));
  const online = MOCK_FRIENDS.filter(f => f.status === 'online').length;
  return (
    <div className="meno-main" style={{ flex: 1, background: C.surface, padding: '24px 28px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 760 }}>
        <div style={{ ...DISPLAY, fontSize: 24, color: C.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}><Users size={24} color={C.accent} /> Your Crew</div>
        <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4 }}>{MOCK_FRIENDS.length} friends · {online} online</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 18, background: C.surface, padding: '10px 14px', ...inset }}>
          <Search size={15} color={C.textMuted} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search friends..." style={{ flex: 1, background: 'transparent', border: 'none', color: C.textPrimary, fontSize: 12, outline: 'none' }} />
        </div>
        {pending.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <div style={{ ...DISPLAY, fontSize: 14, color: C.textPrimary, marginBottom: 8 }}>{pending.length} pending</div>
            <div style={{ background: panelBg(), boxShadow: cardShadow, border: `1px solid ${C.border}` }}>
              {pending.map((p, i) => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: i === pending.length - 1 ? 'none' : `1px solid ${C.panel}` }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', overflow: 'hidden' }}><Avatar index={p.av} size={34} /></div>
                  <div style={{ flex: 1 }}><div style={{ ...DISPLAY, fontSize: 13, color: C.textPrimary }}>{p.name}</div><div style={{ fontSize: 11, color: C.textSecondary }}>{p.city}</div></div>
                  <OutlineButton color={C.accent} onClick={() => { setPending(ps => ps.filter(x => x.id !== p.id)); toast({ msg: `${p.name} added! 🎉`, type: 'success' }); }} style={{ padding: '4px 12px', fontSize: 11 }}>Accept</OutlineButton>
                  <OutlineButton color={C.red} onClick={() => { setPending(ps => ps.filter(x => x.id !== p.id)); toast({ msg: 'Request declined', type: 'info' }); }} style={{ padding: '4px 12px', fontSize: 11 }}>Decline</OutlineButton>
                </div>
              ))}
            </div>
          </div>
        )}
        <div style={{ marginTop: 20, background: panelBg(), boxShadow: cardShadow, border: `1px solid ${C.border}` }}>
          {filtered.map((f, i) => <FriendRow key={f.id} f={f} last={i === filtered.length - 1} toast={toast} />)}
          {filtered.length === 0 && <div style={{ padding: 20, fontSize: 12, color: C.textMuted, textAlign: 'center' }}>No friends match "{query}"</div>}
        </div>
        <div style={{ marginTop: 20, border: `2px dashed ${C.border}`, padding: 16 }}>
          <div style={{ ...DISPLAY, fontSize: 14, color: C.textPrimary, marginBottom: 10 }}>Add a friend by username</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <input value={newFriend} onChange={e => setNewFriend(e.target.value)} placeholder="@username" style={{ flex: 1, background: C.surface, color: C.textPrimary, fontSize: 12, padding: 10, ...inset }} />
            <AccentButton onClick={() => { if (newFriend.trim()) { setPending(ps => [...ps, { id: Date.now(), name: newFriend, av: 5, city: 'Finland' }]); setNewFriend(''); toast({ msg: 'Invite sent! 🎉', type: 'success' }); } }} style={{ padding: '8px 16px', fontSize: 13 }}>Send Invite</AccentButton>
          </div>
        </div>
      </div>
    </div>
  );
}
function FriendRow({ f, last, toast }) {
  const [h, setH] = useState(false);
  const sc = f.status === 'online' ? C.accent : f.status === 'away' ? C.yellow : C.textMuted;
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: h ? C.panel : 'transparent', borderBottom: last ? 'none' : `1px solid ${C.panel}`, transition: 'all 0.15s ease' }}>
      <div style={{ position: 'relative' }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', overflow: 'hidden' }}><Avatar index={f.av} size={40} /></div>
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: 9, height: 9, borderRadius: '50%', background: sc, boxShadow: `0 0 0 2px ${C.elevated}` }}>{f.status === 'online' && <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: sc, animation: 'ping 1.6s ease-out infinite' }} />}</div>
      </div>
      <div style={{ flex: 1 }}><div style={{ ...DISPLAY, fontSize: 14, color: C.textPrimary }}>{f.name}</div><div style={{ fontSize: 11, color: C.textSecondary }}>{f.city}</div></div>
      <span style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.textSecondary, fontSize: 10, padding: '3px 8px' }}>{f.lastPlan}</span>
      {h && <AccentButton onClick={() => toast({ msg: `Invited ${f.name}! 🎉`, type: 'success' })} style={{ padding: '5px 10px', fontSize: 11 }}>Invite</AccentButton>}
    </div>
  );
}

/* ============================================================
   PROFILE
   ============================================================ */
function Profile({ user, setUser, go, toast, plansCount, onReset }) {
  const [name, setName] = useState(user.name);
  const [city, setCity] = useState(user.city);
  const [vibe, setVibe] = useState(user.vibe || 'terrace');
  const [dangerOpen, setDangerOpen] = useState(false);
  const cycleAvatar = () => setUser(u => ({ ...u, av: (u.av + 1) % 6 }));
  const stats = [['Plans built', plansCount], ['Friends', MOCK_FRIENDS.length], ['Cities explored', 4]];
  return (
    <div style={{ minHeight: '100vh', background: C.surface, padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <Orbs />
      <WindowChrome title="Your Profile" onClose={() => go('dashboard')} maxWidth={480}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', overflow: 'hidden', boxShadow: cardShadow, border: `2px solid ${C.accent}55` }}><Avatar index={user.av} size={80} /></div>
          <div onClick={cycleAvatar} className="meno-hover" style={{ fontSize: 11, color: C.accent, marginTop: 8, cursor: 'pointer' }}>Change avatar</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 20 }}>
          {stats.map(([label, n]) => <div key={label} style={{ background: C.surface, ...inset, padding: 14, textAlign: 'center' }}><div style={{ ...DISPLAY, fontSize: 24, color: C.accent }}>{n}</div><div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>{label}</div></div>)}
        </div>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div><div style={{ fontSize: 12, fontWeight: 600, color: C.textSecondary, marginBottom: 6 }}>Name</div><input value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...inset }} /></div>
          <div><div style={{ fontSize: 12, fontWeight: 600, color: C.textSecondary, marginBottom: 6 }}>Home city</div><select value={city} onChange={e => setCity(e.target.value)} style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...inset }}>{CITIES.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
          <div><div style={{ fontSize: 12, fontWeight: 600, color: C.textSecondary, marginBottom: 6 }}>Preferred vibe</div><select value={vibe} onChange={e => setVibe(e.target.value)} style={{ width: '100%', background: C.surface, color: C.textPrimary, fontSize: 13, padding: 10, ...inset }}>{VIBES.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}</select></div>
        </div>
        <div style={{ marginTop: 20 }}><AccentButton full onClick={() => { setUser(u => ({ ...u, name, city, vibe })); toast({ msg: 'Profile updated! ✅', type: 'success' }); }}>Save Profile</AccentButton></div>
        <div style={{ marginTop: 20, borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
          <div onClick={() => setDangerOpen(o => !o)} style={{ fontSize: 11, color: C.red, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>Danger zone {dangerOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}</div>
          {dangerOpen && <div style={{ marginTop: 10 }}><OutlineButton color={C.red} onClick={onReset} style={{ width: '100%' }}>Reset App</OutlineButton></div>}
        </div>
      </WindowChrome>
    </div>
  );
}

/* ============================================================
   SETTINGS MODAL
   ============================================================ */
function SettingsModal({ onClose, toast }) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: `${C.void}AA`, backdropFilter: 'blur(8px)', zIndex: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, animation: 'fadeIn 0.2s ease' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 420 }}>
        <WindowChrome title="Settings" onClose={onClose} maxWidth={420}>
          <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>MENO runs entirely in your browser and searches a curated index of real Finnish venues — no account, no API key, no credits used.</div>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.textSecondary }}><span>Version</span><span style={{ color: C.textPrimary }}>MVP 0.2</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.textSecondary }}><span>Language</span><span style={{ color: C.textPrimary }}>English</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.textSecondary }}><span>Venue index</span><span style={{ color: C.accent }}>{Object.values(PLACES).flat().length} spots</span></div>
          </div>
          <div style={{ marginTop: 16 }}><AccentButton full onClick={() => { toast({ msg: 'Settings saved! ✅', type: 'success' }); onClose(); }}>Done</AccentButton></div>
        </WindowChrome>
      </div>
    </div>
  );
}

/* ============================================================
   ROOT
   ============================================================ */
export default function App() {
  const [screen, setScreen] = useState('loading');
  const [user, setUser] = useState({ name: 'Rami', av: 5, city: 'Espoo', vibe: 'terrace' });
  const [inputs, setInputs] = useState({ people: 3, budget: 50, vibe: 'terrace', location: 'Helsinki' });
  const [plan, setPlan] = useState(null);
  const [plans, setPlans] = useState(SEED_PLANS);
  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [activeTab, setActiveTab] = useState('plans');
  const [showSettings, setShowSettings] = useState(false);
  const [notifs, setNotifs] = useState([
    { id: 1, text: 'Liisa invited you to “Terrace Tour HKI”.', time: '2h ago', read: false },
    { id: 2, text: 'Your saved plan “Espoo Cabin & Sauna Day” is trending with friends.', time: '1d ago', read: false },
  ]);

  const toast = (n) => setNotification(n);
  const pushNotif = (text) => setNotifs(ns => [{ id: Date.now(), text, time: 'just now', read: false }, ...ns]);

  const savePlan = (p) => {
    const rec = { ...p, id: 'p' + Date.now(), city: p.city || inputs.location, vibe: p.vibe || inputs.vibe, date: 'Today' };
    setPlans(ps => [rec, ...ps]);
    pushNotif(`You saved “${rec.title}”.`);
  };
  const updatePlan = (p) => setPlans(ps => ps.map(x => x.id === p.id ? p : x));
  const deletePlan = (id) => setPlans(ps => ps.filter(p => p.id !== id));
  const openPlan = (id) => { setOpenId(id); setScreen('detail'); };

  const doSearch = (mod) => {
    setLoading(true);
    setScreen('plan');
    // brief "searching" beat so the loading state reads, then resolve locally.
    setTimeout(() => {
      try {
        const result = searchPlan(inputs, typeof mod === 'string' ? mod : undefined);
        setPlan(result);
        toast({ msg: 'Found real spots! 🎉', type: 'success' });
      } catch (e) {
        toast({ msg: 'Something went wrong — try again.', type: 'error' });
        setScreen('planner');
      } finally {
        setLoading(false);
      }
    }, 900);
  };

  const resetApp = () => {
    setUser({ name: 'Rami', av: 5, city: 'Espoo', vibe: 'terrace' });
    setInputs({ people: 3, budget: 50, vibe: 'terrace', location: 'Helsinki' });
    setPlan(null); setPlans(SEED_PLANS); setScreen('landing');
  };

  const isShell = ['dashboard', 'friends'].includes(screen);
  const openPlanObj = plans.find(p => p.id === openId);

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Grain />
      <Toast notification={notification} onDone={() => setNotification(null)} />

      {screen === 'loading' && <LoadingScreen onDone={() => setScreen('landing')} />}
      {screen === 'landing' && <Landing onEnter={() => setScreen('dashboard')} setInputsVibe={(v) => setInputs(s => ({ ...s, vibe: v }))} />}

      {isShell && (
        <div style={{ display: 'flex', minHeight: '100vh', background: C.surface }}>
          <Sidebar user={user} screen={screen} go={setScreen} setTab={setActiveTab} onSettings={() => setShowSettings(true)} />
          {screen === 'dashboard' && <Dashboard user={user} activeTab={activeTab} setTab={setActiveTab} go={setScreen} plans={plans} deletePlan={deletePlan} toast={toast} notifs={notifs} setNotifs={setNotifs} openPlan={openPlan} />}
          {screen === 'friends' && <Friends toast={toast} />}
          <MobileTabBar go={setScreen} onSettings={() => setShowSettings(true)} />
        </div>
      )}

      {screen === 'planner' && <Planner inputs={inputs} setInputs={setInputs} onSearch={() => doSearch()} loading={loading} go={setScreen} />}
      {screen === 'plan' && (plan || loading) && <PlanScreen plan={plan} inputs={inputs} go={setScreen} savePlan={savePlan} toast={toast} onTweak={doSearch} loading={loading} />}
      {screen === 'detail' && <PlanDetail plan={openPlanObj} go={setScreen} onSave={updatePlan} onDelete={deletePlan} toast={toast} />}
      {screen === 'profile' && <Profile user={user} setUser={setUser} go={setScreen} toast={toast} plansCount={plans.length} onReset={resetApp} />}

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} toast={toast} />}
    </>
  );
}
