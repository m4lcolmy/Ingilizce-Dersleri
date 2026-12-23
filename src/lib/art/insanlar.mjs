// Aile ve dış görünüş çizimleri (Ders 6, 7, 20). Kadın kişiler burada da yalnızca isim etiketidir.
import { C, manG, svg, cat, figureG } from '../art.mjs';
import { cast as base } from '../../../lessons/01-am-is-are/lesson.mjs';

const K = C.ink, FONT = 'font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800"';

/** Dizideki erkekler. Ders 1'deki cast'i genişletir; şapkasız hâlleri saçın görünmesi içindir. */
export const people = {
  ...base,
  can: { ...base.can, hairColor: '#5b3520' },
  keremHair: { ...base.kerem, outfit: '' },
  orhan: { skin: 'b', hair: 'short', hairColor: '#8b8ea3', shirt: '#0a7a50' },
  halil: { skin: 'a', hair: 'buzz', hairColor: '#c3c6d6', beard: true, glasses: true, shirt: '#6b6f8f' },
  emir: { skin: 'a', hair: 'quiff', hairColor: '#2b2233', shirt: C.sun },
  kenji: { skin: 'a', hair: 'quiff', hairColor: '#17131f', shirt: '#d61f5c' },
};

/** Çocuk portresi: omuzlar dar, baş büyük. */
export const boyG = (o = people.emir) => `<g><path d="M46 200c0-32 20-46 54-46s54 14 54 46Z" fill="${o.shirt}"/><g transform="translate(-9 -6) scale(1.09)">${manG({ ...o, bust: false })}</g></g>`;
export const boy = (label, o) => svg('0 0 200 200', boyG(o), label);

/* ---- Aile ağacı ---- */
const WOMEN = { elif: 'Elif', ayse: 'Ayşe', zeynep: 'Zeynep', emine: 'Emine', defne: 'Defne' };
const NAMES = { ...WOMEN, murat: 'Murat', can: 'Can', ali: 'Ali', orhan: 'Orhan', halil: 'Halil', emir: 'Emir', kerem: 'Kerem' };
const bubble = `<path d="M2 0h42a9 9 0 0 1 9 9v18a9 9 0 0 1-9 9H26L12 49V36H2a9 9 0 0 1-9-9V9a9 9 0 0 1 9-9Z" fill="${C.sun}" stroke="${K}" stroke-width="2.500"/><circle cx="12" cy="18" r="3.600" fill="${K}"/><circle cx="23" cy="18" r="3.600" fill="${K}"/><circle cx="34" cy="18" r="3.600" fill="${K}"/>`;
/** who: kişi anahtarı ya da '' (boş kutu). on: anlatılan kişi (mavi çerçeve), me: konuşan, dim: soluk, name: altına isim yaz. */
const node = ({ x, y, who, on, me, dim, name, s = 84 }) => {
  const h = s / 2, w = WOMEN[who];
  const inner = !who ? '' : w
    ? `<path d="M${-h} ${-h + s * .27}v${-s * .27 + 12}a12 12 0 0 1 12-12h${s - 24}a12 12 0 0 1 12 12v${s * .27 - 12}Z" fill="${C.blue}"/><rect x="${-s * .1}" y="${-h + s * .09}" width="${s * .2}" height="${s * .08}" rx="${s * .04}" fill="#fff"/><text y="${s * .25}" text-anchor="middle" ${FONT} font-size="${s * (w.length > 5 ? .245 : .29)}" fill="${K}">${w}</text>`
    : `<svg x="${-h + 3}" y="${-h + 3}" width="${s - 6}" height="${s - 6}" viewBox="0 0 200 200">${who === 'emir' ? boyG() : manG(people[who])}</svg>`;
  return `<g transform="translate(${x} ${y})"${dim ? ' opacity=".3"' : ''}><rect x="${-h}" y="${-h}" width="${s}" height="${s}" rx="12" fill="${on ? C.wash : '#fff'}"/>${inner}<rect x="${-h}" y="${-h}" width="${s}" height="${s}" rx="12" fill="none" stroke="${on ? C.blue : who ? K : C.line}" stroke-width="${on ? 8 : 3.5}"/>${name && !w && who ? `<text y="${h + 25}" text-anchor="middle" ${FONT} font-size="24" fill="${K}">${NAMES[who]}</text>` : ''}${me ? `<g transform="translate(${h - 14} ${-h - 20})">${bubble}</g>` : ''}</g>`;
};
const wire = (d) => `<path d="${d}" fill="none" stroke="${C.line}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const rings = (x, y) => `<g fill="#fff" stroke="#c98a00" stroke-width="5"><circle cx="${x - 8}" cy="${y}" r="12"/><circle cx="${x + 8}" cy="${y}" r="12" fill="none"/></g>`;

const PARENTS = (a, b, sel) => [{ x: 66, y: 52, who: a }, { x: 194, y: 52, who: b }].map((n) => ({ ...n, s: 82, on: n.who === sel, dim: n.who !== sel }));
const mini = (sel) => {
  const child = wire('M107 52h46M130 52v62');
  switch (sel) {
    case 'father': case 'mother': return child + PARENTS('orhan', 'ayse', sel === 'father' ? 'orhan' : 'ayse').map(node).join('') + node({ x: 130, y: 154, who: 'can', me: 1, s: 82 });
    case 'brother': case 'sister': { const o = sel === 'brother' ? 'ali' : 'zeynep';
      return wire('M106 30h48M130 30v40M66 92V70h128v22') + PARENTS('orhan', 'ayse', '').map((n) => node({ ...n, y: 30, s: 48, x: n.x < 130 ? 82 : 178 })).join('') + node({ x: 66, y: 142, who: 'can', me: 1, s: 98 }) + node({ x: 194, y: 142, who: o, on: 1, s: 98 }); }
    case 'grandfather': case 'grandmother': return wire('M94 36h72M130 36v38M130 128v20') + ['halil', 'emine'].map((w, i) => node({ x: i ? 200 : 60, y: 40, who: w, s: 74, on: (sel === 'grandfather') === !i, dim: (sel === 'grandfather') === !!i })).join('') + node({ x: 130, y: 100, who: 'orhan', dim: 1, s: 52 }) + node({ x: 130, y: 168, who: 'can', me: 1, s: 60 });
    case 'husband': case 'wife': { const m = sel === 'husband';
      return wire('M110 106h40') + node({ x: 62, y: 106, who: m ? 'elif' : 'murat', me: 1, s: 98 }) + node({ x: 198, y: 106, who: m ? 'murat' : 'elif', on: 1, s: 98 }) + rings(130, 106); }
    case 'son': case 'daughter': { const s = sel === 'son';
      return wire('M106 50h48M130 50v38M66 104V88h128v16') + node({ x: 72, y: 50, who: 'murat', me: 1, s: 72 }) + node({ x: 188, y: 50, who: 'elif', dim: 1, s: 72 }) + node({ x: 66, y: 150, who: 'emir', on: s, dim: !s, s: 88 }) + node({ x: 194, y: 150, who: 'defne', on: !s, dim: s, s: 88 }); }
    case 'family': return wire('M106 50h48M130 50v38M66 104V88h128v16') + [['murat', 66, 50], ['elif', 194, 50], ['emir', 66, 150], ['defne', 194, 150]].map(([who, x, y]) => node({ x, y, who, on: 1, s: 84 })).join('');
    case 'parents': return wire('M107 60h46M130 60v80') + PARENTS('orhan', 'ayse', '').map((n) => node({ ...n, y: 60, s: 98, on: 1, dim: 0 })).join('') + node({ x: 130, y: 164, who: 'can', me: 1, s: 62 });
  }
};
/** Aile kelimesinin ağaçtaki yeri. Konuşan sarı balonlu, anlatılan kişi mavi çerçevelidir. */
export const kin = (word, label) => svg(word === 'baby' || word === 'child' ? '0 0 260 200' : '0 -10 260 212', word === 'baby' ? pram : word === 'child' ? bigSmall : mini(word), label);

const pram = `<path d="M40 104h148c0 40-26 58-74 58s-74-18-74-58Z" fill="${C.blue}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M114 104V34c-44 0-74 28-74 70Z" fill="#7fb0ff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M114 104 62 54M114 104 84 40" stroke="${K}" stroke-width="4"/><path d="M188 104l26-34h16" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 158l-8 14M144 158l8 14" stroke="${K}" stroke-width="6"/><circle cx="74" cy="178" r="17" fill="#fff" stroke="${K}" stroke-width="6"/><circle cx="154" cy="178" r="17" fill="#fff" stroke="${K}" stroke-width="6"/>
  <g transform="translate(206 128) rotate(12)"><rect x="-15" y="4" width="30" height="56" rx="8" fill="#fff" stroke="${K}" stroke-width="4.500"/><path d="M-13 28h26v24a6 6 0 0 1-6 6H-7a6 6 0 0 1-6-6Z" fill="${C.wash}"/><path d="M-15 4h30v-9h-30Z" fill="${C.sun}" stroke="${K}" stroke-width="4"/><path d="M-9-5c0-8 5-7 5-14a4 4 0 0 1 8 0c0 7 5 6 5 14Z" fill="#e8a27c" stroke="${K}" stroke-width="3.500"/></g>`;
const bigSmall = `<g opacity=".25"><svg x="0" y="0" width="170" height="200" viewBox="15 0 170 200">${manG({ skin: 'a', hair: 'short', shirt: '#6b6f8f', beard: true })}</svg></g><svg x="136" y="76" width="124" height="124" viewBox="0 0 200 200">${boyG()}</svg>`;

/** Büyük ağaçlar: can, murat ya da boş (öğrencinin ailesi). */
export const tree = (which, label) => {
  const N = (x, y, who, o = {}) => node({ x, y, who, s: 112, name: 1, ...o });
  if (which === 'murat') return svg('0 0 440 360', wire('M166 66h108M220 66v102M110 206v-38h220v38') + N(110, 66, 'murat') + N(330, 66, 'elif') + rings(220, 66) + N(110, 262, 'emir') + N(330, 262, 'defne'), label);
  const rows = which === 'can' ? ['halil', 'emine', 'orhan', 'ayse', 'ali', 'can', 'zeynep'] : ['', '', '', '', '', '', ''];
  const [a, b, c, d, e, f, g] = rows, pos = [[170, 60, a], [350, 60, b], [260, 224, c], [440, 224, d], [170, 392, e], [350, 392, f], [530, 392, g]];
  return svg('100 0 500 480', wire('M226 60h68M260 60v108M316 224h68M350 224v98M170 336v-14h360v14M350 322v14') + pos.map(([x, y, w], i) => N(x, y, w, { me: !which && i === 5 })).join(''), label);
};
/** Çerçeveli aile resmi: Murat'ın cebindeki resim. */
export const familyPicture = (label) => svg('0 0 200 200', `<rect x="8" y="22" width="184" height="156" rx="8" fill="#a86a32" stroke="${K}" stroke-width="5"/><rect x="24" y="38" width="152" height="124" fill="#fff" stroke="${K}" stroke-width="3"/>` + [['murat', 62, 69], ['elif', 138, 69], ['emir', 62, 131], ['defne', 138, 131]].map(([who, x, y]) => node({ who, x, y, s: 54 })).join(''), label);
/** İki kişi yan yana: soldaki sahibi ya da konuşan. */
export const pair = (a, b, label) => svg('0 0 260 200', node({ x: 66, y: 100, who: a, s: 116 }) + node({ x: 194, y: 100, who: b, s: 116 }), label);

/* ---- Eşyalar: 100x100 ---- */
const ST = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const chair = (x, k = 1) => `<g transform="translate(${x} 0) scale(${k})"><path d="M14 8v84M14 54h38v38M14 72h38" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 10h9v36h-9ZM12 48h42v9H12Z" fill="#e39a3b" ${ST}/></g>`;
const THING = {
  umbrella: `<path d="M50 14v64a9 9 0 0 1-18 0" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M8 54a42 42 0 0 1 84 0q-10-9-21 0-11-9-21 0-11-9-21 0-11-9-21 0Z" fill="${C.blue}" ${ST}/><path d="M50 12v-6" ${ST}/>`,
  books: `<rect x="12" y="62" width="76" height="22" rx="4" fill="${C.blue}" ${ST}/><path d="M26 62v22M78 68h-40" ${ST}/><rect x="20" y="38" width="66" height="22" rx="4" fill="${C.sun}" ${ST}/><path d="M34 38v22" ${ST}/><rect x="14" y="14" width="66" height="22" rx="4" fill="#0a7a50" ${ST}/><path d="M28 14v22" ${ST}/>`,
  book: `<path d="M20 12h56a6 6 0 0 1 6 6v64H26a8 8 0 0 1-8-8V14Z" fill="${C.blue}" ${ST}/><path d="M82 82H26a7 7 0 0 1 0-14h56Z" fill="#fff" ${ST}/><path d="M36 28h30M36 42h20" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  clock: `<circle cx="50" cy="50" r="41" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M50 24v26l17 11" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 14v5M50 81v5M14 50h5M81 50h5" ${ST}/>`,
  chairs: chair(2, .92) + chair(50, .92),
  bag: `<path d="M34 30c0-26 32-26 32 0" fill="none" stroke="${K}" stroke-width="7"/><rect x="12" y="28" width="76" height="60" rx="12" fill="#e39a3b" ${ST}/><path d="M12 50h76" ${ST}/><rect x="42" y="44" width="16" height="14" rx="3" fill="${C.sun}" ${ST}/>`,
  phone: `<rect x="27" y="6" width="46" height="88" rx="9" fill="${K}"/><rect x="32" y="16" width="36" height="64" rx="2" fill="${C.wash}"/><rect x="37" y="24" width="26" height="6" rx="3" fill="${C.blue}"/><rect x="37" y="36" width="18" height="6" rx="3" fill="${C.sun}"/><circle cx="50" cy="87" r="3" fill="#fff"/>`,
  computer: `<rect x="14" y="16" width="72" height="50" rx="5" fill="${K}"/><rect x="20" y="22" width="60" height="38" fill="#7fb0ff"/><path d="M6 80l8-14h72l8 14Z" fill="#c6c8d6" ${ST}/>`,
  key: `<circle cx="28" cy="50" r="19" fill="${C.sun}" ${ST}/><circle cx="24" cy="50" r="6" fill="#fff" ${ST}/><path d="M46 44h48v18H82V56h-8v10H62V56H46Z" fill="${C.sun}" ${ST}/>`,
};
export const thing = (k, label) => svg('0 0 100 100', THING[k], label);
/** Kişi ve eşyası. who: erkek anahtarı, 'elif' gibi etiket, 'pamuk' ya da 'they'. */
export const owns = (who, item, label) => svg('0 0 260 200', `${who === 'pamuk' ? `<svg x="0" y="10" width="170" height="185" viewBox="20 5 160 190">${pamukG}</svg>` : who === 'they' ? `<svg x="0" y="50" width="180" height="150" viewBox="16 0 288 200" preserveAspectRatio="xMidYMax meet"><g transform="translate(-14 0)">${manG({ ...people.can, outfit: '' })}</g><g transform="translate(134 0)">${manG({ ...people.orhan })}</g></svg>` : WOMEN[who] ? node({ x: 82, y: 106, who, s: 136 }) : `<svg x="0" y="10" width="180" height="190" viewBox="10 0 180 200">${manG(people[who])}</svg>`}<svg x="172" y="92" width="86" height="100" viewBox="0 0 100 100">${THING[item]}</svg>`, label);

/* ---- Yüz ve saç ---- */
const CURLY = 'M58 90c-10-8-10-20-3-26-4-12 6-22 15-22 4-12 18-16 28-11 10-7 26-2 30 9 12 0 20 11 15 22 7 7 6 20-3 28-1-12-5-20-11-26-16 5-42 5-58 0-8 6-12 14-13 26Z';
const QUIFF = 'M58 88C48 50 62 38 72 34c10-14 44-18 60 0 14 8 16 28 10 54-3-12-7-20-13-26-22 4-38 0-50-8-10 8-18 18-21 34Z';
const faded = (o = {}) => `<g opacity=".28">${manG({ skin: 'a', hair: null, hairColor: K, shirt: '#6b6f8f', ...o })}</g>`;
const LONG = (col) => `<path d="M100 24c-42 0-54 28-52 62 0 34-4 58-12 78 14 12 34 12 44 4h40c10 8 30 8 44-4-8-20-12-44-12-78 2-34-10-62-52-62Z" fill="${col}"/>`;
const longMan = (o = {}) => `${LONG(o.hairColor || '#5b3520')}${manG({ skin: 'a', hair: 'quiff', hairColor: '#5b3520', beard: true, shirt: C.blue, ...o })}`;
const eyeG = (iris) => `<path d="M34 46q66-34 132 0" fill="none" stroke="#5b3520" stroke-width="13" stroke-linecap="round"/><path d="M14 112q86-78 172 0-86 72-172 0Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><circle cx="100" cy="108" r="35" fill="${iris}" stroke="${K}" stroke-width="5"/><circle cx="100" cy="108" r="15" fill="${K}"/><circle cx="112" cy="96" r="7" fill="#fff"/>`;
const LOOK = {
  hair: () => faded() + `<path d="${QUIFF}" fill="#5b3520"/>`,
  curly: () => faded() + `<path d="${CURLY}" fill="#5b3520"/><g fill="none" stroke="#a5734f" stroke-width="3.500" stroke-linecap="round"><path d="M70 58a7 7 0 1 1 7 6M92 46a7 7 0 1 1 7 6M116 50a7 7 0 1 1 7 6M132 68a6 6 0 1 1 6 5M56 78a5 5 0 1 1 5 5"/></g>`,
  blonde: () => faded() + `<path d="${QUIFF}" fill="#f0c04a"/>`,
  beard: () => faded({ hair: 'buzz' }) + `<path fill-rule="evenodd" d="M61 92c0 36 14 54 39 54s39-18 39-54c-3 12-9 15-17 13q-22-7-44 0c-8 2-14-1-17-13ZM84 111q16 5 32 0v8q-16 8-32 0Z" fill="#5b3520"/>`,
  moustache: () => faded({ hair: 'buzz' }) + `<path d="M100 104c-10-6-24-2-29 9 11 4 22 2 29-3 7 5 18 7 29 3-5-11-19-15-29-9Z" fill="#5b3520"/>`,
};
/** Dış görünüş resmi: anlatılan parça renkli, gerisi soluk. eye ve nose yakın çizimdir. */
export const look = (k, label) => {
  if (k === 'eye') return svg('0 0 200 200', eyeG('#8a5a2b'), label);
  if (k === 'blueEye') return svg('0 0 200 200', eyeG('#3f8fff'), label);
  if (k === 'greenEye') return svg('0 0 200 200', eyeG('#19a463'), label);
  if (k === 'nose') return svg('0 0 200 200', `<circle cx="100" cy="100" r="92" fill="#f2c6a0"/><path d="M84 28c0 46-34 74-32 102 2 22 28 24 48 20 20 4 46 2 48-20 2-28-32-56-32-102" fill="#e8b48c" stroke="${K}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="80" cy="137" rx="10" ry="6" fill="${K}"/><ellipse cx="120" cy="137" rx="10" ry="6" fill="${K}"/>`, label);
  if (k === 'glasses') return svg('0 0 200 200', `<g fill="${C.wash}" stroke="${K}" stroke-width="10"><circle cx="54" cy="104" r="36"/><circle cx="146" cy="104" r="36"/></g><path d="M90 98q10-10 20 0M18 96 6 74M182 96l12-22" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M40 96l14-14M132 96l14-14" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`, label);
  if (k === 'long') return svg('0 0 260 200', `<svg x="0" y="0" width="170" height="200" viewBox="22 10 156 190">${longMan()}</svg><g opacity=".22"><svg x="160" y="82" width="100" height="118" viewBox="22 10 156 190">${manG({ skin: 'a', hair: 'buzz', beard: true, hairColor: '#5b3520' })}</svg></g>`, label);
  return svg('38 14 124 134', LOOK[k](), label);
};
export const longHaired = (label, o) => svg('0 0 200 200', longMan(o), label);
/** Renk örneği: fırça ve boya. */
export const swatch = (color, label) => svg('0 0 200 200', `<path d="M36 74c10-40 62-54 96-36 40 4 56 44 42 74 4 40-42 62-74 50-42 10-74-22-68-52-8-14-4-28 4-36Z" fill="${color}" stroke="${K}" stroke-width="5"/><g transform="translate(118 108) rotate(-38)"><rect x="-8" y="-6" width="16" height="16" fill="#c6c8d6" stroke="${K}" stroke-width="4"/><path d="M-8 10h16c0 16-4 20-8 28-4-8-8-12-8-28Z" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M-6-6-4-92h8l2 86Z" fill="${C.sun}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`, label);

/* ---- Kediler ---- */
const eyes = (g, iris) => g.replace(/<circle cx="(80|120)" cy="74" r="6" fill="#1c1b4a"\/>/g, `<circle cx="$1" cy="74" r="13" fill="${iris}" stroke="${K}" stroke-width="3"/><ellipse cx="$1" cy="74" rx="4" ry="9" fill="${K}"/>`);
const catInner = cat('').replace(/^<svg[^>]*>|<\/svg>$/g, '');
const pamukG = eyes(catInner, '#35c07f');
export const pamuk = (label) => svg('0 0 200 200', pamukG, label);
export const greyCat = (label) => svg('0 0 200 200', eyes(catInner, '#4a9bff').replace('#e39a3b', '#8b8ea3').replace('#f0ad52', '#b3b6c8'), label);
/** Hasan'ın çantasındaki Pamuk. */
export const catInBag = (label) => svg('0 0 200 200', `<g transform="translate(24 -6) scale(.76)">${pamukG}</g><path d="M46 104c-26-54 134-54 108 0" fill="none" stroke="${K}" stroke-width="0"/><rect x="22" y="96" width="156" height="94" rx="16" fill="#a86a32" stroke="${K}" stroke-width="5"/><path d="M22 128h156" stroke="${K}" stroke-width="5"/><rect x="86" y="118" width="28" height="22" rx="4" fill="${C.sun}" stroke="${K}" stroke-width="4"/>`, label);

/* ---- Genel tekrar ---- */
const heart = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 26C-34 4-30-26-12-26-4-26 0-18 0-14c0-4 4-12 12-12 18 0 22 30-12 52Z" fill="${C.pink}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
const bookAt = (x, k, dim) => `<g transform="translate(${x} ${190 - 100 * k}) scale(${k})"${dim ? ' opacity=".25"' : ''}>${THING.book}</g>`;
const openBook = (y = 0) => `<g transform="translate(0 ${y})"><path d="M130 116c-26-18-66-20-106-12v74c40-8 80-6 106 12 26-18 66-20 106-12v-74c-40-8-80-6-106 12Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M130 116v74M44 126q36-5 66 6M44 146q36-5 66 6M216 126q-36-5-66 6M216 146q-36-5-66 6" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/></g>`;
const sun = (x, y, r = 22) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${C.sun}" stroke="${K}" stroke-width="4"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<path d="M0 ${-r - 8}v-10" transform="rotate(${d})" stroke="#f07800" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
const SCENE = {
  favourite: () => `${bookAt(0, .62, 1)}${bookAt(198, .62, 1)}${bookAt(68, 1.24)}${heart(190, 48, 1.05)}`,
  learn: () => `<svg x="4" y="24" width="176" height="176" viewBox="0 0 200 200">${manG({ ...people.can, mood: 'happy', outfit: '' })}</svg><g transform="translate(206 52)"><circle r="31" fill="${C.sun}" stroke="${K}" stroke-width="5"/><path d="M-13 28h26v14a6 6 0 0 1-6 6H-7a6 6 0 0 1-6-6Z" fill="#c6c8d6" stroke="${K}" stroke-width="4"/><path d="M-10 0l6 10 8-14 6 8" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-44-22l-10-6M44-22l10-6M0-44v-6" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(104 120) scale(.78)">${THING.book}</g>`,
  story: () => `<path d="M76 108V62h14V48h12v14h18V34h20v28h18V48h12v14h14v46" fill="#7fb0ff" stroke="${K}" stroke-width="4.500" stroke-linejoin="round"/><path d="M118 108V88a12 12 0 0 1 24 0v20" fill="${K}"/><path d="M130 34V12l20 8-20 8" fill="${C.pink}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M216 26a22 22 0 1 0 14 38 26 26 0 0 1-14-38Z" fill="${C.sun}" stroke="${K}" stroke-width="4"/><path d="M42 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="${C.sun}" stroke="${K}" stroke-width="3"/>${openBook()}`,
  beach: () => `<rect width="260" height="96" fill="#dff0ff"/><path d="M0 84h260v44H0Z" fill="#3f9bff"/><path d="M14 100q10-8 20 0t20 0M108 104q10-8 20 0t20 0M192 98q10-8 20 0t20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M0 128q130-24 260 0v72H0Z" fill="#ffe3a1"/>${sun(214, 38)}<path d="M92 56l22 124" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M26 92c6-46 104-70 130-22q-14-2-20 8-14-8-24 4-14-8-24 4-14-6-22 6-14-8-40 0Z" fill="${C.pink}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M134 172h84l18-30" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M150 172v16M206 172v16" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`,
  writing: () => `<svg x="30" y="0" width="200" height="200" viewBox="0 0 200 200">${figureG({ ...people.can, outfit: '' }, 'read', { back: () => `<path d="M58 142h52M64 142v50M104 142v50" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`, props: (p) => `<g transform="translate(${p.handL[0] + 8} ${p.handL[1] - 4}) rotate(-14)"><rect x="-18" y="-6" width="44" height="32" rx="3" fill="${C.sun}" stroke="${K}" stroke-width="3.500"/><path d="M-10 4h26M-10 13h18" stroke="${K}" stroke-width="3" stroke-linecap="round"/></g><path d="M${p.handR[0] + 16} ${p.handR[1] - 22}l-12 22" stroke="${C.pink}" stroke-width="6" stroke-linecap="round"/>` })}</svg>`,
  question: () => `<svg x="-14" y="6" width="194" height="194" viewBox="0 0 200 200">${figureG({ skin: 'c', hair: 'short', hairColor: '#17131f', shirt: '#0a7a50' }, 'wave', {})}</svg><g transform="translate(196 70)"><path d="M-46-54h92a12 12 0 0 1 12 12v64a12 12 0 0 1-12 12h-54l-34 26 6-26h-4a12 12 0 0 1-12-12v-64a12 12 0 0 1 12-12Z" fill="${C.sun}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><text y="18" text-anchor="middle" ${FONT} font-size="78" fill="${K}">?</text></g>`,
  football: () => `<svg x="20" y="0" width="200" height="200" viewBox="0 0 200 200">${figureG({ ...people.can, outfit: '' }, 'kick', { props: (p) => `<g transform="translate(${p.footL[0] + 26} ${p.footL[1] - 4})"><circle r="16" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M0-7 7-2 4 6h-8L-7-2Z" fill="${K}"/></g>` })}</svg>`,
  home: () => `<path d="M30 100 130 24l100 76" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 92 130 32l80 60v96H50Z" fill="#ffe3a1" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="112" y="126" width="38" height="62" fill="${C.blue}" stroke="${K}" stroke-width="5"/><circle cx="141" cy="158" r="3.500" fill="${C.sun}"/><path d="M64 112h34v32H64ZM164 112h34v32h-34ZM81 112v32M181 112v32" fill="#dff0ff" stroke="${K}" stroke-width="4"/>`,
  city: () => `<path d="M8 190h244" stroke="${K}" stroke-width="6" stroke-linecap="round"/><rect x="18" y="56" width="64" height="134" fill="#7fb0ff" stroke="${K}" stroke-width="5"/><path d="M32 74h14M54 74h14M32 98h14M54 98h14M32 122h14M54 122h14" stroke="#fff" stroke-width="12"/><rect x="92" y="98" width="78" height="92" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M118 70h26v24h24v26h-24v24h-26v-24H94V94h24Z" transform="translate(65.500 55) scale(.5)" fill="${C.pink}"/><rect x="118" y="152" width="26" height="38" fill="${C.wash}" stroke="${K}" stroke-width="4"/><rect x="180" y="76" width="62" height="114" fill="#ffe3a1" stroke="${K}" stroke-width="5"/><path d="M174 76h74l-10-18h-54Z" fill="${C.sun}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M194 98h12M216 98h12M194 122h12M216 122h12" stroke="${K}" stroke-width="10"/><rect x="200" y="150" width="22" height="40" fill="${C.blue}" stroke="${K}" stroke-width="4"/>`,
  food: () => `<ellipse cx="130" cy="164" rx="116" ry="26" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="74" cy="126" r="34" fill="#e0402f" stroke="${K}" stroke-width="5"/><path d="M74 94l-14-8M74 94l14-8M74 94V80" stroke="#0a7a50" stroke-width="7" stroke-linecap="round"/><path d="M118 156V84q0-10 8-16V44h24v24q8 6 8 16v72Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M121 100h34v53h-34Z" fill="${C.wash}"/><path d="M124 34h28v14h-28Z" fill="${C.blue}" stroke="${K}" stroke-width="4"/><path d="M170 154c-4-40 6-58 36-58s40 18 36 58Z" fill="#e39a3b" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M188 116l10 12M206 112l10 14" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
  day: () => `<g transform="translate(6 40) scale(1.400)">${THING.clock}</g>${sun(202, 54)}<path d="M212 118a34 34 0 1 0 22 58 40 40 0 0 1-22-58Z" fill="#7fb0ff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`,
};
export const scene = (k, label) => svg('0 0 260 200', SCENE[k](), label);
/** Ne yapıyor? Isınma resimleri. */
export const doing = (k, label) => svg('0 0 200 200', {
  run: () => figureG(people.ali, 'run'),
  sleep: () => figureG({ ...people.keremHair, mood: 'tired' }, 'lie', { back: () => `<path d="M14 158h176v14H14Z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M14 122v70M190 150v42" stroke="${K}" stroke-width="8" stroke-linecap="round"/><rect x="22" y="138" width="46" height="20" rx="9" fill="${C.wash}" stroke="${K}" stroke-width="4"/>` }),
  guitar: () => figureG({ ...people.murat, outfit: '' }, 'work', { props: (p) => `<g transform="translate(${(p.hip[0] + 12)} ${p.hip[1] - 10}) rotate(-24)"><path d="M10-5h62v9H10Z" fill="#a86a32" stroke="${K}" stroke-width="3"/><path d="M-26 0c0-20 24-16 28-8 8-6 20 0 20 8s-12 14-20 8c-4 8-28 12-28-8Z" fill="#e39a3b" stroke="${K}" stroke-width="4"/><circle cx="0" cy="0" r="6" fill="${K}"/></g>` }),
}[k](), label);
