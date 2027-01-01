// Shared doll drawing: used by dress-up and puppy-home. Needs a global 'look'.
const SKIN = ['#fde3cf', '#f6d0b1', '#eab68f', '#d39a6a', '#b57a4e', '#8d5a36', '#6b4128', '#4a2c1b'];
const EYES = { brown: '#5a3a1e', hazel: '#8a6a2e', green: '#3f7d4e', blue: '#3a7bd5', grey: '#7d8a96' };
const HAIR = { black: '#1c1a19', darkbrown: '#3b2418', brown: '#6b4226', blonde: '#e3c27a', golden: '#d9a43a', red: '#b5452a', purple: '#7d4bc4', pink: '#f07ab8' };
const CLOTH = { pink: '#f472b6', black: '#26262b', gold: '#d4a72c', purple: '#8b5cf6', navy: '#1e3a6e', blue: '#60a5fa',
  red: '#dc2626', green: '#2f855a', mint: '#8fd9c3', silver: '#bfc5cc', cream: '#efe3c8', white: '#f5f5f5' };
const LIPS = { natural: 'natural', pink: '#e85d9a', red: '#c8102e', berry: '#8e2a5a', nude: '#c99a86' };
const SHADOW = { none: 'none', pink: '#f4a6c8', purple: '#a68ad9', gold: '#d9b45a', blue: '#8ab4e8' };
const BLUSH = { none: 'none', soft: '#f7a8a8', rosy: '#f07c9c' };

const DEFAULT = { skin: '1', eyes: 'brown', hairStyle: 'long', hairColor: 'black', lips: 'pink', shadow: 'none', blush: 'soft',
  outfit: 'gown', cloth: 'pink', pattern: 'plain', shoes: 'heels', shoeColor: 'black', extras: ['earrings'], place: 'shop' };

// ---------- colour helpers ----------
function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function hex(c) { return '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function mix(a, b, t) { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); }
const dark = (c, t = 0.25) => mix(c, '#000000', t);
const light = (c, t = 0.25) => mix(c, '#ffffff', t);
const isLight = c => { const [r, g, b] = rgb(c); return r * 0.3 + g * 0.59 + b * 0.11 > 170; };
const M = inner => `<g transform="translate(200 0) scale(-1 1)">${inner}</g>`;
const both = inner => inner + M(inner);
function grad(id, c, edge = 0.22) {
  return `<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${dark(c, edge)}"/><stop offset=".45" stop-color="${light(c, .08)}"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${dark(c, edge)}"/></linearGradient>`;
}

// ---------- body parts ----------
const LEG = 'M79 184 Q77 225 82 262 L84 330 L85 368 L94 368 L95 330 L98 262 Q100 225 100 192 Z';
const ARM = 'M76 92 Q68 94 67 108 L63 150 Q61 172 59 196 L66 197 Q68 172 70 152 L76 118 Z';
const SLEEVE = 'M74 90 Q64 93 63 108 L59 150 Q57 172 56 194 L69 195 Q71 172 73 152 L81 116 Z';
const TORSO = 'M76 92 Q100 88 124 92 L122 112 Q117 132 114 150 Q121 168 122 188 L78 188 Q79 168 86 150 Q83 132 78 112 Z';
const BODICE = 'M79 98 Q90 104 100 104 Q110 104 121 98 L121 112 Q116 132 113 150 L87 150 Q84 132 79 112 Z';

function shoe(style, c) {
  const st = `stroke="${dark(c, .45)}" stroke-width=".8"`;
  if (style === 'heels') return `<path d="M96 362 L97.5 373 L96.5 388 L94.5 388 L93.5 377 Q84 378 76 384 Q70 387 69.5 382.5 Q72 376 80 373 Q86 370 88 364 Z" fill="url(#shoeG)" ${st}/>
    <path d="M88 366 Q92 368 96 366" stroke="${dark(c, .3)}" stroke-width="1.6" fill="none"/><path d="M74 381 Q78 378 82 377" stroke="rgba(255,255,255,.55)" stroke-width="1.2" fill="none"/>`;
  if (style === 'flats') return `<path d="M95 364 Q97.5 376 96.5 385 L74 385.5 Q68 385 69.5 380 Q73 375 84 372.5 Q88 369 88 364 Z" fill="url(#shoeG)" ${st}/>
    <path d="M74 383 L96 383" stroke="${dark(c, .4)}" stroke-width="1.5"/><path d="M75 376 L80 373.5 L80 379 Z M85 376 L80 373.5 L80 379 Z" fill="${dark(c, .2)}"/><circle cx="80" cy="376.3" r="1.3" fill="${light(c, .4)}"/>`;
  if (style === 'sneakers') return `<path d="M97 362 Q99.5 374 98.5 382 L70 382 Q66 382 67 377 Q70 371 80 369.5 L86 363 Z" fill="url(#shoeG)" ${st}/>
    <path d="M66.5 380 L99 380 L99 386 L68 386 Q65.5 383.5 66.5 380 Z" fill="#fafafa" stroke="#bbb" stroke-width=".8"/>
    <path d="M80 371 L85 366 M82 373 L87 368 M84 375 L89 370 M85 366 L84 375" stroke="#fff" stroke-width="1.1"/>
    <path d="M72 378 Q84 372 96 376" stroke="${isLight(c) ? '#e8508f' : '#fff'}" stroke-width="1.6" fill="none"/>`;
  return `<path d="M82 300 L97.5 300 L97.5 378 L98.5 389 L93 389 L92.5 384 L73 384.5 Q67 384 68.5 379 Q72 374 82 371.5 Z" fill="url(#shoeG)" ${st}/>
    <path d="M82 306 L97.5 306" stroke="${dark(c, .35)}" stroke-width="2"/><rect x="85" y="340" width="10" height="5" rx="1" fill="none" stroke="#d4a72c" stroke-width="1.3"/>
    <path d="M90 308 L90 368" stroke="rgba(255,255,255,.25)" stroke-width="2"/>`;
}

function hairBack(style) {
  const h = 'url(#hairG)';
  if (style === 'long') return `<path d="M80 50 Q78 24 100 24 Q122 24 120 50 Q124 84 128 150 Q114 158 100 154 Q86 158 72 150 Q76 84 80 50 Z" fill="${h}"/>`;
  if (style === 'curly') {
    let s = `<path d="M80 50 Q76 24 100 22 Q124 24 120 50 Q128 90 130 132 Q100 146 70 132 Q72 90 80 50 Z" fill="${h}"/>`;
    for (let y = 34; y <= 132; y += 11) {
      const x = 78 - (y - 34) * 0.09;
      s += both(`<circle cx="${x.toFixed(1)}" cy="${y}" r="8.5" fill="${h}"/><circle cx="${(x + 3).toFixed(1)}" cy="${y + 5}" r="3" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1"/>`);
    }
    return s;
  }
  if (style === 'bob') return `<path d="M79 48 Q78 24 100 24 Q122 24 121 48 L124 82 Q112 88 100 86 Q88 88 76 82 Z" fill="${h}"/>`;
  if (style === 'pony') return `<path d="M112 30 Q142 34 136 104 Q131 118 125 106 Q129 66 112 40 Z" fill="${h}"/>`;
  if (style === 'bun') return `<circle cx="100" cy="20" r="12" fill="${h}"/><path d="M92 16 Q100 12 108 18" stroke="rgba(0,0,0,.2)" fill="none"/>`;
  return '';
}

function hairFront(style, hc) {
  const h = 'url(#hairG)', strand = dark(hc, .35);
  let s = '';
  if (style === 'pony' || style === 'bun') {
    s += `<path d="M82 54 Q78 26 100 26 Q122 26 118 54 Q116 36 100 33 Q84 36 82 54 Z" fill="${h}"/>`;
    s += `<path d="M88 34 Q100 29 112 34" stroke="${strand}" stroke-width=".7" fill="none" opacity=".6"/>`;
    if (style === 'pony') s += `<circle cx="115" cy="33" r="2.6" fill="#e8508f"/>`;
  } else if (style === 'braids') {
    s += `<path d="M81 56 Q78 26 100 26 Q122 26 119 56 Q116 36 100 30 Q84 36 81 56 Z" fill="${h}"/>`;
    let b = '';
    for (let i = 0; i < 10; i++) {
      const y = 60 + i * 9, x = 81 + i * 0.5;
      b += `<ellipse cx="${x}" cy="${y}" rx="5.2" ry="6" fill="${h}" stroke="${strand}" stroke-width=".6"/><path d="M${x - 4} ${y - 2} Q${x} ${y + 3} ${x + 4} ${y - 2}" stroke="${strand}" stroke-width=".6" fill="none"/>`;
    }
    b += `<path d="M86 150 L82 146 L82 154 Z M86 150 L90 146 L90 154 Z" fill="#c8102e"/><path d="M86 152 L84 160 M86 152 L88 160" stroke="${h}" stroke-width="2"/>`;
    s += both(b);
  } else {
    s += `<path d="M81 56 Q77 26 100 26 Q123 26 119 56 Q117 42 108 37 Q96 46 83 52 Z" fill="${h}"/>`;
    const end = style === 'bob' ? 82 : style === 'curly' ? 96 : 104;
    s += both(`<path d="M81 50 Q78 72 76 ${end} Q80 ${end + 2} 84 ${end - 4} Q83 70 85 52 Z" fill="${h}"/>`);
    s += `<path d="M96 30 Q90 40 84 50 M104 32 Q100 38 92 46" stroke="${strand}" stroke-width=".7" fill="none" opacity=".55"/>`;
  }
  s += `<path d="M88 31 Q100 26 112 31" stroke="rgba(255,255,255,.35)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  return s;
}

function face(skin) {
  const eye = EYES[look.eyes] || EYES.brown;
  const lipC = look.lips === 'natural' || !LIPS[look.lips] ? mix(skin, '#b0485a', .45) : LIPS[look.lips];
  const sh = SHADOW[look.shadow], bl = BLUSH[look.blush];
  const hc = HAIR[look.hairColor] || HAIR.black;
  let s = '';
  if (bl && bl !== 'none') s += both(`<ellipse cx="88" cy="64" rx="5.5" ry="3.4" fill="url(#blushG)"/>`);
  let e = '';
  if (sh && sh !== 'none') e += `<path d="M86.5 54 Q92 46.5 97.5 54 Q92 50.5 86.5 54 Z" fill="${sh}" opacity=".75"/>`;
  e += `<path d="M88 47.5 Q92 45 96.5 46.8" stroke="${dark(hc, .2)}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M88 55 Q92 51 96 55 Q92 57.5 88 55 Z" fill="#fff"/>
    <circle cx="92" cy="54.6" r="2.4" fill="${eye}"/><circle cx="92" cy="54.6" r="1.1" fill="#111"/><circle cx="92.8" cy="53.8" r=".6" fill="#fff"/>
    <path d="M87.6 55 Q92 50.4 96.4 55" stroke="#1a1a1a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M88 54 L86.6 52.8 M89.2 52.6 L88.2 51.2" stroke="#1a1a1a" stroke-width=".7" stroke-linecap="round"/>`;
  s += both(e);
  s += `<path d="M100 57 Q98.5 63 99.5 65.8 Q101 66.6 103 65.6" stroke="${dark(skin, .3)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
    <path d="M95 71 Q97.5 69.2 100 70.2 Q102.5 69.2 105 71 Q100 72.3 95 71 Z" fill="${dark(lipC, .1)}"/>
    <path d="M95 71 Q100 75.8 105 71 Q100 72.3 95 71 Z" fill="${lipC}"/>
    <path d="M98.5 73.4 Q100 74 101.5 73.4" stroke="rgba(255,255,255,.5)" stroke-width=".7" fill="none"/>`;
  return s;
}

function cloth(d, extra = '') {
  const c = CLOTH[look.cloth] || CLOTH.pink;
  let s = `<path d="${d}" fill="url(#fabG)" stroke="${dark(c, .35)}" stroke-width=".8" ${extra}/>`;
  if (look.pattern && look.pattern !== 'plain') s += `<path d="${d}" fill="url(#pat)" ${extra}/>`;
  return s;
}
function folds(list, c, op = .3) { return list.map(d => `<path d="${d}" stroke="${dark(c, .35)}" stroke-width="1.3" fill="none" opacity="${op}" stroke-linecap="round"/>`).join(''); }

function outfit(c) {
  const fc = dark(c, .35);
  const straps = both(`<path d="M83 100 L84 90" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`);
  switch (look.outfit) {
    case 'gown': return straps + cloth('M87 148 L113 148 Q138 230 166 380 Q100 394 34 380 Q62 230 87 148 Z')
      + folds(['M95 160 Q88 260 76 388', 'M105 160 Q112 260 124 388', 'M90 156 Q70 260 52 382', 'M110 156 Q130 260 148 382', 'M100 160 L100 390'], c)
      + cloth(BODICE) + `<path d="M86 147 Q100 151 114 147 L114 154 Q100 158 86 154 Z" fill="${fc}"/>`
      + `<path d="M84 104 Q100 112 116 104" stroke="${light(c, .4)}" stroke-width="1" fill="none" opacity=".7"/>`;
    case 'cocktail': return straps + cloth('M87 148 L113 148 Q126 186 136 240 Q100 250 64 240 Q74 186 87 148 Z')
      + folds(['M95 156 Q88 200 80 244', 'M105 156 Q112 200 120 244', 'M100 156 L100 248'], c)
      + cloth(BODICE) + `<path d="M79 98 Q90 112 100 104 Q110 112 121 98" stroke="${fc}" stroke-width="1" fill="none"/>`
      + `<circle cx="100" cy="150" r="3.5" fill="${light(c, .5)}" stroke="${fc}" stroke-width=".6"/>`;
    case 'jeans': {
      const jeanL = 'M78 174 L100 174 L100 198 Q99 230 97 262 L96 366 L83 366 L82 262 Q77 228 78 174 Z';
      return both(`<path d="${jeanL}" fill="url(#denimG)" stroke="#23385c" stroke-width=".8"/><path d="M88 200 Q86 280 89 364" stroke="#d9a440" stroke-width=".6" fill="none" stroke-dasharray="2 1.5" opacity=".8"/><path d="M80 186 Q88 190 92 182" stroke="#d9a440" stroke-width=".6" fill="none" stroke-dasharray="2 1.5"/>`)
        + `<path d="M78 174 L122 174 L122 180 L78 180 Z" fill="#2f4a75"/>`
        + cloth('M74 92 Q100 86 126 92 L138 118 L126 123 L122 112 Q119 140 120 178 L80 178 Q81 140 78 112 L74 123 L62 118 Z')
        + `<path d="M91 89 Q100 97 109 89" stroke="${fc}" stroke-width="1.6" fill="none"/>` + folds(['M86 130 Q90 150 88 172', 'M114 130 Q110 150 112 172'], c, .25);
    }
    case 'skirt': return cloth('M82 166 L118 166 Q126 210 132 256 Q100 262 68 256 Q74 210 82 166 Z')
      + folds(['M88 170 L80 256', 'M94 170 L90 258', 'M100 170 L100 259', 'M106 170 L110 258', 'M112 170 L120 256'], c, .35)
      + both(`<path d="${SLEEVE}" fill="url(#whiteG)" stroke="#ccc" stroke-width=".8"/><path d="M57 190 L69 191" stroke="#ccc" stroke-width="1.2"/>`)
      + `<path d="M76 92 Q100 88 124 92 L122 112 Q118 140 119 172 L81 172 Q82 140 78 112 Z" fill="url(#whiteG)" stroke="#ccc" stroke-width=".8"/>`
      + `<path d="M90 88 L100 100 L110 88 L106 86 L100 94 L94 86 Z" fill="#fff" stroke="#bbb" stroke-width=".8"/>`
      + [110, 126, 142, 158].map(y => `<circle cx="100" cy="${y}" r="1.4" fill="#ddd" stroke="#aaa" stroke-width=".4"/>`).join('')
      + `<path d="M81 166 L119 166 L119 172 L81 172 Z" fill="${fc}"/>`;
    case 'coat': return both(`<path d="${SLEEVE}" fill="url(#fabG)" stroke="${fc}" stroke-width=".8"/><path d="M56 186 L69 187 L69 194 L56 194 Z" fill="${dark(c, .15)}"/>`)
      + cloth('M72 92 Q100 86 128 92 L124 114 Q120 136 118 150 Q128 220 134 296 Q100 302 66 296 Q72 220 82 150 Q80 136 76 114 Z')
      + `<path d="M100 96 L100 298" stroke="${fc}" stroke-width="1.2"/>` + folds(['M90 160 Q84 230 80 294', 'M110 160 Q116 230 120 294'], c)
      + both(`<path d="M86 90 L100 122 L92 92 Z" fill="${dark(c, .12)}" stroke="${fc}" stroke-width=".6"/>`)
      + [128, 172, 210, 248].map(y => `<circle cx="104" cy="${y}" r="2.2" fill="${dark(c, .45)}"/>`).join('')
      + `<path d="M81 147 L119 147 L119 154 L81 154 Z" fill="${dark(c, .25)}"/><rect x="96" y="146" width="8" height="9" rx="1" fill="none" stroke="#d4a72c" stroke-width="1.3"/>`
      + `<path d="M85 82 Q100 96 115 82 L117 93 Q100 108 83 93 Z" fill="#c8102e"/><path d="M104 96 L113 96 L115 150 L105 150 Z" fill="#c8102e"/>`
      + `<path d="M104.5 104 L113.5 104 M105 112 L114 112 M105.5 140 L114.5 140" stroke="#fff" stroke-width="2"/><path d="M106 150 L106 156 M109 150 L109 156 M112 150 L112 156 M114 150 L114 156" stroke="#c8102e" stroke-width="1.2"/>`;
    case 'ski': {
      const pc = dark(c, .3);
      const pantL = 'M76 186 L100 186 Q100 228 98 262 L98 360 L80 360 L79 262 Q73 226 76 186 Z';
      return both(`<path d="${pantL}" fill="${pc}" stroke="${dark(pc, .4)}" stroke-width=".8"/><path d="M80 250 Q89 254 98 250" stroke="${dark(pc, .4)}" stroke-width="1" fill="none"/>`)
        + both(`<path d="${SLEEVE}" fill="url(#fabG)" stroke="${fc}" stroke-width=".8"/><path d="M58 130 Q66 134 74 132 M57 160 Q65 164 72 162" stroke="${fc}" stroke-width="1" fill="none"/><path d="M55 186 L70 187 L70 196 L55 196 Z" fill="#26262b"/>`)
        + cloth('M72 92 Q100 86 128 92 L124 114 Q120 140 123 198 Q100 203 77 198 Q80 140 76 114 Z')
        + `<path d="M76 122 L124 122 L123 130 L77 130 Z" fill="#fff" opacity=".85"/><path d="M76 132 L124 132 L123.5 135 L76.5 135 Z" fill="#c8102e" opacity=".85"/>`
        + `<path d="M87 78 L113 78 L114 94 L86 94 Z" fill="${dark(c, .12)}" stroke="${fc}" stroke-width=".8"/><path d="M100 78 L100 200" stroke="#ddd" stroke-width="1.4"/>`
        + folds(['M86 150 Q88 170 84 196', 'M114 150 Q112 170 116 196'], c);
    }
    case 'swiss': return cloth('M86 148 L114 148 Q128 200 136 252 Q100 260 64 252 Q72 200 86 148 Z')
      + `<path d="M64 250 Q100 260 136 250" stroke="#26262b" stroke-width="3" fill="none"/>` + folds(['M92 156 Q84 200 78 252', 'M108 156 Q116 200 122 252'], c)
      + `<path d="M90 150 L110 150 Q116 200 120 246 Q100 251 80 246 Q84 200 90 150 Z" fill="url(#whiteG)" stroke="#ccc" stroke-width=".8"/>`
      + `<path d="M80 246 Q100 251 120 246" stroke="#bbb" stroke-width="2.4" fill="none" stroke-dasharray="1.5 2.5" stroke-linecap="round"/>`
      + `<path d="M76 92 Q100 88 124 92 L121 112 L79 112 Z" fill="url(#whiteG)" stroke="#ccc" stroke-width=".8"/>`
      + both(`<path d="M76 90 Q62 92 63 106 Q66 116 80 112 Z" fill="url(#whiteG)" stroke="#ccc" stroke-width=".8"/><path d="M64 108 Q71 112 79 110" stroke="#c8102e" stroke-width="1.2" fill="none"/>`)
      + `<path d="M80 104 Q100 112 120 104 L119 112 Q116 132 114 150 L86 150 Q84 132 81 112 Z" fill="url(#blackG)"/>`
      + `<path d="M80 104 Q100 112 120 104" stroke="#c8102e" stroke-width="2.2" fill="none"/>`
      + `<path d="M95 114 L105 120 L95 126 L105 132 L95 138 L105 144" stroke="#c8102e" stroke-width="1" fill="none"/>`
      + [114, 120, 126, 132, 138, 144].map((y, i) => `<circle cx="${i % 2 ? 105 : 95}" cy="${y}" r=".9" fill="#d4a72c"/>`).join('')
      + `<g transform="translate(100 108)"><circle r="2.4" fill="#fff"/><circle r="1" fill="#d4a72c"/></g>`;
    case 'ballet': return both(`<path d="${LEG}" fill="rgba(255,214,226,.55)"/>`)
      + cloth('M79 98 Q100 104 121 98 L121 112 Q116 132 114 150 Q121 168 122 184 Q110 190 100 196 Q90 190 78 184 Q79 168 86 150 Q84 132 79 112 Z')
      + both(`<path d="M83 100 L84 90" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`)
      + `<path d="M50 176 Q100 162 150 176 L160 192 Q100 208 40 192 Z" fill="${light(c, .2)}" opacity=".55"/>`
      + `<path d="M56 172 Q100 160 144 172 L152 186 Q100 200 48 186 Z" fill="${light(c, .45)}" opacity=".6"/>`
      + folds(['M60 176 L52 190', 'M72 172 L66 194', 'M86 170 L82 198', 'M100 170 L100 200', 'M114 170 L118 198', 'M128 172 L134 194', 'M140 176 L148 190'], c, .3)
      + `<path d="M80 104 Q100 112 120 104" stroke="${light(c, .5)}" stroke-width="1.5" fill="none" stroke-dasharray="1 2"/>`;
  }
  return '';
}

function extras(skin) {
  const has = x => look.extras.includes(x);
  let s = '';
  if (has('sunglasses')) s += both(`<path d="M85 51 L98 51 Q98.5 60 92 60.5 Q85 60 85 51 Z" fill="rgba(25,20,35,.88)" stroke="#111" stroke-width=".8"/><path d="M87 53 L90 52.5" stroke="rgba(255,255,255,.6)" stroke-width="1"/>`) + `<path d="M98 53 Q100 51.5 102 53" stroke="#111" stroke-width="1.2" fill="none"/>`;
  if (has('goggles')) s += `<path d="M78 54 L82 54 M118 54 L122 54" stroke="#222" stroke-width="3"/><rect x="82" y="47" width="36" height="14" rx="7" fill="url(#goggleG)" stroke="#fff" stroke-width="1.6"/><path d="M86 51 Q92 49 98 51" stroke="rgba(255,255,255,.7)" stroke-width="1.2" fill="none"/>`;
  if (has('earrings')) s += both(`<circle cx="81.5" cy="64" r="1.3" fill="#e6c25a"/><path d="M81.5 65 L81.5 67" stroke="#e6c25a" stroke-width=".7"/><circle cx="81.5" cy="68.5" r="1.9" fill="#dff3ff" stroke="#e6c25a" stroke-width=".6"/>`);
  if (has('necklace')) s += `<path d="M90 84 Q100 96 110 84" stroke="#e6c25a" stroke-width="1.1" fill="none"/><path d="M100 93 L102.5 96 L100 99.5 L97.5 96 Z" fill="#7ec8e3" stroke="#e6c25a" stroke-width=".7"/>`;
  if (has('tiara')) s += `<path d="M86 33 Q100 25 114 33" stroke="#e8e8f0" stroke-width="2" fill="none"/>
    <path d="M91 30 L92.5 22 L95 29 Z M97 28 L100 17 L103 28 Z M105 29 L107.5 22 L109 30 Z" fill="#eef0f6" stroke="#b9bccb" stroke-width=".6"/>
    <circle cx="100" cy="25" r="1.8" fill="#e8508f"/><circle cx="92.6" cy="27" r="1.1" fill="#7ec8e3"/><circle cx="107.4" cy="27" r="1.1" fill="#7ec8e3"/>`;
  if (has('edelweiss')) s += `<g transform="translate(115 37)">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="4" cy="0" rx="3.4" ry="1.7" fill="#fbfbf6" stroke="#c9c9bb" stroke-width=".5" transform="rotate(${a})"/>`).join('')}<circle r="2.2" fill="#e6d36a"/><circle r="1" fill="#c9a93a"/></g>`;
  if (has('sunhat')) s += `<ellipse cx="100" cy="32" rx="40" ry="7.5" fill="#e3c68a" stroke="#b8975a" stroke-width=".8"/><path d="M83 31 Q84 10 100 9 Q116 10 117 31 Z" fill="#e8cc92" stroke="#b8975a" stroke-width=".8"/>
    <path d="M83.5 27 Q100 23 116.5 27 L117 31 Q100 27.5 83 31 Z" fill="#e8508f"/><path d="M68 32 Q100 38 132 32" stroke="#c9a86a" stroke-width=".6" fill="none"/>`;
  if (has('beanie')) s += `<path d="M80 44 Q80 14 100 14 Q120 14 120 44 Z" fill="#c8102e"/>${[86, 92, 98, 104, 110, 116].map(x => `<path d="M${x} 20 L${x} 40" stroke="#9e0b23" stroke-width=".8"/>`).join('')}
    <rect x="78.5" y="38" width="43" height="9" rx="4" fill="#a80d26"/><path d="M84 42.5 L116 42.5" stroke="#fff" stroke-width="1.4" stroke-dasharray="2 2"/><circle cx="100" cy="11" r="6.5" fill="#fafafa" stroke="#ddd"/>`;
  if (has('handbag')) s += `<path d="M53 207 Q62 192 71 207" stroke="#6b3424" stroke-width="2" fill="none"/><path d="M50 205 L74 205 L77 228 L47 228 Z" fill="#8a4430" stroke="#5c2a1c" stroke-width=".8"/>
    <path d="M50 205 L74 205 L72 214 L52 214 Z" fill="#6f3524"/><rect x="60" y="212" width="4" height="4" rx=".6" fill="#e6c25a"/>`;
  if (has('flag')) s += `<path d="M138 205 L152 106" stroke="#8a5a2b" stroke-width="2.2" stroke-linecap="round"/><circle cx="152" cy="105" r="1.8" fill="#d4a72c"/>
    <path d="M152 108 Q166 104 180 110 L180 134 Q166 128 152 132 Z" fill="#e1251b"/><path d="M164 112 h4 v5 h5 v4 h-5 v5 h-4 v-5 h-5 v-4 h5 Z" fill="#fff"/>`;
  return s;
}

function drawDoll() {
  const skin = SKIN[+look.skin] || SKIN[1];
  const hc = HAIR[look.hairColor] || HAIR.black;
  const c = CLOTH[look.cloth] || CLOTH.pink;
  const sc = CLOTH[look.shoeColor] || CLOTH.black;
  let s = hairBack(look.hairStyle);
  s += both(`<path d="${LEG}" fill="url(#skinG)"/><path d="M89 280 Q88 300 89 320" stroke="${dark(skin, .12)}" stroke-width=".8" fill="none"/>`);
  if (look.outfit !== 'gown') s += both(shoe(look.shoes, sc));
  s += `<path d="M93 72 L93 90 Q100 94 107 90 L107 72 Z" fill="url(#skinG)"/><path d="${TORSO}" fill="url(#skinG)"/>`;
  s += `<path d="M91 94 Q95 97 98 95 M109 94 Q105 97 102 95" stroke="${dark(skin, .15)}" stroke-width=".7" fill="none"/>`;
  s += both(`<path d="${ARM}" fill="url(#skinG)"/><ellipse cx="62.5" cy="203" rx="4.6" ry="7.5" fill="url(#skinG)"/><path d="M60 207 L59.5 211 M62 208 L62 212 M64.5 207.5 L65 211" stroke="${dark(skin, .2)}" stroke-width=".5"/>`);
  s += outfit(c);
  s += both(`<ellipse cx="82" cy="58" rx="3" ry="5" fill="${dark(skin, .06)}"/>`);
  s += `<path d="M82 52 Q82 76 100 80 Q118 76 118 52 Q118 32 100 32 Q82 32 82 52 Z" fill="url(#faceG)"/>`;
  s += `<path d="M92 79 Q100 85 108 79" stroke="${dark(skin, .2)}" stroke-width="1.2" fill="none" opacity=".5"/>`;
  s += face(skin);
  s += hairFront(look.hairStyle, hc);
  s += extras(skin);
  return s;
}

function defs() {
  const skin = SKIN[+look.skin] || SKIN[1];
  const hc = HAIR[look.hairColor] || HAIR.black;
  const c = CLOTH[look.cloth] || CLOTH.pink;
  const sc = CLOTH[look.shoeColor] || CLOTH.black;
  const pc = isLight(c) ? 'rgba(60,30,50,.35)' : 'rgba(255,255,255,.55)';
  const pats = {
    stripes: `<rect width="8" height="3" fill="${pc}"/>`,
    dots: `<circle cx="4.5" cy="4.5" r="1.6" fill="${pc}"/>`,
    flowers: [0, 72, 144, 216, 288].map(a => `<circle cx="${7 + Math.cos(a * Math.PI / 180) * 2.2}" cy="${7 + Math.sin(a * Math.PI / 180) * 2.2}" r="1.5" fill="${pc}"/>`).join('') + `<circle cx="7" cy="7" r="1" fill="#f2c230"/>`,
    sparkle: `<path d="M4 1 L4.8 3.2 L7 4 L4.8 4.8 L4 7 L3.2 4.8 L1 4 L3.2 3.2 Z" fill="#fff4b0"/><circle cx="10" cy="10" r=".8" fill="#fff"/>`,
    checks: `<rect width="10" height="4" fill="${pc}" opacity=".7"/><rect width="4" height="10" fill="${pc}" opacity=".7"/>`,
  };
  const size = { stripes: 8, dots: 9, flowers: 14, sparkle: 12, checks: 10 }[look.pattern] || 10;
  return `<defs>${grad('skinG', skin, .14)}${grad('fabG', c, .25)}${grad('shoeG', sc, .3)}${grad('denimG', '#4a6ea8', .3)}${grad('whiteG', '#fbfbfb', .12)}${grad('blackG', '#2a2a2e', .4)}
    <radialGradient id="faceG" cx=".5" cy=".45" r=".6"><stop offset=".6" stop-color="${skin}"/><stop offset="1" stop-color="${dark(skin, .12)}"/></radialGradient>
    <linearGradient id="hairG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${light(hc, .18)}"/><stop offset=".35" stop-color="${hc}"/><stop offset="1" stop-color="${dark(hc, .3)}"/></linearGradient>
    <radialGradient id="blushG"><stop offset="0" stop-color="${BLUSH[look.blush] || '#f7a8a8'}" stop-opacity=".7"/><stop offset="1" stop-color="${BLUSH[look.blush] || '#f7a8a8'}" stop-opacity="0"/></radialGradient>
    <linearGradient id="goggleG" x1="0" x2="1"><stop offset="0" stop-color="#ff7a2f"/><stop offset=".5" stop-color="#ffd24a"/><stop offset="1" stop-color="#9b5de5"/></linearGradient>
    <linearGradient id="spot" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fffbe0" stop-opacity=".5"/><stop offset="1" stop-color="#fffbe0" stop-opacity=".05"/></linearGradient>
    <pattern id="pat" width="${size}" height="${size}" patternUnits="userSpaceOnUse">${pats[look.pattern] || ''}</pattern></defs>`;
}

