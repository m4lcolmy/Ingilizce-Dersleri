// Etkinlik, yetenek ve "şu anda" çizimleri (Ders 9, 16, 18). Kadın görseli yoktur; hareketler erkek figürle anlatılır.
import { C, manG, svg, figure, figureG, cat } from '../art.mjs';

/** Tam boy figürler için kişiler (ders 1'deki cast ile aynı görünüm). */
export const kisi = {
  murat: { skin: 'a', hair: 'short', glasses: true, shirt: '#2f5bea' },
  can: { skin: 'b', hair: 'curly', shirt: '#0a7a50', hairColor: '#3a2417' },
  ali: { skin: 'a', hair: null, outfit: 'chef', moustache: true, hairColor: '#4a2d1c' },
  kerem: { skin: 'c', hair: 'buzz', shirt: '#ffc527', hairColor: '#17131f' },
  aliSade: { skin: 'a', hair: 'short', moustache: true, hairColor: '#4a2d1c', shirt: '#0a7a50' },
  halil: { skin: 'a', hair: 'buzz', hairColor: '#c3c6d6', beard: true, glasses: true, shirt: '#6b6f8f' },
  kenji: { skin: 'a', hair: 'quiff', hairColor: '#17131f', shirt: '#d61f5c' },
  marco: { skin: 'a', hair: 'curly', hairColor: '#a8672c', shirt: '#0a7a50' },
  plain: { skin: 'a', hair: 'quiff', shirt: '#2f5bea', hairColor: '#5a3320' },
};
const I = C.ink, WOOD = '#c98645', DARK = '#8d5626', WATER = '#6fa3ff', GREEN = '#2f9e6b', GREY = '#c6c8d6';
const at = (x, y, k, g, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${g}</g>`;
const ground = (w = 200) => `<path d="M8 197h${w - 16}" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>`;
const ln = (d, w = 4, col = I) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sh = (d, fill, w = 4) => `<path d="${d}" fill="${fill}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round"/>`;

/* ---- eşyalar: merkezleri 0,0 ---- */
const ballG = `<circle r="40" fill="#fff" stroke="${I}" stroke-width="5"/><path d="M0-15 14-5 9 12H-9L-14-5Z" fill="${I}"/>${[0, 72, 144, 216, 288].map((d) => `<g transform="rotate(${d})"><path d="M0-15V-27" stroke="${I}" stroke-width="4"/><path d="M-11-37 0-27 11-37Z" fill="${I}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/></g>`).join('')}`;
const guitarG = `<rect x="-7" y="-92" width="14" height="78" fill="${DARK}" stroke="${I}" stroke-width="4"/><path d="M-11-116h22l-3 26H-8Z" fill="${I}"/>${sh('M0-28c18 0 24 10 22 22-1 8 0 11 6 17 14 14 8 45-28 45s-42-31-28-45c6-6 7-9 6-17-2-12 4-22 22-22Z', WOOD, 5)}<circle cy="8" r="10" fill="${I}"/><path d="M-13 38h26" stroke="${I}" stroke-width="6" stroke-linecap="round"/><path d="M-2.500-90V36M2.500-90V36" stroke="#fff" stroke-width="1.500"/>`;
const noteG = (col = C.blue) => `<path d="M-10 20V-16L20-24V12" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round"/><path d="M-10-10 20-18" stroke="${col}" stroke-width="6"/><ellipse cx="-17" cy="21" rx="10" ry="8" fill="${col}"/><ellipse cx="13" cy="13" rx="10" ry="8" fill="${col}"/>`;
const wheel = (x, y, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${I}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="4" fill="${I}"/><path d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}" stroke="${C.line}" stroke-width="2.500"/>`;
/* Bisiklet: 200x200 içinde, tekerlek altı y=194 */
const bikeG = wheel(44, 161) + wheel(154, 161) + ln('M44 161 74 112 132 112 98 163H44M74 112l24 51M132 112l22 49M132 112l-6-18h14', 6, C.pink) + ln('M126 94h17', 6) + ln('M64 107h22', 8) + ln('M98 163l10 6', 5) + `<circle cx="98" cy="163" r="7" fill="${I}"/>`;
const boxG = (w = 50, h = 42, open) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="3" fill="${WOOD}" stroke="${I}" stroke-width="4"/>` + (open ? sh(`M${-w / 2} ${-h / 2}l-14-16h22l8 16ZM${w / 2} ${-h / 2}l14-16h-22l-8 16Z`, '#e2ab6f') : `<path d="M-6 ${-h / 2}h12v${h * .4}H-6Z" fill="#f4dfc0"/>`);
const hatG = `<path d="M-32 8c0-36 8-46 32-46S32-28 32 8Z" fill="${I}"/><path d="M-32-2h64V8h-64Z" fill="${C.pink}"/><path d="M-56 8H56q4 12-14 12h-84q-18 0-14-12Z" fill="${I}"/>`;
const coatG = sh('M-22-66 0-54 22-66 48-50 66 34 44 40 34 2 38 76H-38L-34 2-44 40-66 34-48-50Z', C.sun, 5) + ln('M0-54V76', 4) + sh('M-22-66 0-36 22-66 8-72H-8Z', '#e0a500', 4) + [-14, 14, 42].map((y) => `<circle cx="10" cy="${y}" r="4.500" fill="${I}"/>`).join('') + ln('M-28 36h16M14 58h14', 4);
const cloudG = `<path d="M-52 22a22 22 0 0 1 2-44 30 30 0 0 1 56-12 25 25 0 0 1 42 16 20 20 0 0 1 4 40Z" fill="${GREY}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`;
const drop = (x, y, k = 1) => at(x, y, k, `<path d="M0-13C8-3 9 1 9 5A9 9 0 0 1-9 5c0-4 1-8 9-18Z" fill="${WATER}"/>`);
const umbrellaG = `<path d="M0-40V40" stroke="${I}" stroke-width="5" stroke-linecap="round"/>${sh('M-58-2C-54-46-24-58 0-58S54-46 58-2q-14-10-29 0-14-10-29 0-15-10-29 0-15-10-29 0Z', C.pink, 5)}`;
const birdG = sh('M-46 6C-30-22 0-24 22-12c4-14 28-16 32 2l14 6-14 6C50 24 10 34-14 22L-60 28Z', C.blue, 5) + sh('M-12-6C-26-34-22-54-34-62 0-62 24-36 20-4Z', '#7fa0ff', 5) + `<circle cx="42" cy="-8" r="4" fill="${I}"/>` + sh('M54-10 72-4 54 2Z', C.sun, 3);
const carG = (body = C.pink, rider = '') => `${sh('M150 96l16-30h8l-10 34Z', '#dff0ff')}${rider}${sh('M18 158v-32q0-14 16-16l36-2h100l52 8q22 4 22 22v20Z', body, 5)}${ln('M82 112v40M150 112v40', 3)}<circle cx="232" cy="130" r="7" fill="${C.sun}" stroke="${I}" stroke-width="3"/>${[66, 194].map((x) => `<circle cx="${x}" cy="162" r="25" fill="${I}"/><circle cx="${x}" cy="162" r="10" fill="#fff"/>`).join('')}`;
const wrenchG = `<path d="M-5 30V-8a16 16 0 0 1-2-26v14H7v-14a16 16 0 0 1-2 26v38a5 5 0 0 1-10 0Z" fill="${GREY}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`;
const bookG = sh('M-24-14Q-10-20 0-12 10-20 24-14V12Q10 6 0 14-10 6-24 12Z', '#fff') + ln('M0-12V14', 3);
const cupG = sh('M-12-10H12V6q0 8-8 8h-8q-8 0-8-8Z', '#fff') + ln('M12-6q9 0 8 6t-9 5', 4) + ln('M-4-18q-4-5 0-10M5-18q-4-5 0-10', 3, GREY);
const cakeG = `<path d="M-42 34V0q0-10 10-10h64q10 0 10 10v34Z" fill="#f7d9b8" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><path d="M-42 6V0q0-10 10-10h64q10 0 10 10v6q-10 12-21 0-10 12-21 0-10 12-21 0-10 12-21 0Z" fill="${C.pink}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><circle cy="-19" r="9" fill="${C.sun}" stroke="${I}" stroke-width="4"/><path d="M-58 36H58" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
const micG = `<path d="M0 6V34" stroke="${I}" stroke-width="8" stroke-linecap="round"/><circle r="10" fill="${GREY}" stroke="${I}" stroke-width="4"/>`;
const chairG = (x) => ln(`M${x - 22} 92V194M${x - 22} 152H${x + 24}M${x + 22} 152v42`, 7, DARK);
const benchG = ln('M30 116H170M30 134H170', 9, WOOD) + ln('M24 158H176', 11, WOOD) + ln('M42 112V194M158 112V194', 7, DARK);
const tableG = ln('M-58 0H58', 10, WOOD) + ln('M-46 4V60M46 4V60', 7, DARK);
const boardG = `<rect x="-22" y="-5" width="44" height="8" rx="2" fill="#fff" stroke="${I}" stroke-width="3"/>`;
const pawnG = (f) => `<path d="M-6 0c0-8 3-10 3-14h6c0 4 3 6 3 14Z" fill="${f}" stroke="${I}" stroke-width="2.500"/><circle cy="-17" r="5" fill="${f}" stroke="${I}" stroke-width="2.500"/>`;
const doorG = (open) => `<rect x="42" y="14" width="96" height="180" fill="${open ? '#fff3cf' : DARK}" stroke="${I}" stroke-width="6"/>` + (open ? sh('M42 14 92 34V200L42 194Z', WOOD, 5) + `<circle cx="80" cy="116" r="6" fill="${C.sun}" stroke="${I}" stroke-width="3"/>` : `<rect x="50" y="22" width="80" height="172" fill="${WOOD}" stroke="${I}" stroke-width="4"/><rect x="62" y="38" width="56" height="54" fill="none" stroke="${DARK}" stroke-width="5"/><rect x="62" y="122" width="56" height="54" fill="none" stroke="${DARK}" stroke-width="5"/><circle cx="118" cy="107" r="6" fill="${C.sun}" stroke="${I}" stroke-width="3"/>`);
const arrowG = (d, tip) => ln(d, 9, C.pink) + `<path d="${tip}" fill="${C.pink}"/>`;
const busStopG = ln('M160 30V194', 7) + `<rect x="136" y="14" width="48" height="44" rx="6" fill="${C.blue}" stroke="${I}" stroke-width="4"/><rect x="147" y="23" width="26" height="22" rx="4" fill="#fff"/><path d="M147 35h26" stroke="${C.blue}" stroke-width="3"/><circle cx="153" cy="47" r="3.500" fill="#fff"/><circle cx="167" cy="47" r="3.500" fill="#fff"/>`;
const clockG = (h = 60, m = 0) => `<circle r="26" fill="#fff" stroke="${I}" stroke-width="5"/><path d="M0 0V-17" stroke="${I}" stroke-width="4" stroke-linecap="round" transform="rotate(${m})"/><path d="M0 0V-11" stroke="${C.pink}" stroke-width="5" stroke-linecap="round" transform="rotate(${h})"/>`;

const obj = (g, x = 100, y = 100, k = 1, r = 0) => (label) => svg('0 0 200 200', at(x, y, k, g, r), label);
export const football = obj(ballG, 100, 100, 1.9);
export const guitar = obj(guitarG, 86, 122, 1.15, 28);
export const bike = (label) => svg('0 60 200 140', bikeG, label);
export const music = (label) => svg('0 0 200 200', at(72, 82, 2.1, noteG()) + at(150, 136, 1.3, noteG(C.pink)), label);
export const coat = obj(coatG, 100, 98, 1.2);
export const hat = obj(hatG, 100, 114, 1.55);
export const cake = obj(cakeG, 100, 108, 1.5);
export const rain = (label) => svg('0 0 200 200', at(100, 66, 1.25, cloudG) + [[48, 132], [84, 126], [120, 132], [156, 126], [64, 172], [102, 166], [140, 172]].map(([x, y]) => drop(x, y, 1.1)).join(''), label);
export const bird = (label) => svg('0 0 200 200', at(96, 112, 1.25, birdG) + ln('M14 60q10-10 20 0 10-10 20 0M130 34q9-9 18 0 9-9 18 0', 4, C.line), label);
export const car = (label) => svg('0 30 260 170', carG(C.blue), label);
export const chessSet = (label) => {
  let g = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) g += `<rect x="${30 + c * 35}" y="${54 + r * 35}" width="35" height="35" fill="${(r + c) % 2 ? I : '#fff'}"/>`;
  return svg('0 0 200 200', `<rect x="24" y="48" width="152" height="152" rx="6" fill="${WOOD}" stroke="${I}" stroke-width="4"/>${g}` + at(66, 122, 2.6, pawnG('#fff')) + at(136, 158, 2.6, pawnG(C.pink)) + at(118, 84, 2.6, pawnG('#fff')), label);
};
const pianoFront = `<rect x="16" y="30" width="168" height="80" rx="6" fill="${I}"/><rect x="30" y="42" width="140" height="40" rx="3" fill="#35346b"/>${sh('M78 74 82 46h36l4 28Z', '#fff', 3)}<rect x="8" y="104" width="184" height="42" fill="#fff" stroke="${I}" stroke-width="5"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${24.700 + i * 15.400} 106v38" stroke="${I}" stroke-width="2.500"/>`).join('')}${[0, 1, 3, 4, 5, 7, 8, 10].map((i) => `<rect x="${19.500 + i * 15.400}" y="104" width="10" height="24" fill="${I}"/>`).join('')}<rect x="8" y="146" width="184" height="12" fill="${I}"/><path d="M22 158V194M178 158V194" stroke="${I}" stroke-width="11"/>`;
export const piano = (label) => svg('0 14 200 186', pianoFront, label);
export const heavy = (label) => svg('0 0 200 200', `<path d="M72 78a34 34 0 1 1 56 0" fill="none" stroke="${I}" stroke-width="15"/>${sh('M58 76h84l34 104H24Z', '#6b6f8f', 6)}<text x="100" y="150" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="40" fill="#fff">100 kg</text>${ln('M12 188l16 8M188 188l-16 8', 5, C.line)}`, label);
export const openDoor = (label) => svg('0 0 200 200', doorG(true) + arrowG('M152 128q-18 34-42 40', 'M118 152 98 172 124 180Z'), label);
export const closeDoor = (label) => svg('0 0 200 200', doorG(false) + arrowG('M192 164q-22-4-34-28', 'M146 150 152 122 172 138Z'), label);
export const nowClock = (label) => svg('0 0 200 200', at(100, 116, 2.6, clockG(60, 0)) + `<path d="M84 8h32v18h14L100 50 70 26h14Z" fill="${C.sun}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`, label);
const tomatoG = `<circle r="26" fill="#e2412e" stroke="${I}" stroke-width="4"/><path d="M0-14-14-24M0-14 14-24M0-14V-32M0-14-10-8M0-14 10-8" stroke="${GREEN}" stroke-width="6" stroke-linecap="round"/>`;
export const tomatoes = (label) => svg('0 0 200 200', at(62, 140, 1.25, tomatoG) + at(138, 140, 1.25, tomatoG) + at(100, 84, 1.25, tomatoG), label);

/* ---- hareketler: (kişi, etiket) ---- */
const F = (pose, opts) => (who = 'plain', label) => figure(kisi[who], pose, { label, ...opts });
const kickP = { props: () => at(176, 172, .5, ballG), back: () => ground() };
const sitGuitar = { hip: [84, 134], armL: [30, 118], armR: [10, 70], legL: [86, 2], legR: [80, -4] };
export const playFootball = F('kick', kickP);
export const playGuitar = (who = 'murat', label) => svg('0 0 200 200', chairG(84) + figureG(kisi[who], sitGuitar) + at(104, 124, .62, guitarG, 62) + `<circle cx="144" cy="103" r="7.500" fill="#f2c6a0"/><circle cx="106" cy="128" r="7.500" fill="#f2c6a0"/>` + at(168, 50, .8, noteG(C.pink)), label);
export const playChess = (who = 'halil', label) => svg('0 0 200 200', chairG(60) + figureG(kisi[who], { hip: [62, 134], armL: [44, 84], armR: [30, 70], legL: [86, 2], legR: [80, -4] }) + at(140, 134, .85, tableG) + at(142, 126, 1.2, boardG) + at(126, 121, 1.2, pawnG(I)) + at(144, 121, 1.2, pawnG('#fff')) + at(160, 121, 1.2, pawnG(I)), label);
const swimG = (who) => figureG(kisi[who], { hip: [74, 112], turn: 78, armL: [-128, -205], armR: [150, 175], legL: [10, 0], legR: [-12, -4] });
const waves = `<path d="M0 118q12-12 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0V200H0Z" fill="${WATER}"/>${ln('M14 146q10-9 20 0t20 0M96 158q10-9 20 0t20 0M150 138q9-8 18 0t18 0M40 178q10-9 20 0t20 0', 4, '#fff')}`;
export const swim = (who = 'plain', label) => svg('0 0 200 200', swimG(who) + waves, label);
export const run = F('run', { back: () => ground() + ln('M10 78h26M4 104h26M14 130h22', 5, C.line) });
export const dance = F('dance', { back: () => ground() + at(34, 48, .8, noteG()) + at(170, 128, .7, noteG(C.pink)) });
export const sing = (who = 'plain', label) => figure({ ...kisi[who], mood: 'happy' }, { armL: [64, 158], armR: [-60, -96], legL: [8, 4], legR: [-8, -4] }, { label, props: (p) => at(p.handL[0] - 3, p.handL[1] - 12, .8, micG, -28), back: () => ground() + at(164, 44, .8, noteG()) + at(36, 60, .7, noteG(C.pink)) });
export const draw = (who = 'plain', label) => svg('0 0 200 200', ground() + ln('M138 66 122 194M164 66 184 194', 7, DARK) + `<rect x="118" y="34" width="68" height="78" fill="#fff" stroke="${I}" stroke-width="5"/>` + ln('M128 98l16-28 12 18 8-10 12 20Z', 4, GREEN) + `<circle cx="168" cy="54" r="7" fill="${C.sun}"/>` + figureG(kisi[who], { hip: [66, 126], armL: [72, 100], armR: [20, 40], legL: [6, 4], legR: [-6, -4] }) + ln('M116 88 130 80', 6, C.pink), label);
export const listen = (who = 'can', label) => svg('0 0 200 200', manG({ ...kisi[who], mood: 'happy' }) + `<path d="M56 92C50 10 150 10 144 92" fill="none" stroke="${I}" stroke-width="9"/><rect x="44" y="76" width="20" height="38" rx="9" fill="${C.pink}" stroke="${I}" stroke-width="4"/><rect x="136" y="76" width="20" height="38" rx="9" fill="${C.pink}" stroke="${I}" stroke-width="4"/>` + at(178, 46, .85, noteG()) + at(26, 40, .7, noteG()), label);
const rideG = (who) => figureG(kisi[who], { hip: [78, 100], lean: 22, armL: [56, 42], armR: [50, 40], legL: [58, -12], legR: [26, 4] }, { back: () => bikeG });
export const ride = (who = 'can', label) => svg('0 0 200 200', ground() + rideG(who), label);
const driveG = (who, body) => carG(body, figureG(kisi[who], { hip: [112, 122], lean: -4, armL: [58, 84], armR: [50, 80], legL: [90, 90], legR: [90, 90] }) + ln('M162 84 154 108', 7));
export const drive = (who = 'murat', label) => svg('0 0 260 200', `<path d="M8 189h244" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>` + driveG(who, C.blue), label);
export const jump = F('jump', { back: () => ground() + ln('M62 176v12M100 170v18M138 176v12', 5, C.pink) });
export const climb = (who = 'plain', label) => svg('0 0 200 200', sh('M132 200 122 150 140 118 128 78 150 44 146 14 200 8V200Z', '#8f93ad', 5) + ln('M160 60l14 10M152 120l18-6M150 164l20 8', 4) + figureG(kisi[who], { hip: [88, 124], armL: [120, 160], armR: [100, 130], legL: [80, 20], legR: [30, 14] }), label);
export const fix = (who = 'can', label) => svg('0 0 200 200', ground() + at(78, 80, .6, bikeG) + figureG(kisi[who], { hip: [50, 134], lean: 12, armL: [62, 96], armR: [40, 80], legL: [86, 2], legR: [40, -60] }) + at(108, 106, .7, wrenchG, 50), label);
export const carry = F('carry', { props: (p) => at(p.handL[0] + 6, p.handL[1] - 14, 1.25, boxG(50, 42)), back: () => ground() });
export const cantCarry = (who = 'plain', label) => figure({ ...kisi[who], mood: 'sad' }, { hip: [70, 128], lean: 30, armL: [44, 34], armR: [36, 30], legL: [28, -10], legR: [-20, -10] }, { label, back: () => ground(), props: () => at(156, 158, 1.5, boxG(52, 46)) + ln('M112 118l-4-14M128 112v-14M144 116l6-12', 4, C.pink) });
export const strong = (who = 'aliSade', label) => figure({ ...kisi[who], mood: 'happy' }, { armL: [140, 178], armR: [-140, -178], legL: [20, 6], legR: [-20, -6] }, { label, props: (p) => { const y = p.handL[1]; return ln(`M22 ${y}H178`, 6) + [26, 40, 160, 174].map((x, i) => `<rect x="${x - 6}" y="${y - (i % 3 ? 16 : 24)}" width="12" height="${i % 3 ? 32 : 48}" rx="4" fill="${C.pink}" stroke="${I}" stroke-width="3"/>`).join('') + [p.handL, p.handR].map(([x]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f2c6a0"/>`).join(''); }, back: () => ground() });
export const fast = (who = 'can', label) => svg('0 0 260 200', ground(260) + `<g opacity=".22"><g transform="translate(-40 0)">${figureG(kisi.plain, 'walk')}</g></g><g transform="translate(66 0)">${figureG(kisi[who], 'run')}</g>` + ln('M92 82h28M84 106h28M96 130h24', 6, C.pink), label);
const star = (x) => at(x, 24, .55, sh('M0-34 10-11 34-10 15 6 21 30 0 16-21 30-15 6-34-10-10-11Z', C.sun, 6));
export const playWell = (who = 'murat', label) => svg('0 -16 200 216', at(0, 0, 1, chairG(84) + figureG({ ...kisi[who], mood: 'happy' }, sitGuitar) + at(104, 124, .62, guitarG, 62) + `<circle cx="144" cy="103" r="7.500" fill="#f2c6a0"/><circle cx="106" cy="128" r="7.500" fill="#f2c6a0"/>`) + at(0, -22, 1, star(60) + star(100) + star(140)), label);
export const playPiano = (who = 'plain', label) => svg('0 0 200 200', figureG(kisi[who], { hip: [62, 134], armL: [48, 92], armR: [36, 86], legL: [86, 2], legR: [80, -4] }) + ln('M38 154H84M46 156V194M76 156V194', 8, DARK) + `<path d="M140 62h50V196H140Z" fill="${I}"/><path d="M106 122h40v16h-40Z" fill="#fff" stroke="${I}" stroke-width="4"/>${ln('M116 122v14M126 122v14M136 122v14', 3)}` + ln('M112 138V194', 6) + sh('M132 100 140 70 150 70 146 100Z', '#fff', 3) + at(116, 42, .75, noteG(C.pink)), label);
export const read = (who = 'plain', label) => svg('0 0 200 200', chairG(88) + figureG(kisi[who], 'read', { props: (p) => at(p.handL[0] + 4, p.handL[1] - 6, .85, bookG) }), label);
export const cook = (who = 'ali', label) => figure(kisi[who], 'work', { label, props: () => `<path d="M112 142h80v54h-80Z" fill="${GREY}" stroke="${I}" stroke-width="5"/><rect x="124" y="158" width="56" height="26" rx="3" fill="#fff" stroke="${I}" stroke-width="4"/>` + sh('M130 116h46v24h-46Z', C.pink) + ln('M124 116h58M144 126 134 88', 5) + ln('M154 104q-5-8 0-16M166 104q-5-8 0-16', 4, GREY) });
export const sleep = (who = 'kerem', label) => svg('0 0 260 200', ln('M20 78V194M240 120V194', 9, DARK) + `<rect x="20" y="140" width="220" height="34" rx="6" fill="#fff" stroke="${I}" stroke-width="5"/><rect x="28" y="112" width="60" height="30" rx="12" fill="${C.wash}" stroke="${I}" stroke-width="4"/>` + at(74, 104, .5, `<g transform="rotate(-78) translate(-100 -90)">${manG({ ...kisi[who], bust: false, mood: 'neutral' })}<rect x="74" y="74" width="52" height="28" fill="${who === 'kerem' ? '#9a6440' : '#f2c6a0'}"/>${ln('M77 90q7 7 14 0M109 90q7 7 14 0', 5)}</g>`) + sh('M100 146c0-34 20-42 50-42s90 6 90 24v32H100Z', C.blue, 5) + ln('M118 34h20l-20 24h20M152 14h14l-14 17h14', 6), label);

/* ---- "şu anda" (Ders 18) ---- */
export const sitting = (who = 'plain', label) => svg('0 0 200 200', chairG(88) + figureG(kisi[who], 'sit'), label);
export const standing = F('stand', { back: () => ground() });
export const waiting = (who = 'kerem', label) => svg('0 0 200 200', ground() + busStopG + at(-24, 0, 1, figureG(kisi[who], { armL: [30, 128], armR: [-14, -8], legL: [6, 4], legR: [-6, -4] })) + at(112, 34, .8, clockG(120, 0)), label);
export const looking = (who = 'plain', label) => svg('0 0 200 200', ground() + at(-36, 0, 1, figureG(kisi[who], { lean: 4, armL: [108, 204], armR: [-14, -8], legL: [6, 4], legR: [-6, -4] })) + `<path d="M98 60h36M102 74l30 14M102 46l30-14" stroke="${C.pink}" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round"/>` + at(164, 56, .48, birdG, 0) + ln('M140 82H190', 6, DARK), label);
export const holding = (who = 'plain', label) => figure(kisi[who], { lean: -4, armL: [84, 112], armR: [-14, -8], legL: [6, 4], legR: [-6, -4] }, { label, back: () => ground(), props: (p) => at(p.handL[0], p.handL[1] - 24, .66, umbrellaG) + `<circle cx="${p.handL[0]}" cy="${p.handL[1]}" r="7.500" fill="#f2c6a0"/>` });
const COAT = '#6b6f8f';
const dressed = (who, pose = 'stand', opts = {}) => figureG({ ...kisi[who], shirt: COAT }, pose, { ...opts, back: (p) => (opts.back ? opts.back(p) : ''), props: (p) => { const [x, y] = p.hip; return sh(`M${x - 17} ${y - 22}h34v50h-34Z`, COAT, 3) + `<path d="M${x - 15.500} ${y - 26}h31v10h-31Z" fill="${COAT}"/>` + ln(`M${x + 3} ${y - 36}v64`, 3) + [-24, -8, 8].map((d) => `<circle cx="${x + 9}" cy="${y + d}" r="2.600" fill="${C.sun}"/>`).join('') + sh(`M${x - 11} ${y - 50}l14 12 10-12 3 9-13 13-17-13Z`, GREY, 2.5) + at(p.head[0], p.head[1] - 15, .44, hatG, 0) + (opts.props ? opts.props(p) : ''); } });
export const wearing = (who = 'plain', label) => svg('0 0 200 200', ground() + dressed(who, { armL: [40, 14], armR: [-40, -14], legL: [6, 4], legR: [-6, -4] }), label);
const SKINS = { a: '#f2c6a0', b: '#d79a6b', c: '#9a6440' };
const faceOf = (who, eyes, mouth) => { const w = kisi[who], s = SKINS[w.skin]; return manG({ ...w, mood: 'neutral', glasses: false }) + `<rect x="74" y="85" width="19" height="16" fill="${s}"/><rect x="107" y="85" width="19" height="16" fill="${s}"/><rect x="80" y="110" width="40" height="18" fill="${s}"/>` + eyes + mouth; };
const dots = `<circle cx="84" cy="92" r="4.600" fill="${I}"/><circle cx="116" cy="92" r="4.600" fill="${I}"/>`;
const cheeks = `<circle cx="74" cy="108" r="7" fill="${C.pink}" opacity=".3"/><circle cx="126" cy="108" r="7" fill="${C.pink}" opacity=".3"/>`;
export const smiling = (who = 'plain', label) => svg('0 0 200 200', faceOf(who, dots, cheeks + ln('M80 109q20 20 40 0', 5)), label);
export const laughing = (who = 'can', label) => svg('0 0 200 200', faceOf(who, ln('M76 94q8-10 16 0M108 94q8-10 16 0', 5), `<path d="M78 106h44q0 27-22 27t-22-27Z" fill="${I}"/><path d="M82 108h36v6H82Z" fill="#fff"/><path d="M90 128q10-8 20 0-10 8-20 0Z" fill="${C.pink}"/>`) + ln('M158 62l14-10M164 84h17M36 62 22 52M30 84H14', 6, C.pink), label);
export const crying = (who = 'marco', label) => svg('0 0 200 200', faceOf(who, ln('M76 92q8 7 16 0M108 92q8 7 16 0', 5), ln('M88 124q12-12 24 0', 5) + `<path d="M79 98h8v38a4 4 0 0 1-8 0ZM113 98h8v38a4 4 0 0 1-8 0Z" fill="${WATER}"/>`) + drop(70, 154) + drop(132, 158) + drop(58, 128, .8) + drop(144, 130, .8), label);
export const drinking = (who = 'murat', label) => svg('0 0 200 200', chairG(74) + figureG(kisi[who], { hip: [74, 134], armL: [66, 140], armR: [20, 60], legL: [86, 2], legR: [80, -4] }, { props: (p) => at(p.handL[0] + 8, p.handL[1] - 6, .8, cupG) }) + at(156, 134, .7, tableG), label);
export const makingCake = (who = 'murat', label) => svg('0 0 200 200', figureG(kisi[who], 'work', { back: () => ground() }) + at(148, 138, .8, tableG) + at(150, 106, .72, cakeG), label);
export const rainWait = (who = 'kerem', label) => svg('0 0 200 200', ground() + at(44, 36, .62, cloudG) + at(160, 40, .56, cloudG) + [[24, 74], [50, 84], [172, 76], [148, 88], [28, 128], [176, 128]].map(([x, y]) => drop(x, y, .7)).join('') + dressed(who, 'carry', { props: (p) => at(p.handL[0] + 4, p.handL[1] - 14, 1.1, boxG(50, 40)) }), label);

/** Park sahnesi: herkes aynı anda başka bir iş yapıyor. */
const tag = (x, y, t) => `<g transform="translate(${x} ${y})"><rect x="${-t.length * 6 - 9}" y="-15" width="${t.length * 12 + 18}" height="28" rx="7" fill="#fff" stroke="${I}" stroke-width="3"/><text y="6" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="20" fill="${I}">${t}</text></g>`;
const tree = (x, y, k) => at(x, y, k, `<path d="M-8 0h16v-60H-8Z" fill="${DARK}" stroke="${I}" stroke-width="4"/><path d="M-46-66a34 34 0 0 1 14-58 36 36 0 0 1 64 0 34 34 0 0 1 14 58 40 40 0 0 1-92 0Z" fill="${GREEN}" stroke="${I}" stroke-width="4"/>`);
export const parkScene = (label) => svg('0 0 1000 270', `<path d="M0 190q250-26 500-8t500-6V270H0Z" fill="#dff3e6"/>` + tree(196, 196, 1) + tree(804, 190, 1.05) + at(500, 40, .8, `<circle r="26" fill="${C.sun}" stroke="${I}" stroke-width="5"/>`)
  + at(8, 34, 1, rideG('can')) + tag(100, 250, 'Can')
  + at(208, 34, 1, benchG + figureG(kisi.kerem, { hip: [96, 144], armL: [34, 112], armR: [22, 104], legL: [86, 2], legR: [80, -4] }, { props: (p) => at(p.handL[0] + 4, p.handL[1] - 6, .85, bookG) })) + tag(306, 250, 'Kerem')
  + at(400, 34, 1, chairG(84) + figureG({ ...kisi.murat, mood: 'happy' }, sitGuitar) + at(104, 124, .62, guitarG, 62) + `<circle cx="144" cy="103" r="7.500" fill="#f2c6a0"/><circle cx="106" cy="128" r="7.500" fill="#f2c6a0"/>` + at(166, 46, .7, noteG(C.pink))) + tag(488, 250, 'Murat')
  + at(590, 34, 1, figureG({ ...kisi.kenji, mood: 'happy' }, 'dance')) + tag(690, 250, 'Kenji')
  + at(790, 34, 1, chairG(60) + figureG(kisi.halil, { hip: [62, 134], armL: [66, 140], armR: [20, 60], legL: [86, 2], legR: [80, -4] }, { props: (p) => at(p.handL[0] + 8, p.handL[1] - 6, .8, cupG) }) + at(150, 134, .7, tableG)) + tag(866, 250, 'Halil'), label);

/* ---- yer edatı tekrarları (Ders 16 ısınma) ---- */
const catG = cat().replace(/^<svg[^>]*>|<\/svg>$/g, '');
export const catUnderTable = (label) => svg('0 0 200 200', ground() + at(100, 84, 1.45, ln('M-58 0H58', 10, WOOD) + ln('M-46 4V76M46 4V76', 7, DARK)) + at(56, 104, .46, catG), label);
export const catBetweenBoxes = (label) => svg('0 0 200 200', ground() + at(36, 164, 1.2, boxG(48, 52)) + at(164, 164, 1.2, boxG(48, 52)) + at(56, 108, .45, catG), label);
export const guitarOnChair = (label) => svg('0 0 200 200', ground() + ln('M56 60V194M56 138H146M146 138V194', 10, DARK) + at(102, 95, .72, guitarG, 0), label);
export const catAtDoor = (label) => svg('0 0 200 200', ground() + doorG(false) + at(112, 122, .42, catG), label);
export const emptyBottle = (label) => svg('0 0 200 200', sh('M84 20h32v36q26 14 26 42v82q0 14-14 14H72q-14 0-14-14V98q0-28 26-42Z', '#fff', 6) + `<rect x="80" y="10" width="40" height="18" rx="4" fill="${C.blue}" stroke="${I}" stroke-width="5"/>` + ln('M74 104v44', 6, C.line), label);
