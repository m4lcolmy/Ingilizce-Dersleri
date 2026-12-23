// Günlük rutinler, saat, hafta ve sıklık çizimleri (Ders 8, 11, 13).
// Kadın görseli yok: sahnelerde yalnızca erkek figür, eşya ve isim etiketi vardır.
import { C, svg, manG, figureG } from '../art.mjs';

const I = C.ink, SKIN = '#f2c6a0', WOOD = '#c98a4b', OK = '#0a7a50', WATER = '#3f9bff', BREAD = '#e39a3b';
const ME = { skin: 'a', hair: 'quiff', hairColor: '#5a3320', shirt: C.blue };
const R = (x, y, w, h, rx, fill, sw = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${sw ? ` stroke="${I}" stroke-width="${sw}"` : ''}/>`;
const P = (d, fill = 'none', sw = 4, col = I) => `<path d="${d}" fill="${fill}"${sw ? ` stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"` : ''}/>`;
const O = (x, y, r, fill, sw = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${sw ? ` stroke="${I}" stroke-width="${sw}"` : ''}/>`;
const at = (x, y, k, g) => `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
/** Hazır bir SVG metnini başka çizimin içine koymak için dış etiketi atar. */
export const inner = (s) => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');

const floor = P('M6 197H194', 'none', 4, C.line);
const sun = (x, y, r = 15) => O(x, y, r, C.sun, 3.5) + [0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<path d="M0-${r + 6}v-7" transform="translate(${x} ${y}) rotate(${d})" stroke="#f07800" stroke-width="4.5" stroke-linecap="round"/>`).join('');
const moon = (x, y, k = 1) => at(x, y, k, P('M8-22a23 23 0 1 0 14 32A19 19 0 0 1 8-22Z', C.sun, 3.5));
const star = (x, y, k = 1) => at(x, y, k, P('M0-9 3-3 9 0 3 3 0 9-3 3-9 0-3-3Z', C.sun, 2));
const night = (x, y) => moon(x, y) + star(x + 22, y - 14) + star(x - 32, y + 8, .8);
const zz = (x, y) => P(`M${x} ${y}h13l-13 15h13M${x + 20} ${y - 26}h17l-17 19h17`, 'none', 4.5, C.blue);
const steam = (x, y) => P(`M${x} ${y}q-6-7 0-13t0-13M${x + 14} ${y}q-6-7 0-13t0-13`, 'none', 3.5, C.line);

/* ---- eşyalar ---- */
const table = (x, w, y = 122) => R(x + 6, y + 8, 8, 197 - y - 8, 2, WOOD, 3) + R(x + w - 14, y + 8, 8, 197 - y - 8, 2, WOOD, 3) + R(x, y, w, 10, 4, WOOD, 3.5);
const chair = (x = 62) => R(x, 92, 9, 104, 3, WOOD, 3) + R(x, 144, 48, 9, 3, WOOD, 3) + R(x + 38, 152, 8, 44, 2, WOOD, 3);
const teaG = (x, y, k = 1) => at(x, y, k, P('M-12-34h24c-2 12-7 12-3 24 2 6-4 10-9 10s-11-4-9-10c4-12-1-12-3-24Z', '#fff', 3) + P('M-9-25h18c-2 6-5 8-2 16 1 5-3 7-7 7s-8-2-7-7c3-8 0-10-2-16Z', '#c4431c', 0));
const plate = (x, y, food = '') => `<ellipse cx="${x}" cy="${y}" rx="24" ry="6" fill="#fff" stroke="${I}" stroke-width="3"/>${food}`;
const briefcase = ([x, y]) => P(`M${x - 7} ${y + 8}v-6h14v6`, 'none', 4) + R(x - 18, y + 7, 36, 25, 4, WOOD, 3.5) + P(`M${x - 18} ${y + 18}h36`, 'none', 3);
const openBook = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${P('M0 4C-8-2-18-3-26 0v-26c8-3 18-2 26 4 8-6 18-7 26-4V0C18-3 8-2 0 4Z', '#fff', 3.5)}${P('M0 4v-26', 'none', 3)}${P('M-20-17h12M-20-10h12M8-17h12M8-10h12', 'none', 2.5, C.blue)}</g>`;
const bed = (x, w) => R(x, 100, 9, 94, 3, WOOD, 3.5) + R(x + w - 9, 132, 9, 62, 3, WOOD, 3.5) + R(x + 6, 160, w - 12, 20, 4, '#fff', 3.5);
const office = R(134, 44, 62, 152, 3, C.wash) + [0, 1, 2, 3].map((r) => [0, 1].map((k) => R(144 + k * 25, 56 + r * 26, 16, 16, 2, C.blue, 2.5)).join('')).join('') + R(154, 164, 22, 32, 2, C.sun, 3);
const house = R(128, 106, 64, 90, 2, '#fff') + P('M118 110l42-44 42 44Z', C.pink) + R(150, 150, 24, 46, 2, WOOD, 3.5) + R(139, 118, 18, 18, 2, C.sun, 3) + R(164, 118, 18, 18, 2, C.sun, 3);
const tv = (x, y, k = 1) => at(x, y, k, R(-34, -44, 68, 50, 5, I, 0) + R(-28, -38, 56, 37, 2, '#7fc4ff', 0) + O(0, -19, 9, '#fff', 3) + P('M-28-6q28-8 56 0v5h-56Z', OK, 0) + P('M0 6v10M-16 17h32', 'none', 5));
const pan = (x, y) => P(`M${x} ${y}h36v8a10 10 0 0 1-10 10h-16a10 10 0 0 1-10-10Z`, I, 0) + P(`M${x + 2} ${y + 4}h-20`, 'none', 6);
const wheel = (x, y, r) => O(x, y, r, I, 0) + O(x, y, r * .4, '#fff', 0);
const busG = (() => R(6, 48, 188, 104, 14, C.sun, 5) + R(6, 110, 188, 12, 0, '#fff', 3) + [0, 1, 2].map((i) => R(18 + i * 40, 62, 32, 36, 5, '#dff0ff', 4)).join('') + R(142, 62, 42, 88, 5, '#dff0ff', 4) + P('M163 62v88', 'none', 3.5) + wheel(48, 154, 21) + wheel(118, 154, 21))();
const computerG = R(28, 30, 144, 104, 8, I, 0) + R(38, 40, 124, 82, 3, C.wash, 0) + R(50, 52, 66, 10, 5, C.blue, 0) + R(50, 70, 92, 8, 4, C.line, 0) + R(50, 86, 78, 8, 4, C.line, 0) + P('M100 134v20M66 158h68', 'none', 9);

/* ---- saat ---- */
const dial = (h) => {
  const ang = (h % 12) * 30, num = [[12, 100, 47], [3, 160, 109], [6, 100, 171], [9, 41, 109]];
  return O(100, 100, 86, '#fff', 8) + Array.from({ length: 12 }, (_, i) => (i % 3 ? `<path d="M100 26v9" transform="rotate(${i * 30} 100 100)" stroke="${I}" stroke-width="4.500" stroke-linecap="round"/>` : '')).join('')
    + num.map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="25" fill="${I}">${t}</text>`).join('')
    + `<path d="M100 100V52" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/><path d="M100 100V64" transform="rotate(${ang} 100 100)" stroke="${C.pink}" stroke-width="11" stroke-linecap="round"/>` + O(100, 100, 7, I, 0);
};
/** Tam saat kadranı. sky: 'sun' | 'rise' | 'moon' yanına gündüz ya da gece işareti koyar. */
export const clock = (h, { sky = '', label } = {}) => {
  if (!sky) return svg('0 0 200 200', dial(h), label);
  const s = { sun: sun(232, 58, 20), noon: sun(232, 34, 20), rise: `<path d="M206 78a26 26 0 0 1 52 0Z" fill="${C.sun}" stroke="${I}" stroke-width="3.500"/>` + P('M198 80h68', 'none', 5) + P('M232 40V28M205 50l-8-9M259 50l8-9', 'none', 4.5, '#f07800'), moon: at(226, 62, 1.3, moon(0, 0) + star(24, -16)) }[sky];
  return svg('0 0 280 200', dial(h) + s, label);
};

/* ---- eylemler ---- */
const meal = (sky, food) => R(112, 14, 66, 56, 4, sky === 'moon' ? '#2b2a63' : '#dff0ff') + (sky === 'moon' ? at(145, 42, .85, night(0, 0)) : sky === 'rise' ? P('M127 68a18 18 0 0 1 36 0Z', C.sun, 3.5) + P('M145 42v-8M126 50l-6-6M164 50l6-6', 'none', 4, '#f07800') : at(145, 41, .8, sun(0, 0, 15)))
  + `<g transform="translate(-8 40)">${table(10, 196, 88)}</g>` + food;
const ACT = {
  'get up': () => floor + bed(8, 122) + `<g>${R(16, 146, 34, 16, 7, C.wash, 3.5)}</g>` + figureG(ME, { hip: [84, 146], armL: [128, 172], armR: [-128, -172], legL: [84, 0], legR: [76, -4] }) + R(140, 14, 54, 54, 4, '#dff0ff') + at(167, 41, .8, sun(0, 0, 14)),
  wash: () => floor + figureG(ME, { lean: 10, armL: [52, 78], armR: [42, 70], legL: [6, 4], legR: [-6, -4] }, { props: () => P('M124 122h70l-8 22a10 10 0 0 1-9 6h-36a10 10 0 0 1-9-6Z', '#fff') + R(150, 150, 18, 46, 3, '#fff') + P('M184 122V88q0-9-9-9h-9q-7 0-7 8', 'none', 9) + P('M159 97v20', 'none', 7, WATER) + P('M140 108l-3 7M174 104l4 7M146 94l-5 5', 'none', 5, WATER) }),
  'have breakfast': () => meal('rise', plate(100, 124, P('M86 122c0-20 8-28 14-28s14 8 14 28Z', '#fff', 3) + O(100, 111, 6, C.sun, 0)) + teaG(154, 128, 1.15) + P('M28 122c-6-18 0-24 16-24s22 6 16 24Z', BREAD, 3.5) + P('M37 108l5 5M48 106l5 5', 'none', 3)),
  lunch: () => meal('noon', P('M66 104h68c0 16-14 24-34 24s-34-8-34-24Z', '#fff', 3.5) + `<ellipse cx="100" cy="104" rx="34" ry="7" fill="#f07800" stroke="${I}" stroke-width="3.500"/>` + steam(93, 90) + P('M26 124c-4-14 0-20 13-20s18 6 14 20Z', BREAD, 3.5) + P('M156 124v-26q0-8 6-8t6 8-6 8', 'none', 4.5)),
  dinner: () => meal('moon', `<ellipse cx="98" cy="122" rx="48" ry="8" fill="#fff" stroke="${I}" stroke-width="3.500"/>` + P('M66 118c0-20 16-28 32-26 14 2 22 12 22 26Z', BREAD, 3.5) + P('M116 104l20-12', 'none', 9, '#fff') + P('M116 104l17-10', 'none', 4) + O(137, 90, 5, '#fff', 3) + P('M168 124V94M162 94v10q0 6 6 6t6-6V94', 'none', 3.5) + P('M30 124V92q9 8 6 20h-6', '#fff', 3.5)),
  eat: () => floor + chair() + figureG({ ...ME, mood: 'happy' }, { hip: [88, 138], armL: [40, 118], armR: [38, 80], legL: [86, 2], legR: [80, -4] }, { props: (p) => table(122, 74, 128) + plate(158, 124, P('M142 121q16-20 32 0Z', '#d0562b', 3)) + P(`M${p.handL[0] - 4} ${p.handL[1] + 4}l8-30`, 'none', 4) + P(`M${p.handL[0]} ${p.handL[1] - 26}l-2-10M${p.handL[0] + 5} ${p.handL[1] - 25}l1-10M${p.handL[0] - 1} ${p.handL[1] - 24}h8`, 'none', 3.5) }),
  'go to work': () => floor + office + at(-34, 0, 1, figureG(ME, 'walk', { back: (p) => briefcase(p.handR), props: () => '' })) + sun(108, 28, 12),
  'come home': () => floor + house + at(-34, 0, 1, figureG({ ...ME, mood: 'happy' }, 'walk', { back: (p) => briefcase(p.handR) })) + moon(116, 34, .8),
  study: () => floor + chair() + figureG(ME, { hip: [88, 138], lean: 6, armL: [48, 84], armR: [44, 78], legL: [86, 2], legR: [80, -4] }, { props: (p) => table(112, 86, 128) + openBook(148, 126) + P(`M${p.handL[0] + 1} ${p.handL[1] + 2}l12-22`, 'none', 6, C.sun) + P('M182 126V86l-14-12', 'none', 5) + P('M154 74l18-12 10 16-22 10Z', C.pink, 3.5) }) + [0, 1, 2].map((i) => R(10 + i * 3, 178 - i * 14, 42, 14, 3, [C.blue, C.sun, C.pink][i], 3)).join(''),
  cook: () => floor + figureG(ME, { armL: [44, 92], armR: [30, 82], legL: [6, 4], legR: [-6, -4] }, { props: () => R(128, 126, 68, 70, 4, '#fff') + R(138, 146, 48, 36, 4, C.wash, 3) + P('M140 136h2M156 136h2M172 136h2', 'none', 6) + pan(150, 107) + P('M154 105q14-12 28 0Z', '#f07800', 3) + steam(160, 90) }),
  read: () => floor + R(38, 74, 30, 118, 12, C.pink) + R(44, 146, 84, 40, 10, C.pink) + figureG({ ...ME, mood: 'happy' }, { hip: [92, 142], armL: [34, 100], armR: [24, 92], legL: [86, 2], legR: [80, -4] }, { props: (p) => openBook(p.handL[0] + 14, p.handL[1] + 8, -8) }),
  'watch TV': () => floor + R(10, 90, 26, 102, 11, C.sun) + R(16, 148, 82, 40, 10, C.sun) + at(-26, 6, 1, figureG({ ...ME, mood: 'happy' }, { hip: [88, 138], armL: [24, 70], armR: [-16, 40], legL: [86, 2], legR: [80, -4] })) + tv(158, 116, 1.05) + table(122, 72, 136),
  'go to bed': () => floor + `<g transform="translate(200 0) scale(-1 1)">${bed(4, 108)}${R(12, 144, 32, 17, 7, C.wash, 3.5)}${P('M42 160q30-14 62 0v20H42Z', C.blue, 3.5)}</g>` + at(-48, 0, 1, figureG({ ...ME, mood: 'tired', shirt: '#7fb0ff' }, { armL: [40, 60], armR: [-18, -8], legL: [20, 6], legR: [-14, -26] }, { pants: '#7fb0ff' })) + night(140, 48),
  sleep: () => floor + bed(4, 192) + R(12, 142, 44, 20, 8, C.wash, 3.5) + figureG({ ...ME, mood: 'neutral', shirt: '#7fb0ff' }, 'lie', { pants: '#7fb0ff' }).replace(/<circle cx="(84|116)" cy="92" r="4.6"[^>]*>/g, (m, x) => `<path d="M${x - 7} 92q7 6 14 0" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`) + P('M80 162v-20q0-14 14-14h78q14 0 14 14v20Z', C.blue) + zz(66, 92) + night(154, 52),
  /* Ders 11 */
  'brush my teeth': () => manG({ ...ME, mood: 'happy' }) + `<g transform="rotate(-10 100 118)">${R(96, 112, 88, 10, 5, C.pink, 3)}${P('M100 111v-9M106 111v-9M112 111v-9M118 111v-9', 'none', 4, '#fff')}${R(97, 100, 24, 11, 3, '#fff', 3)}</g>` + O(90, 122, 6, '#fff', 2.5) + O(104, 127, 5, '#fff', 2.5) + O(80, 114, 4, '#fff', 2.5) + `<circle cx="172" cy="108" r="15" fill="${SKIN}"/><path d="M178 116l-8 60" stroke="${C.blue}" stroke-width="30" stroke-linecap="round"/>`,
  'take a shower': () => R(20, 180, 160, 16, 6, '#fff') + figureG({ ...ME, shirt: SKIN, mood: 'happy' }, { armL: [140, 200], armR: [-140, -200], legL: [6, 4], legR: [-6, -4] }, { pants: SKIN }) + P('M30 180V22q0-12 12-12h48q10 0 10 10', 'none', 7) + P('M80 28q2-12 20-12t20 12Z', C.line) + P('M84 38v12M100 36v10M116 38v12M74 54v14M126 54v14M64 80v14M136 80v14', 'none', 5, WATER) + P('M34 104h132v76q-11 8-22 0t-22 0-22 0-22 0-22 0-22 0Z', C.wash) + P('M56 112v60M78 112v60M100 112v60M122 112v60M144 112v60', 'none', 3, C.line),
  walk: () => P('M4 197h192', 'none', 5, C.line) + figureG({ ...ME, mood: 'happy' }, 'walk') + P('M20 100h26M12 122h28M22 144h20', 'none', 5, C.line),
  'take the bus': () => floor + at(44, 34, .78, busG) + P('M12 197V96', 'none', 6) + R(-1, 70, 27, 27, 5, C.blue, 3.5) + `<path d="M6 78h13v11H6Z" fill="#fff"/>` + at(2, 86, .56, figureG(ME, { armL: [96, 130], armR: [-14, -8], legL: [6, 4], legR: [-6, -4] })),
  exercise: () => floor + figureG(ME, { armL: [120, 176], armR: [-120, -176], legL: [22, 6], legR: [-22, -6] }, { props: (p) => P(`M${p.handR[0] - 26} ${p.handR[1] - 6}H${p.handL[0] + 26}`, 'none', 6) + [p.handR[0] - 24, p.handL[0] + 12].map((x) => R(x, p.handL[1] - 26, 12, 40, 4, C.pink, 3.5)).join('') + [p.handR[0] - 34, p.handL[0] + 25].map((x) => R(x, p.handL[1] - 18, 9, 24, 3, C.pink, 3.5)).join('') }),
  clean: () => floor + figureG(ME, { lean: 6, armL: [40, 70], armR: [62, 112], legL: [16, 6], legR: [-12, -16] }, { props: (p) => { const [x, y] = p.handL, [u, v] = p.handR, k = (186 - v) / (y - v), bx = u + (x - u) * k; return P(`M${u - (x - u) * .5} ${v - (y - v) * .5}L${bx} 184`, 'none', 6, WOOD) + P(`M${bx - 16} 194l6-16h20l12 16Z`, C.sun, 3.5); } }) + star(176, 120, 1.5) + star(156, 92, 1.1) + star(182, 72, 1.3),
  call: () => manG({ ...ME, mood: 'happy' }) + `<g transform="rotate(12 146 100)">${R(136, 66, 22, 60, 6, I, 0)}</g><circle cx="152" cy="118" r="14" fill="${SKIN}"/><path d="M160 128l2 56" stroke="${C.blue}" stroke-width="28" stroke-linecap="round"/>` + P('M172 78q12 14 4 32M184 66q20 24 6 54', 'none', 5, C.pink),
  help: () => floor + at(-38, 0, 1, figureG({ ...ME, mood: 'happy' }, { armL: [44, 80], armR: [40, 76], legL: [10, 4], legR: [-10, -6] })) + at(38, 0, 1, figureG({ skin: 'b', hair: 'curly', hairColor: '#3a2417', shirt: OK, mood: 'happy' }, { armL: [44, 80], armR: [40, 76], legL: [10, 4], legR: [-10, -6] }, { flip: true })) + R(80, 84, 40, 36, 4, WOOD) + P('M80 96h40M100 84v12', 'none', 3.5),
  use: () => at(0, -4, .94, computerG) + R(28, 158, 116, 28, 6, '#fff') + P('M40 168h6M56 168h6M72 168h6M88 168h6M104 168h6M50 177h56', 'none', 5) + `<path d="M190 192l-32-14" stroke="${C.blue}" stroke-width="26" stroke-linecap="round"/><path d="M154 178l-26-6M152 170l-20-10" stroke="${SKIN}" stroke-width="10" stroke-linecap="round"/><circle cx="154" cy="175" r="13" fill="${SKIN}"/>`,
};
/** Günlük eylem resmi: act('get up'), act('watch TV') ... */
export const act = (name, label) => svg('0 0 200 200', ACT[name](), label);
/** Köşesinde saat olan eylem resmi. */
export const actAt = (name, h, label) => svg('0 0 290 200', ACT[name]() + at(206, 6, .4, dial(h)), label);

/** İki kişi yan yana aynı işi yapar (they / we). a, b: figür kişileri; k: 'walk' | 'cook' | 'up' */
export const pairAt = (a, b, k, h, label) => {
  const pose = { walk: 'walk', cook: 'work', up: { armL: [130, 172], armR: [-130, -172], legL: [6, 4], legR: [-6, -4] } }[k];
  const f = (who, o) => figureG({ ...who, mood: k === 'up' ? 'tired' : 'happy' }, pose, o);
  // Saat boş yerdedir: işe giderken binanın kulesinde, öbürlerinde sağ üstte.
  const [bits, w, cx, cy] = { walk: [at(92, 0, 1, office), 296, 217, 2], up: ['', 236, 158, 4], cook: [at(-28, 0, 1, R(196, 126, 78, 70, 4, '#fff') + R(208, 146, 54, 36, 4, C.wash, 3) + pan(222, 107) + steam(230, 92)), 262, 180, 0] }[k];
  return svg(`0 0 ${w} 200`, P(`M6 197H${w - 6}`, 'none', 4, C.line) + bits + at(-46, 0, 1, f(a)) + at(26, 0, 1, f(b)) + at(cx, cy, .4, dial(h)), label);
};

/* ---- hafta, ay, yıl ---- */
const DAYS = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];
const box = (x, y, w, h, on, end) => R(x, y, w, h, 6, on ? C.blue : end ? '#fff3cf' : '#fff', 3.5) + (on ? P(`M${x + w * .24} ${y + h * .52}l${w * .2} ${h * .17} ${w * .34}-${h * .34}`, 'none', 5.5, '#fff') : '');
/** Hafta şeridi. on: işaretli günler (0 = pazartesi). names: gün kısaltmaları yazılsın mı. */
export const week = (on = [], { names = true, label } = {}) => svg('0 0 280 120', DAYS.map((d, i) => box(3 + i * 39.500, 24, 36, 50, on.includes(i), i > 4)
  + (names ? `<text x="${21 + i * 39.500}" y="102" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="${on.includes(i) ? 800 : 600}" font-size="21" fill="${I}">${d}</text>` : '')).join(''), label);
/** Sıklık göstergesi: 7 kutucuktan kaçı dolu. */
export const gauge = (n, label) => week(Array.from({ length: n }, (_, i) => i), { names: false, label });
const page = (x, y, w, h, body, head = C.pink) => R(x, y, w, h, 10, '#fff', 5) + `<path d="M${x} ${y + h * .2}v-${h * .2 - 10}a10 10 0 0 1 10-10h${w - 20}a10 10 0 0 1 10 10v${h * .2 - 10}Z" fill="${head}" stroke="${I}" stroke-width="5"/>` + body;
const grid = (f) => [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${32 + k * 20}" y="${64 + r * 28}" width="16" height="20" rx="3" fill="${f(r, k) ? C.blue : C.wash}"/>`).join('')).join('');
const TIME = {
  week: () => page(20, 16, 160, 168, grid((r) => r === 1)), month: () => page(20, 16, 160, 168, grid(() => true)), weekend: () => page(20, 16, 160, 168, grid((r, k) => k > 4 && r === 1)),
  year: () => [0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => R(6 + k * 48, 14 + r * 60, 42, 52, 5, '#fff', 3.5) + R(6 + k * 48, 14 + r * 60, 42, 13, 4, C.pink, 3.5) + [0, 1, 2].map((a) => [0, 1, 2].map((b) => `<rect x="${12 + k * 48 + b * 11}" y="${32 + r * 60 + a * 10}" width="8" height="7" rx="1.500" fill="${C.blue}"/>`).join('')).join('')).join('')).join(''),
  afternoon: () => at(0, 44, .74, dial(3)) + sun(162, 44, 19) + P('M182 84q8 30-14 52M156 128l11 9 12-8', 'none', 4.5, '#f07800'),
  free: () => floor + R(6, 92, 26, 100, 11, C.sun) + R(12, 148, 90, 40, 10, C.sun) + at(-22, 4, 1, figureG({ ...ME, mood: 'happy' }, { hip: [84, 138], lean: -8, armL: [140, 230], armR: [-130, -215], legL: [92, 60], legR: [88, 48] })) + R(128, 172, 40, 20, 5, WOOD, 3.5) + at(166, 60, .3, `<g transform="translate(-100 -100)">${dial(4)}</g>`) + P('M132 126V96l18-5v30', 'none', 4.5) + O(127, 127, 6, I, 0) + O(145, 122, 6, I, 0),
};
export const timeArt = (k, label) => svg('0 0 200 200', TIME[k](), label);

/* ---- alışkanlık ve tercih ---- */
const ICON = {
  tea: () => at(100, 178, 4.200, teaG(0, 0)), coffee: () => steam(82, 58) + P('M44 76h92v52a34 34 0 0 1-34 34H78a34 34 0 0 1-34-34Z', '#fff', 6) + P('M136 88h12a18 18 0 0 1 0 38h-13', 'none', 7) + P('M50 82h80v14H50Z', '#5a3320', 0) + P('M30 176h120', 'none', 7),
  cheese: () => P('M18 118 130 56q46 10 52 62v46H18Z', C.sun, 6) + P('M18 118h164', 'none', 5) + O(66, 142, 11, '#e0a100', 0) + O(120, 146, 9, '#e0a100', 0) + O(150, 132, 6, '#e0a100', 0) + O(122, 88, 9, '#e0a100', 0),
  milk: () => P('M66 74l14-34h40l14 34v106H66Z', '#fff', 6) + R(80, 22, 40, 18, 4, C.blue, 5) + P('M66 104h68v44H66Z', C.blue, 5) + P('M100 112c8 11 11 15 11 20a11 11 0 0 1-22 0c0-5 3-9 11-20Z', '#fff', 0),
  box: () => P('M24 70l76-34 76 34-76 34Z', '#e0a868', 6) + P('M24 70v80l76 36v-82Z', WOOD, 6) + P('M176 70v80l-76 36v-82Z', '#b57838', 6) + P('M62 53l76 34v26', 'none', 6),
  chess: () => P('M70 172h60l-8-20H78ZM80 152c2-24 6-34 6-44h28c0 10 4 20 6 44Z', I, 4) + O(100, 88, 24, I, 0) + P('M60 180h80', 'none', 10), ball: () => O(100, 104, 66, '#fff', 6) + P('M100 78l25 18-10 29H85L75 96Z', I, 0) + P('M100 78V40M125 96l36-14M115 125l22 32M85 125l-22 32M75 96 39 82', 'none', 5),
  swim: () => O(118, 72, 22, SKIN, 0) + P('M96 66a22 22 0 0 1 44 0Z', C.pink, 0) + `<path d="M40 116l46-30 34 30" fill="none" stroke="${SKIN}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>` + P('M14 126q14-14 28 0t28 0 28 0 28 0 28 0 28 0M14 154q14-14 28 0t28 0 28 0 28 0 28 0 28 0', 'none', 9, WATER),
  bus: () => busG, computer: () => computerG, tv: () => at(100, 116, 2.300, tv(0, 0)), breakfast: ACT['have breakfast'], bed: () => bed(4, 192) + R(16, 138, 46, 22, 8, C.wash, 4) + P('M58 160q60-26 128 0v20H58Z', C.blue),
};
for (const k of ['walk', 'exercise', 'brush my teeth', 'take a shower', 'clean', 'call', 'cook', 'help', 'study', 'read', 'get up', 'go to work', 'sleep', 'lunch', 'dinner']) ICON[k] = ACT[k];
export const icon = (k, label) => svg('0 0 200 200', ICON[k](), label);
const badge = (yes) => O(0, 0, 25, yes ? OK : C.pink, 4) + P(yes ? 'M-11 1l8 9 14-18' : 'M-9-9 9 9M9-9-9 9', 'none', 7, '#fff');
/** Kişi + eylem + evet/hayır: "bunu yapar mı?" who: SVG metni (man, nameTag, cat). */
export const habit = (who, k, yes, label) => svg('0 0 270 200', at(0, 22, .7, inner(who)) + at(142, 6, .62, ICON[k]()) + at(206, 164, 1, badge(yes)), label);
/** Sıra: önce a, sonra b. */
export const seq = (a, b, label) => svg('0 0 300 150', at(0, 8, .64, ICON[a]()) + P('M136 76h26M152 64l12 12-12 12', 'none', 7) + at(170, 8, .64, ICON[b]()), label);
/** Bir işin haftada hangi günler yapıldığı: üstte iş, altta hafta şeridi. */
export const weekOf = (k, on, label) => svg('0 0 280 200', at(80, 0, .58, ICON[k]()) + at(0, 98, 1, inner(week(on))), label);
