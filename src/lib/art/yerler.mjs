// Ders 3, 12 ve 15 çizimleri: bayraklar, iletişim simgeleri, şehir binaları, konum sahneleri ve sokak haritası.
import { C, svg, manG, nameTag, cat, figureG } from '../art.mjs';

const INK = `stroke="${C.ink}" stroke-linejoin="round" stroke-linecap="round"`;
const inner = (s) => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');
const CAT = inner(cat());
const at = (x, y, k, g, extra = '') => `<g transform="translate(${x} ${y}) scale(${k})"${extra}>${g}</g>`;
const R = (x, y, w, h, fill, { r = 0, sw = 4 } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${sw ? `${INK} stroke-width="${sw}"` : ''}/>`;
const P = (d, fill = 'none', sw = 4, col = C.ink) => `<path d="${d}" fill="${fill}"${sw ? ` stroke="${col}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"` : ''}/>`;
const O = (x, y, r, fill, sw = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${sw ? `${INK} stroke-width="${sw}"` : ''}/>`;
const T = (x, y, s, t, fill = C.ink) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="${s}" fill="${fill}">${t}</text>`;
const GREEN = '#0a8f5a', BROWN = '#a8672c', BOX = '#d9a261', GLASS = '#cfe3ff', GREY = '#c6c8d6';

/* ---- Bayraklar (240x160) ---- */
const star = (x, y, r, turn, fill) => `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${r / 100})" d="M0-100 23-31 95-31 36 12 59 81 0 38-59 81-36 12-95-31-23-31Z" fill="${fill}"/>`;
const FLAG = {
  Turkey: `${R(0, 0, 240, 160, '#e30a17', { sw: 0 })}${O(80, 80, 40, '#fff', 0)}${O(90, 80, 32, '#e30a17', 0)}${star(131, 80, 20, -90, '#fff')}`,
  Germany: `${R(0, 0, 240, 54, '#1a1a1a', { sw: 0 })}${R(0, 53, 240, 54, '#dd0000', { sw: 0 })}${R(0, 106, 240, 54, '#ffce00', { sw: 0 })}`,
  Japan: `${R(0, 0, 240, 160, '#fff', { sw: 0 })}${O(120, 80, 46, '#bc002d', 0)}`,
  Spain: `${R(0, 0, 240, 160, '#c60b1e', { sw: 0 })}${R(0, 40, 240, 80, '#ffc400', { sw: 0 })}${P('M62 64h36v26q0 16-18 22-18-6-18-22Z', '#c60b1e', 3, '#8a1520')}${P('M66 62v-10l7 5 7-8 7 8 7-5v10Z', '#e8a200', 2.5, '#8a1520')}${P('M80 66v42M64 86h32', 'none', 3, '#ffc400')}`,
  Italy: `${R(0, 0, 240, 160, '#fff', { sw: 0 })}${R(0, 0, 80, 160, '#009246', { sw: 0 })}${R(160, 0, 80, 160, '#ce2b37', { sw: 0 })}`,
  England: `${R(0, 0, 240, 160, '#fff', { sw: 0 })}${P('M120 0v160M0 80h240', 'none', 32, '#ce1124').replace('stroke-linecap="round"', '')}`,
};
const flagG = (k) => FLAG[k] + `<rect width="240" height="160" fill="none" stroke="${C.ink}" stroke-width="6"/>`;
export const flag = (k, label) => svg('0 0 260 180', at(10, 10, 1, flagG(k)), label);
/** Kişi + bayrak rozeti. who bir metinse isim etiketi çizilir (kadın kişiler). */
export const national = (who, k, label) => svg('0 0 230 200', typeof who === 'string' ? `${at(8, -8, .9, inner(nameTag(who)))}${at(112, 124, .46, flagG(k))}` : `${manG(who)}${at(124, 132, .42, flagG(k))}`, label);
export const country = (label) => svg('0 0 260 200', `${P('M14 40 70 18l52 14 60-16 64 30-10 62 12 50-58 32-66-14-62 14-48-34 12-54Z', '#dfe3f5', 4)}${P('M70 18l14 50-58 34M182 16l-8 48 62 44M84 68l90-4M84 68l-6 62 96 6 0-72M78 130l-16 60M174 136l16 54', 'none', 3)}${P('M84 68l90-4v72l-96-6Z', C.sun, 5)}${P('M126 108V34', 'none', 6)}${P('M128 34h48l-12 14 12 14h-48Z', C.pink, 4)}`, label);

/* ---- İletişim ---- */
const M = { skin: 'a', hair: 'quiff', shirt: C.blue, hairColor: '#5a3320' }, M2 = { skin: 'b', hair: 'curly', shirt: '#0a7a50', hairColor: '#3a2417' };
/** Konuşma balonu: ucu solda aşağıda (left) ya da sağda aşağıda. */
const bubble = (x, y, w, h, g, { left = true, fill = '#fff' } = {}) => `${P(`M${x + 16} ${y}h${w - 32}a16 16 0 0 1 16 16v${h - 32}a16 16 0 0 1-16 16${left ? `H${x + 50}l-26 24v-24` : `h-8v24l-26-24H${x + 16}`}${left ? `H${x + 16}` : ''}a16 16 0 0 1-16-16V${y + 16}a16 16 0 0 1 16-16Z`, fill, 5)}${g}`;
const q = (x, y, s = 74, col = C.pink) => T(x, y, s, '?', col), tick = (x, y, k = 1) => at(x, y, k, P('M-22 2l15 16 29-34', 'none', 11, GREEN));
const paper = (g) => `${R(54, 12, 152, 176, '#fff', { r: 8, sw: 5 })}${g}`;
const clockG = (x, y, r, h = 8, m = 0) => { const a = (d, l) => `${x + Math.sin(d * Math.PI / 180) * l} ${y - Math.cos(d * Math.PI / 180) * l}`; return `${O(x, y, r, '#fff', 6)}${Array.from({ length: 12 }, (_, i) => `<path d="M${a(i * 30, r * .88)}L${a(i * 30, r * .76)}" stroke="${C.ink}" stroke-width="4"/>`).join('')}<path d="M${x} ${y}L${a(h * 30 + m / 2, r * .5)}" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><path d="M${x} ${y}L${a(m * 6, r * .7)}" stroke="${C.pink}" stroke-width="6" stroke-linecap="round"/>${O(x, y, 6, C.ink, 0)}`; };
const pin = (x, y, k = 1, fill = C.pink) => at(x, y, k, `${P('M0 0c-34-42-44-58-44-80a44 44 0 0 1 88 0c0 22-10 38-44 80Z', fill, 5)}${O(0, -80, 17, '#fff', 4)}`);
const houseG = `${R(40, 88, 160, 102, '#fff', { sw: 5 })}${P('M20 94 120 14l100 80Z', C.pink, 5)}${R(130, 124, 44, 66, C.blue, { sw: 4 })}${O(164, 158, 3.5, C.sun, 0)}`;
const busG = `${R(6, 34, 176, 92, C.sun, { r: 14, sw: 5 })}${[20, 60, 100].map((x) => R(x, 50, 32, 30, GLASS, { r: 4 })).join('')}${R(142, 50, 28, 62, GLASS, { r: 4 })}${P('M8 96h130', 'none', 4)}${O(46, 128, 17, C.ink)}${O(46, 128, 6, '#fff', 0)}${O(144, 128, 17, C.ink)}${O(144, 128, 6, '#fff', 0)}`;
const walletG = `${R(20, 52, 200, 124, '#8a5327', { r: 16, sw: 5 })}${P('M52 52V30h122v22', '#bfe3c8', 5)}${R(20, 66, 200, 110, BROWN, { r: 14, sw: 5 })}${P('M220 98h-52a22 22 0 0 0 0 44h52Z', '#8a5327', 5)}${O(172, 120, 8, C.sun)}`;
const ICON = {
  what: `${R(56, 74, 148, 112, BOX, { r: 6, sw: 5 })}${P('M56 74 30 46h74l26 28M204 74l26-28h-74l-26 28', '#edc08a', 5)}${q(130, 162, 92, C.ink)}`,
  where: `${P('M20 84l70-22 80 22 70-22v106l-70 22-80-22-70 22Z', C.wash, 5)}${P('M90 62v106M170 84v106', 'none', 4)}${P('M34 150q50-40 92 0t96-24', 'none', 5, C.blue)}${pin(130, 134, .98)}`,
  who: `${P('M66 188c0-60 24-80 64-80s64 20 64 80Z', C.blue, 5)}${O(130, 68, 46, C.blue, 5)}${q(130, 96, 80, '#fff')}`,
  when: `${R(38, 30, 184, 156, '#fff', { r: 12, sw: 5 })}${P('M38 70V42a12 12 0 0 1 12-12h160a12 12 0 0 1 12 12v28Z', C.pink, 5)}${P('M84 16v28M176 16v28', 'none', 9)}${[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((c) => R(56 + c * 31, 84 + r * 32, 22, 20, C.wash, { r: 4, sw: 0 }))).join('')}${O(160, 126, 23, 'none', 7).replace(C.ink, C.pink)}`,
  why: `${at(-20, 12, .94, manG({ ...M, mood: 'sad' }))}${bubble(162, 8, 90, 84, q(207, 78))}`,
  because: `${at(-20, 12, .94, manG({ ...M, mood: 'sad' }))}${bubble(150, 2, 106, 92, at(168, 10, .36, walletG) + P('M176 26l56 46', 'none', 8, C.pink))}`,
  how: `${at(2, 8, .6, busG)}${at(14, 96, .5, figureG(M, 'walk'))}${P('M120 52l38 26M158 78l-18-1M158 78l-9-15M98 150l54-22M152 128l-17-2M152 128l-10 14', 'none', 7, C.pink)}${at(152, 48, .48, houseG)}`,
  'what time': clockG(130, 100, 86, 8, 0),
  ask: `${at(-14, 0, 1, manG({ ...M }))}${bubble(166, 8, 92, 92, q(212, 84, 82))}`,
  answer: `<g opacity=".28">${at(-8, 72, .64, manG(M))}${bubble(24, 2, 62, 56, q(55, 48, 50))}</g>${at(98, 44, .78, manG({ ...M2, mood: 'happy' }))}${bubble(194, 2, 64, 56, tick(226, 30, .8))}`,
  question: paper(`${q(130, 148, 150)}`),
  speak: `${at(-14, 0, 1, manG({ ...M, mood: 'happy' }))}${bubble(158, 12, 100, 84, P('M178 38h60M178 54h60M178 70h36', 'none', 7, C.blue))}`,
  talk: `${at(-22, 66, .67, manG({ ...M, mood: 'happy' }))}${at(148, 66, .67, manG({ ...M2, mood: 'happy' }))}${bubble(40, 4, 84, 56, P('M56 24h50M56 40h32', 'none', 6, C.blue))}${bubble(136, 4, 84, 56, P('M154 24h50M154 40h32', 'none', 6, GREEN), { left: false })}`,
  understand: `${at(-14, 6, .97, manG({ ...M, mood: 'happy' }))}${P('M206 78c-24-14-30-30-30-42a32 32 0 0 1 64 0c0 12-8 24-14 42Z', C.sun, 5)}${P('M206 88h20M210 98h12', 'none', 6)}${P('M160 20l-14-8M158 52l-14 6M254 14l4-6', 'none', 5, '#f07800')}`,
  write: paper(`${P('M76 46h106M76 74h106M76 102h64', 'none', 6, C.blue)}${at(142, 104, 1, `<g transform="rotate(42)">${R(-2, -11, 104, 22, C.sun, { sw: 4 })}${P('M-2-11-28 0-2 11Z', '#f2c6a0', 4)}${P('M-19-4-28 0-19 4Z', C.ink, 3)}${R(84, -11, 18, 22, C.pink)}</g>`)}`),
  live: `${houseG}${R(62, 116, 52, 48, GLASS, { sw: 4 })}${at(62.5, 114, .25, manG({ ...M2, mood: 'happy' }))}${R(62, 116, 52, 48, 'none', { sw: 4 })}`,
  job: `${at(-10, 94, .52, manG({ ...M, outfit: 'chef' }))}${at(166, 94, .52, manG({ skin: 'c', hair: 'buzz', hairColor: '#17131f', outfit: 'doctor' }))}${at(78, -6, .5, manG({ ...M2, outfit: 'driver', shirt: C.sun }))}`,
  number: `${R(74, 6, 112, 188, C.ink, { r: 18 })}${R(84, 20, 92, 34, C.wash, { r: 5, sw: 0 })}${T(130, 46, 24, '0532')}${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d, i) => { const x = 100 + (i % 3) * 30, y = 76 + Math.floor(i / 3) * 38; return `${O(x, y, 14, '#fff', 0)}${T(x, y + 7.5, 21, d)}`; }).join('')}`,
  address: `${R(14, 58, 210, 130, '#fff', { r: 8, sw: 5 })}${P('M36 118h92M36 140h92M36 162h58', 'none', 7, C.blue)}${pin(168, 146, .84)}`,
  start: `${P('M10 188h240', 'none', 5, C.line)}${P('M96 186V22', 'none', 7)}${P('M99 24h62l-14 18 14 18H99Z', GREEN, 5)}${at(-26, 56, .66, figureG(M, 'run'))}${P('M150 122h84M234 122l-22-20M234 122l-22 20', 'none', 9, GREEN)}`,
  finish: `${P('M10 188h240', 'none', 5, C.line)}${P('M88 186V22', 'none', 7)}${R(91, 24, 60, 45, '#fff', { sw: 5 })}${[0, 1, 2, 3].flatMap((c) => [0, 1, 2].filter((r) => (r + c) % 2 === 0).map((r) => R(91 + c * 15, 24 + r * 15, 15, 15, C.ink, { sw: 0 }))).join('')}${at(136, 54, .68, figureG({ ...M, mood: 'happy' }, 'jump'))}${P('M14 122h16M42 122h16', 'none', 9, C.pink)}`,
  wallet: at(10, 6, 1, walletG), bus: at(28, 24, 1.05, busG), house: at(10, 4, 1, houseG),
};
export const icon = (k, label) => svg('0 0 260 200', ICON[k], label);

/* ---- Şehir binaları (240x200, zemin y=190) ---- */
const win = (x, y, w = 24, h = 26) => R(x, y, w, h, GLASS, { sw: 3.5 });
const awning = (x, y, w, col) => { const n = 6, s = w / n; return Array.from({ length: n }, (_, i) => P(`M${x + i * s} ${y}h${s}v22a${s / 2} ${s / 2} 0 0 1-${s} 0Z`, i % 2 ? '#fff' : col, 3.5)).join(''); };
const plate = (x, y, r, g, fill = '#fff') => `${O(x, y, r, fill, 5)}${g}`;
const temple = (wall, col) => `${R(18, 172, 204, 18, GREY)}${R(32, 78, 176, 94, wall)}${[42, 82, 142, 182].map((x) => R(x, 78, 16, 94, '#fff', { sw: 3.5 })).join('')}${P('M18 78 120 14l102 64Z', col, 5)}${R(104, 116, 32, 56, C.ink)}`;
const cross = (x, y, a, col) => P(`M${x} ${y - a}v${a * 2}M${x - a} ${y}h${a * 2}`, 'none', a * .85, col).replace('stroke-linecap="round"', '');
const shop = (wall, awn) => `${R(26, 74, 188, 116, wall, { sw: 5 })}${awning(20, 82, 200, awn)}${R(136, 126, 44, 64, C.ink)}${R(46, 126, 70, 42, GLASS)}`;
const cup = (x, y, k) => at(x, y, k, `${P('M-24-4h44v18q0 16-16 16h-12q-16 0-16-16Z', C.blue, 5)}${P('M20 2h8a9 9 0 0 1 0 18h-9', 'none', 5)}${P('M-12-14q-7-8 0-16M6-14q-7-8 0-16', 'none', 5)}`);
const tree = (x, y, k = 1) => at(x, y, k, `${R(-6, -30, 12, 30, BROWN)}${O(0, -52, 28, '#39a86b', 4)}`);
const B = {
  bank: `${temple('#e9edff', C.sun)}${O(120, 54, 17, '#fff', 4)}${P('M116 44v20q10-1 11-11M110 53l14-6M110 60l14-6', 'none', 3.5)}`,
  museum: `${temple('#f6e3cf', '#c98f5a')}${at(120, 60, .5, P('M-14-22h28l-6 14q18 12 8 30l-8 10h-16l-8-10q-10-18 8-30Z', C.pink, 6))}${R(60, 96, 20, 34, C.blue, { sw: 3 })}${R(160, 96, 20, 34, C.pink, { sw: 3 })}`,
  supermarket: `${R(10, 80, 220, 110, '#fff', { sw: 5 })}${awning(10, 80, 220, GREEN)}${R(96, 128, 48, 62, C.ink)}${P('M120 128v62', 'none', 3, '#fff')}${win(28, 126, 54, 40)}${win(158, 126, 54, 40)}${R(66, 6, 108, 70, C.sun, { r: 8, sw: 5 })}${P('M82 20h13l12 32h38l10-24h-54', 'none', 6)}${O(112, 64, 5.5, C.ink, 0)}${O(140, 64, 5.5, C.ink, 0)}`,
  hospital: `${R(14, 84, 212, 106, '#fff', { sw: 5 })}${R(72, 20, 96, 170, '#fff', { sw: 5 })}${cross(120, 58, 25, C.pink)}${[24, 46, 176, 198].flatMap((x) => [98, 136].map((y) => win(x, y, 16, 24))).join('')}${win(84, 100)}${win(132, 100)}${R(98, 144, 44, 46, C.blue)}${P('M120 144v46', 'none', 3)}`,
  pharmacy: `${shop('#f2fff8', GREEN)}${plate(120, 40, 33, cross(120, 40, 19, GREEN))}${R(56, 142, 16, 26, '#f07800', { r: 3, sw: 3 })}${R(56, 134, 16, 9, '#fff', { r: 2, sw: 3 })}${R(84, 148, 24, 14, C.pink, { r: 7, sw: 3 })}`,
  restaurant: `${shop('#fff3f6', C.pink)}${plate(120, 40, 34, `${P('M105 60V44M97 22v12q0 9 8 9t8-9V22M105 22v14', 'none', 5)}${P('M134 60V22q-11 6-9 24h9', C.ink, 4)}`)}${P('M54 158h54', 'none', 5)}${P('M62 156a19 17 0 0 1 38 0Z', C.sun, 3.5)}`,
  café: `${shop('#f3ead9', BROWN)}${plate(120, 40, 34, cup(118, 42, .72))}${P('M58 168v-16h22v16M80 156h6M92 168v-10h16v10', 'none', 4)}`,
  station: `${R(20, 60, 200, 130, '#f3d9b5', { sw: 5 })}${P('M12 62 120 10l108 52Z', C.blue, 5)}${O(120, 41, 15, '#fff', 4)}${P('M120 32v9h7', 'none', 3.5)}${P('M66 190v-60a54 54 0 0 1 108 0v60Z', C.ink, 4)}${R(84, 104, 72, 74, C.pink, { r: 14 })}${R(94, 114, 52, 26, GLASS, { r: 5 })}${O(99, 158, 6, C.sun)}${O(141, 158, 6, C.sun)}${P('M80 190l10-12M160 190l-10-12M88 184h64', 'none', 5, '#fff')}`,
  library: `${R(24, 62, 192, 128, '#e9edff', { sw: 5 })}${R(14, 50, 212, 18, C.blue, { sw: 5 })}${P('M120 44q-22-14-48-6V8q26-8 48 6 22-14 48-6v30q-26-8-48 6ZM120 14v30', '#fff', 5)}${[[38, '#d61f5c'], [50, C.sun], [62, GREEN], [74, C.blue]].map(([x, f]) => R(x, 86, 11, 38, f, { sw: 3 })).join('')}${P('M34 126h56M150 126h56', 'none', 5)}${[[152, GREEN], [164, '#d61f5c'], [176, C.blue], [188, C.sun]].map(([x, f]) => R(x, 86, 11, 38, f, { sw: 3 })).join('')}${win(38, 140, 50, 30)}${win(152, 140, 50, 30)}${R(102, 96, 36, 94, C.ink)}`,
  cinema: `${R(20, 66, 200, 124, '#3a3670', { sw: 5 })}${R(12, 84, 216, 30, '#fff', { r: 6, sw: 5 })}${[28, 51, 74, 97, 120, 143, 166, 189, 212].map((x) => O(x, 99, 6, C.sun, 2.5)).join('')}${R(74, 128, 40, 62, C.pink)}${R(126, 128, 40, 62, C.pink)}${R(34, 128, 28, 38, C.sun, { sw: 3 })}${R(178, 128, 28, 38, GLASS, { sw: 3 })}${at(120, 38, .86, `${R(-52, -10, 74, 46, C.ink, { r: 6 })}${P('M22 6 52-8v42L22 20Z', C.ink)}${O(-32, -24, 17, '#fff', 6)}${O(6, -24, 17, '#fff', 6)}${O(-32, -24, 4, C.ink, 0)}${O(6, -24, 4, C.ink, 0)}`)}`,
  hotel: `${R(56, 22, 128, 168, '#fff', { sw: 5 })}${R(48, 14, 144, 14, C.blue, { sw: 5 })}${[-26, 0, 26].map((d) => star(120 + d, 44, 12, 0, '#f0a800')).join('')}${[68, 108, 148].map((x) => win(x, 116, 24, 22)).join('')}${R(70, 62, 100, 46, C.blue, { r: 6 })}${P('M82 72v28M82 92h76v8M158 92v-6q0-8-9-8h-41v14', 'none', 6, '#fff')}${O(95, 82, 6, '#fff', 0)}${R(98, 148, 44, 42, C.ink)}${P('M88 148h64', C.pink, 9, C.pink)}`,
  house: houseG,
  park: `${tree(58, 186, 1.5)}${tree(182, 186, 1.5)}${tree(120, 190, 1.9)}`,
  city: `${R(8, 92, 48, 98, C.pink)}${R(60, 40, 52, 150, C.blue)}${R(116, 70, 50, 120, C.sun)}${R(170, 18, 46, 172, '#fff')}${P('M193 18V2', 'none', 5)}${[[18, 106], [18, 138], [72, 56], [72, 90], [72, 124], [94, 56], [94, 90], [94, 124], [126, 86], [126, 120], [148, 86], [148, 120], [180, 36], [180, 70], [180, 104], [180, 138], [202, 36], [202, 70], [202, 104], [202, 138], [40, 106], [40, 138]].map(([x, y]) => R(x - 4, y, 12, 18, C.wash, { sw: 2.5 })).join('')}${P('M0 190h240', 'none', 6)}`,
  street: `${P('M96 78h48l80 114H16Z', '#8d90a8', 5)}${P('M120 88v12M120 114v18M120 148v28', 'none', 7, '#fff')}${at(-6, 6, .48, houseG)}${at(130, 6, .48, houseG)}${P('M30 170V112M30 112h20', 'none', 6)}${O(54, 118, 7, C.sun, 3)}${P('M214 170V112M214 112h-20', 'none', 6)}${O(190, 118, 7, C.sun, 3)}`,
};
export const place = (k, label) => svg('0 0 240 200', B[k], label);

/* ---- Edatlar: aynı kedi, aynı kutu (260x200, zemin y=186) ---- */
const crate = (x, y, w, h, open) => `${R(x, y, w, h, BOX, { r: 3, sw: 5 })}${open ? '' : P(`M${x + w / 2 - 9} ${y}h18v${h * .34}h-18Z`, '#f3dcb8', 3)}`;
const kitty = (x, y, k = .5) => at(x - 100 * k, y - 190 * k, k, CAT);
const tableG = `${R(24, 62, 212, 18, BROWN, { r: 4, sw: 5 })}${R(38, 80, 14, 108, BROWN, { sw: 5 })}${R(208, 80, 14, 108, BROWN, { sw: 5 })}`;
const floor = P('M8 188h244', 'none', 4, C.line);
const POS = {
  in: `${P('M70 104h120l-16-24H86Z', '#8a5a2c', 5)}${kitty(130, 156, .74)}${crate(70, 104, 120, 82, true)}${P('M70 104 44 124M190 104l26 20', 'none', 7, BROWN)}`,
  on: `${crate(76, 110, 108, 76)}${kitty(130, 110, .56)}`,
  under: `${tableG}${kitty(130, 187, .52)}`,
  behind: `${kitty(166, 160, .72)}${crate(56, 86, 112, 100)}`,
  'in front of': `${crate(64, 46, 132, 122)}${kitty(130, 187, .6)}`,
  between: `${crate(10, 106, 78, 80)}${crate(172, 106, 78, 80)}${kitty(130, 187, .58)}`,
  'next to': `${crate(44, 96, 90, 90)}${kitty(170, 187, .62)}`,
  near: `${crate(10, 112, 74, 74)}${kitty(210, 187, .54)}${P('M98 168h62M98 168l12-10M98 168l12 10M160 168l-12-10M160 168l-12 10', 'none', 5, C.pink)}`,
  opposite: `${R(94, 14, 72, 174, '#8d90a8', { sw: 0 })}${P('M130 26v20M130 126v20M130 162v18', 'none', 7, '#fff')}${crate(180, 104, 72, 72)}${kitty(46, 178, .5)}${P('M80 86h100M80 86l14-12M80 86l14 12M180 86l-14-12M180 86l-14 12', 'none', 7, C.sun)}`,
};
export const position = (k, label) => svg('0 0 260 200', floor + POS[k], label);
export const twoBoxes = (label) => svg('0 0 260 200', `${floor}${crate(24, 92, 94, 94)}${crate(142, 92, 94, 94)}`, label);

/** Tek odada beş konum: kedi, lamba, şemsiye, resim, çanta. */
const winBig = (x) => `${R(x, 40, 150, 150, GLASS, { sw: 7 })}${P(`M${x + 75} 40v150M${x} 115h150`, 'none', 5)}`;
export const room = (label) => svg('0 0 1000 600', `${R(4, 4, 992, 592, '#fff', { r: 14, sw: 6 })}${P('M4 440h992v142a14 14 0 0 1-14 14H18a14 14 0 0 1-14-14Z', C.wash, 6)}
${winBig(130)}${winBig(520)}${R(328, 62, 146, 108, C.sun, { sw: 7 })}${P('M340 158l34-46 26 28 22-26 40 44Z', GREEN, 4)}${O(440, 88, 11, C.pink, 3)}
${at(130, 176, 1.75, tableG)}${kitty(358, 504, .9)}${P('M330 284h64M362 284v-56', 'none', 9)}${P('M322 230h80l-20-52h-40Z', C.pink, 6)}
${P('M640 330v176M640 416h112M752 416v90', 'none', 18, BROWN)}${P('M640 404h118', 'none', 22, C.blue)}
${P('M786 404q0-34 28-34t28 34', 'none', 8)}${R(764, 402, 100, 104, C.pink, { r: 14, sw: 6 })}${R(782, 446, 64, 40, C.sun, { r: 6, sw: 5 })}
${at(934, 536, 1, `<g transform="rotate(5)">${P('M0 0v-190', 'none', 8)}${P('M0-190c-26 34-30 90-20 124h40c10-34 6-90-20-124Z', C.blue, 6)}${P('M0-190v-20', 'none', 7)}</g>`)}${at(872, 496, 1, crate(0, 0, 110, 84, true))}`, label);

/** Sokak haritası. top / bottom: soldan sağa bina adları. mystery: adı ve resmi gizlenen bina. bus: önünde otobüs duran üst sıra binasının sırası. */
export const cityMap = ({ top, bottom, mystery = '', labels = true, bus = -1 }, label) => {
  const n = Math.max(top.length, bottom.length), w = 1000 / n, k = Math.min(.92, (w - 26) / 240);
  const cell = (name, i, y) => {
    if (!name) return '';
    const cx = i * w + w / 2, hide = name === mystery;
    const g = hide ? `${R(24, 30, 192, 160, C.sun, { r: 10, sw: 6 })}${T(120, 158, 130, '?')}` : B[name];
    return at(cx - 120 * k, y + 176 - 190 * k, k, g) + (labels && !hide ? T(cx, y + 214, 38, name) : '');
  };
  return svg('0 0 1000 620', `${R(3, 3, 994, 614, '#f4f6ff', { r: 16, sw: 5 })}${R(3, 246, 994, 104, '#8d90a8', { sw: 0 })}${Array.from({ length: 12 }, (_, i) => R(26 + i * 82, 293, 46, 10, '#fff', { sw: 0 })).join('')}${top.map((b, i) => cell(b, i, 18)).join('')}${bottom.map((b, i) => cell(b, i, 372)).join('')}${bus < 0 ? '' : at(bus * w + w / 2 - 58, 252, .62, busG)}`, label);
};
