// Eşyalar, mobilyalar, odalar ve yakın/uzak sahneleri (Ders 4, 5, 14).
// Her eşya 200x200 alana çizilir; mobilyaların tabanı y=190 çizgisindedir.
import { C, svg, figureG } from '../art.mjs';

const W = { wood: '#c98a4b', dark: '#a8672c', pale: '#e6b980', green: '#0a7a50', leaf: '#4fae7c', grey: '#c6c8d6', sky: '#cfe6ff', orange: '#f07800', card: '#d9a566' };
const S = `stroke="${C.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const L = `fill="none" ${S}`;
const r = (x, y, w, h, f, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${S}/>`;
const p = (d, f) => `<path d="${d}" fill="${f}" ${S}/>`;
const l = (d) => `<path d="${d}" ${L}/>`;
const c = (x, y, R, f) => `<circle cx="${x}" cy="${y}" r="${R}" fill="${f}" ${S}/>`;
const dot = (x, y, R = 5, f = C.ink) => `<circle cx="${x}" cy="${y}" r="${R}" fill="${f}"/>`;

const G = {
  /* ---- günlük eşyalar ---- */
  book: p('M46 42a16 16 0 0 1 16-16h94v128H62a16 16 0 0 0-16 16Z', C.blue) + p('M46 168a16 16 0 0 1 16-16h94v30H62a16 16 0 0 1-16-14Z', '#fff') + r(80, 54, 52, 28, C.sun),
  pen: `<g transform="rotate(38 100 100)">${r(87, 14, 26, 112, C.blue, 9)}${p('M113 26h9v56h-9', C.sun)}${r(87, 118, 26, 26, C.ink, 3)}${p('M89 146h22l-8 28h-6Z', W.grey)}${l('M100 176v12')}</g>`,
  bag: l('M68 78V58a32 32 0 0 1 64 0v20') + r(30, 76, 140, 104, C.pink, 16) + p('M30 92a16 16 0 0 1 16-16h108a16 16 0 0 1 16 16v14q-70 40-140 0Z', '#f0437c') + r(86, 112, 28, 26, C.sun, 5),
  key: `<g transform="rotate(42 100 100)">${p('M78 90H186V134H171V112H159V128H144V110H78Z', C.sun)}${c(50, 100, 36, C.sun)}${c(44, 100, 12, '#fff')}</g>`,
  phone: `<rect x="56" y="14" width="88" height="172" rx="16" fill="${C.ink}"/><rect x="65" y="32" width="70" height="130" rx="4" fill="${C.wash}"/><circle cx="100" cy="174" r="5" fill="#fff"/><rect x="76" y="46" width="48" height="11" rx="5" fill="${C.blue}"/><rect x="76" y="66" width="32" height="11" rx="5" fill="${C.sun}"/><rect x="76" y="86" width="42" height="11" rx="5" fill="${C.blue}"/>`,
  oldPhone: p('M58 88h84l32 82a8 8 0 0 1-8 12H34a8 8 0 0 1-8-12Z', W.dark) + p('M22 74c0-52 156-52 156 0v16h-42V76q-36-12-72 0v14H22Z', '#5a3320') + c(100, 136, 32, '#fff') + dot(100, 136, 9, W.dark) + [0, 60, 120, 180, 240, 300].map((d) => `<circle cx="100" cy="115" r="5" transform="rotate(${d} 100 136)" fill="${C.ink}"/>`).join(''),
  wallet: r(50, 38, 104, 60, '#8fd0a8') + `<circle cx="102" cy="60" r="12" fill="none" stroke="${C.ink}" stroke-width="4"/>` + r(26, 66, 148, 104, W.dark, 14) + l('M40 82h116') + p('M174 100h-44a19 19 0 0 0 0 38h44Z', W.pale) + dot(134, 119, 6),
  ticket: `<g transform="rotate(-14 100 100)">${p('M14 56H186V84a16 16 0 0 0 0 32V144H14V116a16 16 0 0 0 0-32Z', C.sun)}<path d="M136 64v72" stroke="${C.ink}" stroke-width="5" stroke-dasharray="9 8"/><path d="M152 74v52M161 74v52M170 74v52" stroke="${C.ink}" stroke-width="4"/><path d="M76 70l9 19 21 3-15 15 3 21-18-10-18 10 3-21-15-15 21-3Z" fill="#fff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/></g>`,
  watch: p('M72 58l6-46h44l6 46ZM72 142l6 46h44l6-46Z', W.dark) + r(148, 92, 12, 16, W.grey, 3) + c(100, 100, 50, C.sun) + c(100, 100, 37, '#fff') + l('M100 78v22l15 11'),
  box: p('M100 26L180 62 100 100 20 62Z', W.pale) + p('M20 62L100 100V188L20 148Z', W.card) + p('M180 62L100 100V188L180 148Z', W.wood) + p('M52 47L132 85V116L148 108V78L68 40Z', '#fff'),
  umbrella: l('M100 24V12M100 100v66a17 17 0 0 0 34 0') + p('M12 104C14 52 52 24 100 24s86 28 88 80q-15-16-30 0-14-16-29 0-14-16-29 0-15-16-29 0-15-16-29 0-15-16-30 0Z', C.blue) + p('M71 104C72 62 84 34 100 24c16 10 28 38 29 80q-14-16-29 0-15-16-29 0Z', C.sun),
  apple: p('M100 66c-22-18-68-10-68 42 0 44 30 78 50 78 8 0 12-4 18-4s10 4 18 4c20 0 50-34 50-78 0-52-46-60-68-42Z', C.pink) + l('M100 66q-2-24 10-42') + p('M112 44c8-22 30-26 46-22-4 20-24 32-46 22Z', W.leaf) + `<path d="M52 98q2-16 16-20" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
  orange: c(100, 112, 72, W.orange) + p('M100 44c6-22 28-28 48-24-4 22-26 32-48 24Z', W.leaf) + l('M100 44v-14') + [[70, 90], [58, 118], [80, 140], [112, 156], [128, 128], [140, 98]].map(([x, y]) => dot(x, y, 4, '#b35400')).join('') + `<path d="M88 58l12 8 12-8M100 66v10" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`,
  egg: p('M100 20c34 0 62 56 62 98 0 40-28 64-62 64s-62-24-62-64c0-42 28-98 62-98Z', '#fff0dc') + `<path d="M64 96q6-28 22-42" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`,

  /* ---- ev ve sınıf ---- */
  table: p('M30 94h14v96H30ZM156 94h14v96h-14Z', W.dark) + p('M56 94h12v66H56ZM132 94h12v66h-12Z', W.dark) + r(10, 74, 180, 24, W.wood, 6),
  chair: p('M52 12h16v178H52Z', W.dark) + p('M68 24h66v22H68ZM68 58h66v20H68Z', W.wood) + p('M134 12h16v178h-16Z', W.dark) + r(42, 104, 118, 22, C.sun, 6),
  desk: p('M18 92h14v98H18Z', W.dark) + r(104, 92, 78, 94, W.wood) + l('M104 123h78M104 154h78') + dot(143, 108) + dot(143, 139) + dot(143, 170) + r(8, 72, 184, 22, W.pale, 5) + r(28, 58, 58, 14, C.blue, 3) + r(34, 44, 50, 14, C.sun, 3),
  board: l('M46 150l-16 40M154 150l16 40') + r(12, 24, 176, 124, W.wood, 6) + r(24, 36, 152, 98, '#1f6b4c', 2) + `<text x="100" y="101" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="46" fill="#fff">ABC</text>` + r(112, 141, 34, 10, '#fff', 3),
  door: r(38, 8, 124, 182, '#fff') + r(52, 22, 96, 168, W.wood, 2) + r(66, 38, 68, 52, W.pale, 2) + r(66, 106, 68, 66, W.pale, 2) + c(140, 100, 7, C.sun),
  window: r(24, 18, 152, 150, '#fff', 4) + r(38, 32, 124, 122, W.sky, 2) + `<circle cx="132" cy="62" r="15" fill="${C.sun}"/><path d="M48 130c0-16 20-18 24-6 10-6 20 2 18 12H48Z" fill="#fff"/>` + l('M100 32v122M38 92h124') + r(14, 166, 172, 16, W.pale, 4),
  lamp: l('M100 100v74') + p('M66 186q0-16 34-16t34 16Z', W.dark) + p('M66 20h68l30 86H36Z', C.sun) + l('M138 108v24') + c(138, 138, 6, C.pink),
  clock: c(100, 100, 82, C.blue) + c(100, 100, 66, '#fff') + Array.from({ length: 12 }, (_, i) => `<path d="M100 42v${i % 3 ? 7 : 13}" transform="rotate(${i * 30} 100 100)" stroke="${C.ink}" stroke-width="${i % 3 ? 4 : 7}" stroke-linecap="round"/>`).join('') + `<path d="M100 100V62" ${L}/><path d="M100 100l-26 15" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>` + dot(100, 100, 7, C.pink),
  picture: l('M64 40L100 12l36 28') + r(20, 40, 160, 128, C.sun, 4) + r(36, 56, 128, 96, W.sky, 2) + `<circle cx="136" cy="80" r="12" fill="${W.orange}"/>` + `<path d="M39 149l38-54 26 34 18-20 40 40Z" fill="${W.green}"/>`,
  computer: r(14, 26, 172, 112, C.ink, 9) + r(27, 39, 146, 86, W.sky, 2) + `<path d="M42 58h54M42 76h80M42 94h38" stroke="${C.blue}" stroke-width="9" stroke-linecap="round"/>` + p('M86 138h28v20H86Z', W.grey) + r(34, 160, 132, 24, W.grey, 6) + `<path d="M48 172h104" stroke="${C.ink}" stroke-width="5" stroke-dasharray="7 7"/>`,
  pencil: `<g transform="rotate(38 100 100)">${r(85, 8, 30, 24, C.pink, 7)}${r(85, 28, 30, 14, W.grey, 1)}${r(85, 42, 30, 100, C.sun, 1)}${l('M100 46v92')}${p('M85 142h30l-15 44Z', '#f2c6a0')}<path d="M94 166h12l-6 18Z" fill="${C.ink}"/></g>`,
  notebook: r(44, 18, 118, 164, '#fff', 8) + `<path d="M74 58h72M74 84h72M74 110h72M74 136h50" stroke="#7fa0f5" stroke-width="5" stroke-linecap="round"/>` + `<path d="M62 21v158" stroke="${C.pink}" stroke-width="4"/>` + [36, 64, 92, 120, 148].map((y) => p(`M32 ${y}h24v10H32Z`, W.grey)).join(''),

  /* ---- mobilya ---- */
  sofa: r(26, 78, 148, 78, C.blue, 16) + r(38, 116, 62, 36, '#5b7ff0', 8) + r(100, 116, 62, 36, '#5b7ff0', 8) + p('M30 178v12M170 178v12', 'none') + r(8, 104, 32, 74, C.blue, 13) + r(160, 104, 32, 74, C.blue, 13) + r(30, 150, 140, 28, C.blue, 6),
  wardrobe: l('M48 182v8M152 182v8') + r(30, 10, 140, 172, W.wood, 5) + l('M100 10v128M30 138h140') + l('M88 66v24M112 66v24M88 160h24'),
  fridge: l('M60 184v6M140 184v6') + r(44, 8, 112, 176, '#e8f2ff', 10) + l('M44 70h112') + l('M60 34v20M60 88v36') + `<path d="M116 92l6 12 13 2-10 9 2 13-11-6-12 6 2-13-9-9 13-2Z" fill="${C.sun}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`,
  oven: r(28, 42, 144, 146, '#eef0f8', 6) + l('M28 78h144') + [52, 84, 116, 148].map((x) => dot(x, 60, 8, C.ink)).join('') + l('M50 96h100') + r(48, 110, 104, 60, C.ink, 5) + `<path d="M72 160c-4-16 8-18 8-32 12 8 12 22 8 32ZM104 160c-4-16 8-18 8-32 12 8 12 22 8 32Z" fill="${W.orange}"/>` + l('M46 34h36M118 34h36') + r(48, 12, 34, 20, C.pink, 3) + l('M82 20h16'),
  mirror: `<ellipse cx="100" cy="92" rx="58" ry="78" fill="${C.sun}" ${S}/><ellipse cx="100" cy="92" rx="44" ry="64" fill="${W.sky}" ${S}/><path d="M80 96l32-40M88 118l36-46" stroke="#fff" stroke-width="9" stroke-linecap="round"/>` + p('M88 170h24l14 20H74Z', W.wood),
  bed: r(8, 66, 16, 124, W.dark, 5) + r(176, 108, 16, 82, W.dark, 5) + r(24, 130, 152, 36, '#fff', 4) + r(30, 106, 50, 26, '#fff', 11) + p('M78 116h86a12 12 0 0 1 12 12v32H78Z', C.blue),
  carpet: p('M44 96h112l34 78H10Z', C.pink) + p('M60 110h80l20 50H40Z', C.sun) + p('M80 122h40l10 26H70Z', C.blue) + l('M14 176v10M42 176v10M70 176v10M100 176v10M130 176v10M158 176v10M186 176v10'),
  tv: r(10, 38, 180, 110, C.ink, 7) + r(22, 50, 156, 86, W.sky, 2) + `<path d="M86 74v38l32-19Z" fill="${C.blue}"/>` + p('M88 148h24v14H88Z', W.grey) + r(30, 162, 140, 26, W.wood, 4),
  tub: `<path d="M150 98V46a16 16 0 0 1 32 0" ${L}/>` + l('M46 170l-8 20M150 170l8 20') + p('M12 98h176c0 48-18 74-52 74H64c-34 0-52-26-52-74Z', '#fff') + r(6, 88, 188, 18, C.blue, 8) + [[56, 72, 15], [84, 62, 19], [110, 76, 13]].map(([x, y, R]) => c(x, y, R, '#fff')).join(''),
  sink: p('M84 124h32v66H84Z', '#fff') + p('M36 88h128c0 26-18 42-44 42H80c-26 0-44-16-44-42Z', '#fff') + l('M100 88V62h22v10'),
  tree: p('M88 118h24v72H88Z', W.dark) + p('M100 8c30 0 44 20 42 38 26 6 30 42 6 54-14 26-82 26-96 0-24-12-20-48 6-54C56 28 70 8 100 8Z', W.leaf) + [[78, 56], [122, 66], [96, 92]].map(([x, y]) => dot(x, y, 9, C.pink)).join(''),
  flower: l('M100 90v100M100 158q-30-2-34-28M100 146q30-2 34-28') + [0, 72, 144, 216, 288].map((d) => `<circle cx="100" cy="44" r="19" transform="rotate(${d} 100 70)" fill="${C.pink}" ${S}/>`).join('') + c(100, 70, 15, C.sun),
};
const put = (name, x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${G[name]}</g>`;

/** Tek eşya. */
export const thing = (name, label) => svg('0 0 200 200', G[name], label);
/** Aynı eşyadan n tane: çoğul. */
export function things(name, n, label) {
  const cols = n <= 3 ? n : Math.ceil(n / 2), rows = n <= 3 ? 1 : 2, w = 190;
  return svg(`0 0 ${cols * w + 10} ${rows * 205}`, Array.from({ length: n }, (_, i) => put(name, (i % cols) * w + (i >= cols && n % 2 ? w / 2 : 0), Math.floor(i / cols) * 205 + 2)).join(''), label);
}
/** Karışık eşyalar yan yana: [ad, ad, …] */
export const mixed = (names, label) => svg(`0 0 ${names.length * 190 + 10} 204`, names.map((n, i) => put(n, i * 190, 2)).join(''), label);

/* ---- Yakın / uzak ----
   Aynı kişi aynı yerde durur; yalnızca eşyanın uzaklığı değişir. Küçük eşya sehpa üstünde, mobilya yerdedir. */
const POINT = { armL: [90, 94], armR: [-14, -8], legL: [6, 4], legR: [-6, -4] };
const BIG = new Set(['table', 'chair', 'desk', 'board', 'door', 'sofa', 'bed', 'wardrobe', 'fridge', 'oven']);
const HANG = new Set(['window', 'clock', 'picture', 'mirror']);
const WHO = { skin: 'a', hair: 'quiff', hairColor: '#5a3320', shirt: C.blue };
export function pointAt(name, { far = false, n = 1, who = WHO } = {}, label) {
  const big = BIG.has(name), hang = HANG.has(name), k = n > 1 ? .43 : .64, w = 200 * k, step = w * .94, total = step * (n - 1) + w;
  const x0 = far ? 374 - total : 118, y = big ? 194 - 190 * k : hang ? 26 : 132 - 192 * k;
  const stand = big || hang ? '' : `<rect x="${x0 + 2}" y="132" width="${total - 4}" height="14" rx="4" fill="${W.pale}" stroke="${C.ink}" stroke-width="3.500"/><path d="M${x0 + 16} 146v48M${x0 + total - 16} 146v48" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
  const gap = far ? `<path d="M128 84H${x0 - 22}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round"/><path d="M${x0 - 26} 73l15 11-15 11" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : '';
  return svg('0 0 380 204', `<path d="M6 197h368" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/><g transform="translate(-34 0)">${figureG(who, POINT)}</g>${gap}${stand}${Array.from({ length: n }, (_, i) => put(name, x0 + i * step, y, k)).join('')}`, label);
}

/* ---- Odalar ----
   Oda: duvar, zemin ve içindeki eşyalar [ad, x, y, ölçek]. Zemin çizgisi y=150; mobilyanın tabanı y + 190*ölçek. */
const at = (name, x, k, base = 184) => [name, x, base - 190 * k, k];
const ROOMS = {
  kitchen: { wall: '#fff4d1', items: [at('fridge', -28, .8), at('oven', 86, .52), at('table', 174, .43), ['window', 170, 22, .4]] },
  bathroom: { wall: '#d9f0f5', items: [at('tub', 10, .66), at('sink', 156, .56), ['mirror', 172, 10, .4]] },
  bedroom: { wall: '#e3eaff', items: [at('bed', 2, .72), at('wardrobe', 127, .74), ['picture', 40, 14, .34]] },
  living: { wall: '#ffe3ec', items: [at('sofa', 0, .64, 172), at('tv', 158, .5, 172), at('carpet', 92, .46, 198), ['picture', 34, 12, .34]] },
};
const roomG = (key, w = 260, h = 200) => { const R = Array.isArray(key) ? { wall: C.wash, items: key } : ROOMS[key]; return `<rect width="${w}" height="${h}" fill="${R.wall}"/><rect y="150" width="${w}" height="${h - 150}" fill="${W.pale}"/><path d="M0 150h${w}" stroke="${C.ink}" stroke-width="3"/>${R.items.map((i) => put(...i)).join('')}`; };
const framed = (inner, label) => svg('0 0 266 206', `<g transform="translate(3 3)">${inner}<rect width="260" height="200" rx="4" fill="none" stroke="${C.ink}" stroke-width="5"/></g>`, label);
/** Hazır oda (kitchen, bathroom, bedroom, living) ya da kendi eşya listen: [[ad, x, y, ölçek], …] */
export const room = (key, label) => framed(roomG(key), label);
export const item = at;

export const classroom = (label) => framed(roomG([['board', 66, 4, .66], ['clock', 206, 12, .22], ['window', 6, 14, .34], at('desk', 14, .42, 192), at('chair', 92, .36, 192), at('desk', 150, .42, 192), at('chair', 224, .36, 192)].slice(0, 6)), label);

const winS = (x, y, w, h, on) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${on ? C.sun : W.sky}" stroke="${C.ink}" stroke-width="4"/>`;
export const house = (label) => svg('0 0 260 200', `<path d="M4 193h252" stroke="${C.line}" stroke-width="5" stroke-linecap="round"/>${r(170, 26, 24, 50, W.dark, 2)}${r(48, 88, 164, 104, '#fff4d1', 2)}${p('M26 94L130 16l104 78Z', C.pink)}${r(110, 128, 40, 64, W.wood, 2)}${dot(141, 162)}${winS(66, 116, 32, 32)}${winS(164, 116, 32, 32)}${c(130, 64, 12, W.sky)}`, label);
/** Apartman: yalnızca bir daire renklidir; "flat" o dairedir. */
export const flat = (label) => svg('0 0 260 200', `<path d="M4 193h252" stroke="${C.line}" stroke-width="5" stroke-linecap="round"/>${r(58, 10, 144, 182, '#fff', 3)}${[0, 1, 2, 3].map((k) => { const y = 20 + k * 42; return (k === 1 ? `<rect x="60" y="${y - 6}" width="140" height="38" fill="${C.blue}"/>` : '') + [72, 116, 160].map((x) => k === 3 && x === 116 ? r(116, y, 28, 46, W.wood, 2) : winS(x, y, 28, 26, k === 1)).join(''); }).join('')}<path d="M10 68h30M30 57l13 11-13 11" ${L}/>`, label);
export const garden = (label) => svg('0 0 260 200', `<rect y="120" width="260" height="78" rx="4" fill="#bfe6cf"/>${[8, 44, 80, 116, 152, 188, 224].map((x) => p(`M${x} 76l14-13 14 13v66h-28Z`, '#fff')).join('')}${l('M2 96h256M2 124h256')}${put('tree', -8, 2, .92)}${put('flower', 132, 96, .5)}${put('flower', 174, 104, .48)}${put('flower', 212, 96, .5)}`, label);
export const balcony = (label) => svg('0 0 260 200', `<rect x="12" y="4" width="236" height="192" rx="4" fill="#ffe3ec" stroke="${C.ink}" stroke-width="5"/>${r(82, 20, 96, 130, W.sky, 2)}${l('M130 20v130')}${put('chair', 22, 74, .46)}${put('flower', 172, 70, .46)}${r(18, 156, 224, 18, W.grey, 3)}${l('M26 104h208')}${[34, 58, 82, 106, 130, 154, 178, 202, 226].map((x) => l(`M${x} 104v52`)).join('')}`, label);
const SOLO = { house, flat, garden, balcony, classroom };
/** Kelime kartı resmi: eşya, oda ya da yapı. */
export const pic = (name, label) => SOLO[name] ? SOLO[name](label) : ROOMS[name] ? room(name, label) : thing(name, label);

/** Ev kesiti: iki kat, dört oda, sağda bahçe. rooms: { tl, tr, bl, br } hazır oda adı ya da eşya listesi. */
export const houseCut = ({ tl = 'bedroom', tr = 'bathroom', bl = 'living', br = 'kitchen', out = true } = {}, label) => svg(`0 0 ${out ? 760 : 560} 520`, `
  <path d="M4 512h${out ? 752 : 552}" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/>
  ${p('M10 104L280 8 550 104Z', C.pink)}
  ${[[tl, 18, 104], [tr, 282, 104], [bl, 18, 308], [br, 282, 308]].map(([k, x, y]) => `<g transform="translate(${x} ${y})">${roomG(k)}</g><rect x="${x}" y="${y}" width="260" height="200" fill="none" stroke="${C.ink}" stroke-width="6"/>`).join('')}
  ${out ? put('tree', 560, 324, .98) + put('flower', 684, 424, .44) : ''}`, label);
