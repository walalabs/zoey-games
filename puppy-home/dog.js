// Puppy drawing for Puppy Home. Uses mix/light/dark from ../dress-up/doll.js.
// A dog: { fur, ear, earShape: floppy|pointy|long, fluff: 0|1|2, mark: none|spots|patch|saddle, beard }
// Ears and patches share the ear colour.

const PUPS = [
  { id: 'goldie', label: 'Golden', fur: '#e2a84b', ear: '#b97a2a', earShape: 'floppy', fluff: 0, mark: 'none' },
  { id: 'spots', label: 'Spotty', fur: '#f4f1ec', ear: '#2e2a2a', earShape: 'floppy', fluff: 0, mark: 'spots' },
  { id: 'choco', label: 'Choco', fur: '#7a4a2a', ear: '#4f2e18', earShape: 'floppy', fluff: 0, mark: 'none' },
  { id: 'snowy', label: 'Fluffy', fur: '#f4f1ec', ear: '#f4f1ec', earShape: 'pointy', fluff: 2, mark: 'none' },
  { id: 'patch', label: 'Patch', fur: '#efdcc0', ear: '#8a5a32', earShape: 'pointy', fluff: 0, mark: 'patch' },
  { id: 'midnight', label: 'Midnight', fur: '#2e2a2a', ear: '#1c1818', earShape: 'floppy', fluff: 1, mark: 'none' },
  { id: 'shaggy', label: 'Shaggy', fur: '#f1ebe2', ear: '#8a6a4e', earShape: 'long', fluff: 2, mark: 'saddle', beard: true },
];
const FURS = { white: '#f4f1ec', cream: '#efdcc0', apricot: '#f0b27a', golden: '#e2a84b', red: '#c8743a', brown: '#8a6a4e',
  chocolate: '#5a3520', grey: '#9a9a9e', silver: '#cfd3d8', black: '#2e2a2a' };

// a steady random, so the fur looks the same every time it is drawn
function rng(seed) { let s = seed * 9301 + 49297; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const f1 = n => n.toFixed(1);

// an ellipse with a furry, tufted edge
function furPath(cx, cy, rx, ry, fluff, seed) {
  const R = rng(seed), n = 24 + fluff * 10, amp = 0.03 + fluff * 0.05;
  const pt = (a, k) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  let [x0, y0] = pt(0, 1 - amp * .3), d = `M${f1(x0)} ${f1(y0)}`;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
    const [cx1, cy1] = pt((a + b) / 2, 1 + amp * (0.7 + R() * 0.9));
    const [x, y] = pt(b, 1 - amp * .3);
    d += ` Q${f1(cx1)} ${f1(cy1)} ${f1(x)} ${f1(y)}`;
  }
  return d + 'Z';
}
// little fur lines inside an ellipse, pointing outwards and down
function furLines(cx, cy, rx, ry, count, color, seed, op = .3, inner = 0) {
  const R = rng(seed);
  let s = '';
  for (let i = 0; i < count; i++) {
    const a = R() * Math.PI * 2, r = inner + R() * (0.88 - inner);
    const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r;
    const len = 4 + R() * 4, dx = Math.cos(a) * len * .6, dy = Math.sin(a) * len * .4 + len * .6;
    s += `M${f1(x)} ${f1(y)} q${f1(dx * .3)} ${f1(dy * .5)} ${f1(dx)} ${f1(dy)} `;
  }
  return `<path d="${s}" stroke="${color}" stroke-width="1.1" fill="none" opacity="${op}" stroke-linecap="round"/>`;
}
function grads(id, p) {
  const f = p.fur, ec = p.ear;
  return `<defs><radialGradient id="${id}f" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="${light(f, .22)}"/><stop offset=".6" stop-color="${f}"/><stop offset="1" stop-color="${dark(f, .22)}"/></radialGradient>
    <radialGradient id="${id}e" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="${light(ec, .15)}"/><stop offset=".6" stop-color="${ec}"/><stop offset="1" stop-color="${dark(ec, .25)}"/></radialGradient>
    <linearGradient id="${id}l" x1="0" x2="1"><stop offset="0" stop-color="${dark(f, .15)}"/><stop offset=".45" stop-color="${light(f, .12)}"/><stop offset="1" stop-color="${dark(f, .18)}"/></linearGradient></defs>`;
}
function ears(p, E, side) {
  // side: 1 = right ear, drawn by mirroring the left one
  const ec = p.ear, edge = `stroke="${dark(ec, .35)}" stroke-width="1" stroke-opacity=".5"`;
  const m = side > 0 ? ' transform="scale(-1 1)"' : '';
  if (p.earShape === 'pointy') return `<g${m}><path d="M-36 -28 Q-34 -58 -26 -70 Q-14 -56 -6 -40 Z" fill="${E}" ${edge}/><path d="M-29 -36 Q-28 -52 -25 -60 Q-17 -50 -13 -41 Z" fill="#f2b1b8"/>`
    + (p.fluff ? `<path d="M-27 -40 l2 -6 M-23 -42 l1 -7 M-19 -42 l0 -6" stroke="#fff" stroke-width="1.2" opacity=".7"/>` : '') + `</g>`;
  if (p.earShape === 'long') {
    let s = `<g${m}><path d="M-26 -46 Q-50 -44 -54 -16 Q-58 14 -52 36 Q-50 44 -44 40 Q-40 48 -34 40 Q-30 44 -28 34 Q-30 6 -24 -30 Z" fill="${E}" ${edge}/>`;
    s += `<path d="M-44 -30 Q-52 0 -46 34 M-36 -34 Q-42 0 -38 36 M-30 -34 Q-34 0 -31 30" stroke="${dark(ec, .3)}" stroke-width="1.2" fill="none" opacity=".5"/>`;
    s += `<path d="M-40 -36 Q-46 -6 -42 20" stroke="${light(ec, .3)}" stroke-width="1.4" fill="none" opacity=".6"/>`;
    return s + `</g>`;
  }
  // floppy
  let s = `<g${m}><path d="M-28 -44 Q-52 -42 -52 -10 Q-52 8 -42 10 Q-34 10 -32 -4 Q-30 -24 -20 -40 Z" fill="${E}" ${edge}/>`;
  s += `<path d="M-44 -30 Q-48 -12 -44 4 M-36 -34 Q-40 -16 -38 0" stroke="${dark(ec, .3)}" stroke-width="1" fill="none" opacity=".45"/>`;
  if (p.fluff) s += `<path d="M-50 -6 l-3 4 M-46 6 l-2 5 M-40 9 l0 5" stroke="${ec}" stroke-width="2" stroke-linecap="round"/>`;
  return s + `</g>`;
}
function paw(cx, cy, c) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="6.5" fill="${c}" stroke="${dark(c, .3)}" stroke-width="1" stroke-opacity=".5"/>`
    + `<path d="M${cx - 4} ${cy - 2} L${cx - 4.5} ${cy + 5} M${cx + 4} ${cy - 2} L${cx + 4.5} ${cy + 5} M${cx} ${cy - 3} L${cx} ${cy + 6}" stroke="${dark(c, .35)}" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>`;
}

let gid = 0;
function dogSitting(p, o = {}, x = 150, y = 120, sc = 1) {
  const id = 'dg' + (gid++), fl = p.fluff || 0, f = p.fur, ec = p.ear;
  const F = `url(#${id}f)`, E = `url(#${id}e)`, L = `url(#${id}l)`;
  const lt = light(f, .45), dk = dark(f, .35), rim = `stroke="${dark(f, .35)}" stroke-width="1" stroke-opacity=".45"`;
  let s = `<g transform="translate(${x} ${y}) scale(${sc})">` + grads(id, p);
  s += `<ellipse cx="0" cy="98" rx="56" ry="8" fill="rgba(0,0,0,.15)"/>`;
  // tail
  const tc = p.mark === 'saddle' ? ec : dark(f, .08);
  s += `<g class="tail"><path d="M34 62 Q66 52 62 14" stroke="${tc}" stroke-width="${11 + fl * 4}" fill="none" stroke-linecap="round"/>`
    + (fl ? `<path d="M56 46 l8 -2 M60 34 l8 -3 M62 22 l7 -4 M50 56 l7 1" stroke="${tc}" stroke-width="${3 + fl}" stroke-linecap="round"/>` : '') + `</g>`;
  // back legs
  s += [-1, 1].map(k => `<path d="${furPath(k * 34, 82, 17, 15, fl, 11 + k)}" fill="${F}" ${rim}/>${paw(k * 44, 96, lt)}`).join('');
  // body
  s += `<path d="${furPath(0, 56, 44, 42, fl, 1)}" fill="${F}" ${rim}/>`;
  if (p.mark === 'saddle') s += `<path d="${furPath(0, 34, 36, 20, fl, 2)}" fill="${E}"/>`;
  if (p.mark === 'spots') s += [[-24, 40, 7], [18, 28, 6], [28, 62, 6], [-30, 64, 5]].map(([a, b, r], i) => `<path d="${furPath(a, b, r, r * .85, fl, 20 + i)}" fill="${E}"/>`).join('');
  s += `<path d="${furPath(0, 62, 24, 27, fl, 3)}" fill="${lt}" opacity=".9"/>`;
  s += furLines(0, 56, 40, 38, 24 + fl * 14, dk, 4, .28);
  if (o.clothes === 'sweater') s += `<path d="M-42 44 Q0 26 42 44 L40 80 Q0 92 -40 80 Z" fill="#ef4444" ${rim}/>${[50, 60, 70].map(yy => `<path d="M-38 ${yy} Q0 ${yy - 10} 38 ${yy}" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`).join('')}`;
  if (o.clothes === 'raincoat') s += `<path d="M-42 42 Q0 24 42 42 L42 84 Q0 96 -42 84 Z" fill="#facc15" ${rim}/><path d="M0 34 L0 92" stroke="#ca8a04" stroke-width="2"/>${[50, 64, 78].map(yy => `<circle cx="5" cy="${yy}" r="2.5" fill="#ca8a04"/>`).join('')}`;
  // front legs and paws
  s += [-18, 18].map((cx, i) => `<path d="${furPath(cx, 78, 9, 19, fl, 30 + i)}" fill="${L}" ${rim}/>${furLines(cx, 78, 7, 16, 5 + fl * 3, dk, 40 + i, .3)}${paw(cx, 96, lt)}`).join('');
  if (o.clothes === 'tutu') s += `<path d="M-50 74 Q0 60 50 74 L58 90 Q0 104 -58 90 Z" fill="#f9a8d4" opacity=".85"/><path d="M-44 76 Q0 64 44 76 L50 86 Q0 98 -50 86 Z" fill="#fbcfe8" opacity=".9"/>`;
  // pointy ears sit behind the head
  if (p.earShape === 'pointy') s += ears(p, E, -1) + ears(p, E, 1);
  // head
  s += `<path d="${furPath(0, -16, 38, 36, fl, 5)}" fill="${F}" ${rim}/>`;
  if (p.mark === 'patch') s += `<path d="${furPath(-14, -22, 13, 11, fl, 6)}" fill="${E}"/>`;
  if (p.mark === 'saddle') s += `<path d="${furPath(-17, -28, 15, 15, fl, 7)}" fill="${E}"/><path d="${furPath(17, -28, 15, 15, fl, 8)}" fill="${E}"/>`;
  if (p.mark === 'spots') s += `<path d="${furPath(18, -36, 5, 4, fl, 9)}" fill="${E}"/><path d="${furPath(-24, -6, 4, 3.5, fl, 10)}" fill="${E}"/>`;
  s += furLines(0, -18, 34, 32, 12 + fl * 8, dk, 12, .22, .55);
  if (p.earShape !== 'pointy') s += ears(p, E, -1) + ears(p, E, 1);
  // muzzle and face
  s += `<path d="${furPath(0, 1, 20, 15, fl, 13)}" fill="${lt}"/>`;
  if (p.beard) s += `<path d="M-17 2 Q-20 18 -12 26 L-8 20 L-5 29 L-1 21 L2 30 L5 21 L9 28 L12 20 Q20 18 17 2 Q0 10 -17 2 Z" fill="${lt}"/><path d="M-9 14 l-1 8 M-3 16 l0 9 M3 16 l0 9 M9 14 l1 8" stroke="${dark(lt, .2)}" stroke-width="1" opacity=".6"/>`;
  if (o.sleepy) s += `<path d="M-20 -22 Q-14 -17 -8 -22 M8 -22 Q14 -17 20 -22" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  else s += [-14, 14].map(cx => `<circle cx="${cx}" cy="-22" r="7" fill="#3b2314"/><circle cx="${cx}" cy="-22" r="4.2" fill="#0d0806"/><circle cx="${cx + 2.4}" cy="-24.6" r="2.2" fill="#fff"/><circle cx="${cx - 2.2}" cy="-19.6" r=".9" fill="#fff" opacity=".8"/>`
    + `<path d="M${cx - 6} -32 Q${cx} -35 ${cx + 6} -32" stroke="${dark(f, .4)}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".55"/>`).join('');
  s += `<path d="M-7.5 -11 Q0 -15 7.5 -11 Q7.5 -4 0 -2 Q-7.5 -4 -7.5 -11 Z" fill="#1a1a1a"/><ellipse cx="-2.5" cy="-11" rx="2.4" ry="1.3" fill="#fff" opacity=".55"/>`;
  s += `<path d="M0 -2 L0 4 M-9 4 Q-4 9 0 4 Q4 9 9 4" stroke="#1a1a1a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  if (!o.sleepy && !p.beard) s += `<path d="M-4 7 Q0 18 4 7 Z" fill="#f472b6"/>`;
  s += `<circle cx="-11" cy="-1" r="1" fill="#333" opacity=".5"/><circle cx="-14" cy="2" r="1" fill="#333" opacity=".5"/><circle cx="11" cy="-1" r="1" fill="#333" opacity=".5"/><circle cx="14" cy="2" r="1" fill="#333" opacity=".5"/>`;
  // neck things
  if (o.neck === 'red' || o.neck === 'pink') s += `<path d="M-30 18 Q0 30 30 18 L30 25 Q0 37 -30 25 Z" fill="${o.neck === 'red' ? '#dc2626' : '#ec4899'}"/><circle cx="0" cy="36" r="5" fill="#f2c230" stroke="#b8860b"/>`;
  if (o.neck === 'bandana') s += `<path d="M-30 18 Q0 28 30 18 L0 50 Z" fill="#3b82f6"/>${[[-12, 26], [6, 30], [0, 40], [14, 24]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.8" fill="#fff"/>`).join('')}`;
  if (o.neck === 'bowtie') s += `<path d="M0 26 L-14 18 L-14 34 Z M0 26 L14 18 L14 34 Z" fill="#111"/><circle cx="0" cy="26" r="3.5" fill="#333"/>`;
  if (o.eyes === 'glasses' && !o.sleepy) s += `<rect x="-25" y="-30" width="20" height="14" rx="6" fill="rgba(20,20,30,.9)"/><rect x="5" y="-30" width="20" height="14" rx="6" fill="rgba(20,20,30,.9)"/><path d="M-5 -25 L5 -25" stroke="#111" stroke-width="2.5"/>`;
  // hats
  if (o.hat === 'party') s += `<path d="M-14 -50 L0 -94 L14 -50 Z" fill="#8b5cf6"/><path d="M-10 -62 L10 -62 M-6 -74 L6 -74" stroke="#fde047" stroke-width="3"/><circle cx="0" cy="-95" r="6" fill="#fde047"/>`;
  if (o.hat === 'crown') s += `<path d="M-20 -48 L-22 -68 L-10 -58 L0 -74 L10 -58 L22 -68 L20 -48 Z" fill="#f2c230" stroke="#a87a00" stroke-width="1.5"/><circle cx="0" cy="-58" r="3" fill="#ec4899"/>`;
  if (o.hat === 'beanie') s += `<path d="M-34 -36 Q-34 -72 0 -72 Q34 -72 34 -36 Z" fill="#0ea5e9"/><rect x="-36" y="-42" width="72" height="9" rx="4" fill="#0369a1"/><circle cx="0" cy="-76" r="7" fill="#fff"/>`;
  if (o.hat === 'bow') s += `<path d="M22 -48 L8 -58 L10 -38 Z M22 -48 L36 -58 L34 -38 Z" fill="#ec4899" stroke="#be185d"/><circle cx="22" cy="-48" r="4" fill="#be185d"/>`;
  return s + `</g>`;
}

function dogSleeping(p, x, y) {
  const id = 'dg' + (gid++), fl = p.fluff || 0, f = p.fur, ec = p.ear;
  const F = `url(#${id}f)`, E = `url(#${id}e)`, rim = `stroke="${dark(f, .35)}" stroke-width="1" stroke-opacity=".45"`, lt = light(f, .45);
  let s = `<g transform="translate(${x} ${y})">` + grads(id, p);
  s += `<path d="M44 10 Q74 18 60 -6" stroke="${p.mark === 'saddle' ? ec : dark(f, .08)}" stroke-width="${10 + fl * 3}" fill="none" stroke-linecap="round"/>`;
  s += `<path d="${furPath(10, 4, 56, 26, fl, 50)}" fill="${F}" ${rim}/>`;
  if (p.mark === 'saddle') s += `<path d="${furPath(18, -8, 36, 13, fl, 51)}" fill="${E}"/>`;
  if (p.mark === 'spots') s += [[0, -6], [30, 4], [16, 14], [44, -4]].map(([a, b], i) => `<path d="${furPath(a, b, 5, 4, fl, 52 + i)}" fill="${E}"/>`).join('');
  s += furLines(10, 4, 50, 22, 18 + fl * 8, dark(f, .35), 56, .25);
  s += `<ellipse cx="-34" cy="18" rx="18" ry="8" fill="${lt}" ${rim}/>` + `<path d="M-44 16 l0 6 M-38 15 l0 7 M-32 15 l0 7" stroke="${dark(lt, .35)}" stroke-width="1.1" opacity=".7"/>`;
  if (p.earShape === 'pointy') s += `<path d="M-64 -20 L-60 -48 L-44 -28 Z M-30 -22 L-28 -50 L-14 -30 Z" fill="${E}" ${rim}/>`;
  s += `<path d="${furPath(-42, -6, 28, 26, fl, 57)}" fill="${F}" ${rim}/>`;
  if (p.mark === 'patch' || p.mark === 'saddle') s += `<path d="${furPath(-50, -12, 11, 9, fl, 58)}" fill="${E}"/>`;
  if (p.earShape === 'floppy') s += `<path d="M-60 -26 Q-78 -20 -72 6 Q-64 12 -58 2 Z" fill="${E}" ${rim}/>`;
  if (p.earShape === 'long') s += `<path d="M-58 -28 Q-80 -20 -78 12 Q-76 24 -66 20 Q-60 22 -58 12 Q-60 -8 -50 -24 Z" fill="${E}" ${rim}/>`;
  s += `<ellipse cx="-50" cy="6" rx="15" ry="11" fill="${lt}"/><ellipse cx="-60" cy="2" rx="5" ry="4" fill="#1a1a1a"/>`;
  s += `<path d="M-54 -12 Q-49 -8 -44 -12 M-36 -12 Q-31 -8 -26 -12" stroke="#222" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  return s + `</g>`;
}
