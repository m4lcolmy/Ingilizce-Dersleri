// "Assalamualaikum Iman" derslerinin kişileri. Çizgi filmden kopya değildir; projenin düz çizim diliyle sade çizimlerdir.
// Ruh hâlleri: neutral, happy, sad, excited.
import { C, svg, manG } from '../art.mjs';

const K = `stroke="${C.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const ln = (d, w = 5, c = C.ink) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const at = (x, y, k, g) => `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
const eye = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}"/>`;

/** Göz, kaş ve ağız. (x, y) yüzün ortası; k ölçek. Ağzı olmayan kuş için mouth=false. */
const face = (mood, x, y, k = 1, mouth = true) => {
  const m = {
    happy: [eye(-18, 0) + eye(18, 0) + ln('M-26-14q8-7 16-1M10-15q8-6 16 1', 4.5), `<path d="M-18 16q18 6 36 0-3 20-18 20t-18-20Z" fill="#fff" ${K}/>`],
    sad: [eye(-18, 2) + eye(18, 2) + ln('M-28-8q8-3 15-9M13-17q7 6 15 9', 4.5) + '<path d="M26 10c5 7 6 10 6 13a6 6 0 0 1-12 0c0-3 1-6 6-13Z" fill="#6fa3ff"/>', ln('M-14 30q14-13 28 0')],
    excited: [`${eye(-18, 0, 7.5)}${eye(18, 0, 7.5)}<circle cx="-15.500" cy="-3" r="2.500" fill="#fff"/><circle cx="20.500" cy="-3" r="2.500" fill="#fff"/>` + ln('M-28-19q10-8 18-3M10-22q8-5 18 3', 4.5), `<path d="M-22 14q22 7 44 0-2 28-22 28t-22-28Z" fill="${C.pink}" ${K}/>`],
    neutral: [eye(-18, 0) + eye(18, 0) + ln('M-26-13q8-4 16-1M10-14q8-3 16 1', 4.5), ln('M-13 24q13 7 26 0')],
  }[mood];
  return at(x, y, k, m[0] + (mouth ? m[1] : ''));
};
/* Heyecan: başın iki yanında kısa çizgiler */
const sign = (mood) => mood === 'excited' ? ln('M22 44 8 32M30 22 22 6M178 44l14-12M170 22l8-16', 6, C.pink) : '';

const boyG = (mood) => `<path d="M34 200c0-36 26-48 66-48s66 12 66 48Z" fill="#fff" ${K}/><path d="M82 152h36v48H82Z" fill="#e0342f"/><path d="M84 128h32v26q-16 12-32 0Z" fill="#e0ab80"/>
  <circle cx="54" cy="100" r="10" fill="#e0ab80"/><circle cx="146" cy="100" r="10" fill="#e0ab80"/><rect x="54" y="42" width="92" height="98" rx="42" fill="#f2c6a0"/>
  <path d="M54 92V70h92v22q-6-14-14-16H68q-8 2-14 16Z" fill="#2b1a14"/><path d="M50 70c0-34 22-46 50-46s50 12 50 46q-50-14-100 0Z" fill="#e0342f" ${K}/><circle cx="100" cy="22" r="8" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>${face(mood, 100, 98, .92)}${sign(mood)}`;

const birdG = (mood) => `<path d="M46 118C14 104 10 142 22 162q20 0 34-20ZM154 118c32-14 36 24 24 44q-20 0-34-20Z" fill="${C.sun}" ${K}/><path d="M84 178v14M116 178v14M74 194h20M106 194h20" ${K} fill="none"/>
  <ellipse cx="100" cy="132" rx="54" ry="50" fill="#3f7df0" ${K}/><circle cx="100" cy="72" r="48" fill="${C.sun}" ${K}/><path d="M92 26q-4-16 8-18-2 10 12 8-10 2-8 10Z" fill="${C.sun}" ${K}/>
  ${face(mood, 100, 66, .92, false)}${mood === 'sad' ? `<path d="M80 96q20-22 40 0-20-7-40 0Z" fill="#f07800" ${K}/>` : `<path d="M78 84q22-10 44 0-6 20-22 20T78 84Z" fill="#f07800" ${K}/>${ln('M82 90q18 7 36 0', 4)}`}${sign(mood)}`;

/* Vizör koyu olduğu için yüz açık renkle çizilir */
const wuduG = (mood) => `${ln('M44 112 22 140M156 112l22 28', 13, '#fff')}${ln('M44 112 22 140M156 112l22 28', 3)}<rect x="70" y="170" width="22" height="24" rx="8" fill="#fff" ${K}/><rect x="108" y="170" width="22" height="24" rx="8" fill="#fff" ${K}/>
  <path d="M44 74q0-56 56-56t56 56v82q0 20-20 20H64q-20 0-20-20Z" fill="#12a860" ${K}/><path d="M74 128h52v26q0 12-12 12H86q-12 0-12-12Z" fill="#fff" ${K}/><rect x="52" y="50" width="96" height="62" rx="26" fill="${C.ink}"/>
  <g>${face(mood, 100, 74, .8).replaceAll(C.ink, '#d8f3e2')}</g>${sign(mood)}`;

const tabletG = (mood) => `${ln('M52 116 28 138M148 116l24 22M80 176v16M120 176v16', 7)}<rect x="50" y="34" width="100" height="144" rx="14" fill="${C.ink}"/><rect x="60" y="46" width="80" height="118" rx="5" fill="#8fdcff"/>
  <path d="M66 34q0-24 34-24t34 24Z" fill="#3a3966" ${K}/><path d="M52 35h96" ${K}/>${face(mood, 100, 92, .9)}<path d="M68 142h16v14H68ZM92 142h16v14H92ZM116 142h16v14h-16Z" fill="${C.blue}"/>${sign(mood)}`;

const G = { iman: boyG, bird: birdG, wudu: wuduG, tablet: tabletG };
/** Tek kişi. who: iman | bird | wudu | tablet */
export const toon = (who, mood = 'neutral', label) => svg('0 0 206 200', G[who](mood), label);
/** Yan yana birkaç kişi: toons([['iman','happy'],['wudu','sad']]) */
export const toons = (list, label) => svg(`0 0 ${list.length * 196 + 6} 200`, list.map(([w, m = 'neutral'], i) => `<g transform="translate(${i * 196} 0)">${G[w](m)}</g>`).join(''), label);

const robotG = `<path d="M100 34V16" ${K}/><circle cx="100" cy="13" r="7" fill="${C.pink}" ${K}/><rect x="58" y="34" width="84" height="58" rx="12" fill="#c6c8d6" ${K}/><circle cx="82" cy="60" r="9" fill="#fff" ${K}/><circle cx="118" cy="60" r="9" fill="#fff" ${K}/>${ln('M84 80h32')}
  <rect x="50" y="98" width="100" height="62" rx="10" fill="${C.sun}" ${K}/><rect x="80" y="112" width="40" height="24" rx="4" fill="#fff" ${K}/>${ln('M50 110 26 134M150 110l24 24', 9)}<rect x="64" y="160" width="26" height="32" rx="6" fill="#c6c8d6" ${K}/><rect x="110" y="160" width="26" height="32" rx="6" fill="#c6c8d6" ${K}/>`;
const starG = `<path d="M0-22 6-6 22 0 6 6 0 22-6 6-22 0-6-6Z" fill="${C.sun}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;
export const robot = (label) => svg('0 0 200 200', robotG, label);
/** new: kutusundan yeni çıkan robot */
export const newRobot = (label) => svg('0 0 200 200', at(28, -4, .72, robotG) + `<path d="M34 104h132v88H34Z" fill="${C.pink}" ${K}/><path d="M34 104 14 84M166 104l20-20" ${K}/><path d="M92 104h16v88H92Z" fill="${C.sun}"/>`, label);
/** amazing: yıldızlar arasında robot */
export const amazingRobot = (label) => svg('0 0 200 200', at(30, 34, .7, robotG) + at(28, 40, 1.1, starG) + at(172, 40, 1.1, starG) + at(24, 126, .7, starG) + at(178, 126, .7, starG) + at(140, 16, .6, starG), label);
/** kind: robotunu arkadaşına uzatan çocuk */
export const kindBoy = (label) => svg('0 0 330 200', `<g>${boyG('happy')}</g><g transform="translate(150 0)">${tabletG('happy')}</g>` + at(122, 108, .46, robotG), label);
export const train = (label) => svg('0 0 200 200', `<path d="M6 184h188" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/><path d="M112 58h66v96h-66Z" fill="${C.blue}" ${K}/><rect x="126" y="74" width="38" height="32" rx="4" fill="#fff" ${K}/><path d="M104 58h82" ${K}/><path d="M26 98h86v56H26Z" fill="${C.pink}" ${K}/><path d="M44 98V66h22v32" fill="${C.sun}" ${K}/><path d="M26 154 10 170h20" fill="${C.sun}" ${K}/>${[50, 92, 146].map((x) => `<circle cx="${x}" cy="162" r="18" fill="#fff" ${K}/><circle cx="${x}" cy="162" r="4" fill="${C.ink}"/>`).join('')}<g fill="#dfe3f5"><circle cx="56" cy="44" r="11"/><circle cx="76" cy="24" r="15"/></g>`, label);
/** toy: üç oyuncak bir arada */
export const toys = (label) => svg('0 0 200 200', at(-4, 0, .56, robotG) + `<circle cx="152" cy="62" r="38" fill="${C.pink}" ${K}/><path d="M116 52q36 22 72 0" ${K} fill="none" stroke="#fff"/>` + `<rect x="22" y="126" width="56" height="60" rx="5" fill="${C.sun}" ${K}/><rect x="82" y="126" width="56" height="60" rx="5" fill="${C.blue}" ${K}/><path d="M142 186l28-58 28 58Z" fill="#12a860" ${K}/>`, label);

/* ---- Dondurma günü (4. bölüm) ve soru kelimeleri ---- */
const FLAVOR = { chocolate: '#7a4526', vanilla: '#fff0b8', strawberry: '#ff8fb3' };
const coneG = (c = FLAVOR.strawberry) => `<path d="M-30 6h60L0 92Z" fill="#e39a3b" ${K}/>${ln('M-19 34 8 70M19 34-8 70', 3.5, '#a86a32')}<path d="M-38 8a38 40 0 1 1 76 0q-10 14-19 0-9 16-19 0-10 16-19 0-9 14-19 0Z" fill="${c}" ${K}/>`;
const bubble = (inner) => `<path d="M132 14h56q10 0 10 10v36q0 10-10 10h-30l-18 18 2-18h-10q-10 0-10-10V24q0-10 10-10Z" fill="#fff" ${K}/>${inner}`;
const txt = (t, x, y, size, c = C.ink) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="${size}" fill="${c}">${t}</text>`;
export const plane = (label) => svg('0 0 200 200', `<path d="M20 78l26 6 22 30h96q26 0 26 16t-26 18H70q-26 0-34-24Z" fill="${C.sun}" ${K}/><path d="M96 126h44l-34 56H84Z" fill="${C.blue}" ${K}/><path d="M108 112l-22-40h20l36 40Z" fill="${C.blue}" ${K}/><path d="M152 118h16q12 2 14 10h-30Z" fill="#fff" ${K}/>${ln('M14 40h36M150 44h34M62 26h22', 6, C.line)}`, label);
/** İki top ve sos: tat rengiyle dondurma */
export const cone = (flavor, label) => svg('0 0 200 200', at(100, 82, 1.25, coneG(FLAVOR[flavor])) + (flavor === 'strawberry' ? `<path d="M150 118q26-14 36 6 2 30-26 46-26-20-24-46 6-10 14-6Z" fill="#e0342f" ${K}/>${ln('M148 116l12-12 12 10', 7, '#12a860')}${[[154, 134], [170, 132], [162, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#fff"/>`).join('')}` : flavor === 'chocolate' ? `<g transform="translate(140 118) rotate(10)"><rect width="46" height="58" rx="4" fill="#7a4526" ${K}/>${ln('M23 2v54M2 20h42M2 38h42', 4)}</g>` : `<g transform="translate(162 146)">${[0, 72, 144, 216, 288].map((d) => `<ellipse cy="-17" rx="10" ry="16" transform="rotate(${d})" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`).join('')}<circle r="8" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/></g>`), label);
export const iceCream = (label) => svg('0 0 200 200', at(58, 88, .95, coneG(FLAVOR.chocolate)) + at(142, 88, .95, coneG(FLAVOR.vanilla)) + at(100, 78, 1.15, coneG(FLAVOR.strawberry)), label);
export const van = (label) => svg('0 0 240 200', `<path d="M4 186h232" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/><path d="M16 72h148l44 42q12 6 12 20v34H16Z" fill="#fff" ${K}/><path d="M16 138h204v30H16Z" fill="${C.pink}" ${K}/><path d="M160 84h12l28 30h-40Z" fill="#8fdcff" ${K}/><rect x="36" y="88" width="92" height="40" rx="4" fill="#8fdcff" ${K}/><path d="M28 72h108v14q-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0Z" fill="${C.sun}" ${K}/>${at(82, 34, .42, coneG())}${[60, 178].map((x) => `<circle cx="${x}" cy="170" r="20" fill="${C.ink}"/><circle cx="${x}" cy="170" r="8" fill="#fff"/>`).join('')}`, label);
export const day = (label) => svg('0 0 200 200', `<rect x="6" y="6" width="188" height="188" rx="18" fill="#d9f1ff" ${K}/><path d="M9 146q50-34 96-8t86-10v48q0 15-15 15H24q-15 0-15-15Z" fill="#8edba8" ${K}/><circle cx="104" cy="72" r="28" fill="${C.sun}" ${K}/>${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<path d="M104 32v-12" transform="rotate(${d} 104 72)" ${K}/>`).join('')}`, label);
export const flower = (label) => svg('0 0 200 200', `${ln('M100 110V192', 9, '#12a860')}<path d="M100 172q-46 4-52-34 42-2 52 34ZM100 160q42 2 50-32-40-4-50 32Z" fill="#12a860" ${K}/><g transform="translate(100 72)">${[0, 60, 120, 180, 240, 300].map((d) => `<ellipse cy="-36" rx="20" ry="28" transform="rotate(${d})" fill="#ff8fb3" ${K}/>`).join('')}<circle r="19" fill="${C.sun}" ${K}/></g>`, label);
export const snail = (label) => svg('0 0 220 200', `<path d="M6 180h208" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/><path d="M22 176q-6-22 22-24h96q14 0 16-22V96q2-22 22-22t22 24q0 78-56 78Z" fill="#ffd9a8" ${K}/><circle cx="92" cy="106" r="52" fill="#e39a3b" ${K}/>${ln('M92 106q0-14 13-14 18 0 18 20 0 24-28 24-34 0-34-34 0-26 26-30', 7)}${ln('M170 76l-6-26M188 74l8-24', 5)}${eye(163, 46, 6)}${eye(197, 46, 6)}${ln('M178 118q8 5 14-2', 4.5)}`, label);
/** who: yüzü bilinmeyen kişi */
export const who = (label) => svg('0 0 200 200', `<path d="M30 196c0-40 28-54 70-54s70 14 70 54Z" fill="${C.wash}" ${K}/><circle cx="100" cy="82" r="50" fill="${C.wash}" ${K}/>${txt('?', 100, 110, 80, C.blue)}`, label);
/** where: haritada işaret */
export const where = (label) => svg('0 0 200 200', `<path d="M12 112l56-20 64 20 56-20v84l-56 20-64-20-56 20Z" fill="#d8f3e2" ${K}/>${ln('M68 92v84M132 112v84', 4)}<path d="M100 150C62 104 56 88 56 62a44 44 0 0 1 88 0c0 26-6 42-44 88Z" fill="${C.pink}" ${K}/><circle cx="100" cy="60" r="28" fill="#fff" ${K}/>${txt('?', 100, 77, 48)}`, label);
/** son: babasının yanındaki oğul */
export const son = (label) => svg('0 0 260 200', `<g opacity=".3">${manG({ skin: 'a', hair: 'short', shirt: '#6b6f8f', beard: true })}</g><g transform="translate(130 70) scale(.65)">${boyG('happy')}</g>`, label);
export const okay = (label) => svg('0 0 200 200', `<circle cx="100" cy="100" r="82" fill="#0a8f4f" ${K}/>${ln('M62 102l28 28 50-58', 20, '#fff')}`, label);
export const say = (label) => svg('0 0 200 200', `<g transform="translate(-6 34) scale(.84)">${boyG('happy')}</g>` + bubble(ln('M134 32h48M134 48h34', 7, C.blue)), label);
export const eat = (label) => svg('0 0 200 200', `<g transform="translate(-14 0)">${boyG('happy')}</g>` + at(142, 118, .72, coneG(FLAVOR.chocolate)), label);
/** forget: balondaki oyuncak silik, yanında soru işareti */
export const forget = (label) => svg('0 0 200 200', `<g transform="translate(-6 40) scale(.8)">${boyG('sad')}</g><ellipse cx="150" cy="40" rx="46" ry="34" fill="#fff" ${K}/><circle cx="118" cy="82" r="7" fill="#fff" ${K}/>${txt('?', 150, 62, 60, C.pink)}`, label);
