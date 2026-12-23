// Proje illüstrasyonları. Hepsi kodla çizilen SVG'dir.
// KURAL: Kadın görseli çizilmez. Kadın kişiler yalnızca isim etiketiyle (nameTag) gösterilir.
export const C = { ink: '#1c1b4a', blue: '#2f5bea', pink: '#d61f5c', sun: '#ffc527', wash: '#e3eaff', white: '#fff', line: '#aeb8e6' };

const SKIN = { a: ['#f2c6a0', '#e0ab80'], b: ['#d79a6b', '#c28455'], c: ['#9a6440', '#835230'] };

const HAIR = {
  short: 'M58 88C50 42 74 28 102 28c32 0 48 18 40 60-3-14-8-23-16-28-18 7-40 6-54-1-8 6-12 16-14 29Z',
  quiff: 'M58 88C48 50 62 38 72 34c10-14 44-18 60 0 14 8 16 28 10 54-3-12-7-20-13-26-22 4-38 0-50-8-10 8-18 18-21 34Z',
  curly: 'M58 90c-10-8-10-20-3-26-4-12 6-22 15-22 4-12 18-16 28-11 10-7 26-2 30 9 12 0 20 11 15 22 7 7 6 20-3 28-1-12-5-20-11-26-16 5-42 5-58 0-8 6-12 14-13 26Z',
  buzz: 'M60 82c-4-34 16-50 40-50s44 16 40 50c-3-12-8-20-14-24-16-5-36-5-52 0-6 4-11 12-14 24Z',
};

function face(mood, hairColor) {
  const brow = (l, r) => `<path d="${l}M${r}" transform="" fill="none" stroke="${hairColor}" stroke-width="4.5" stroke-linecap="round"/>`;
  const dot = (y = 92) => `<circle cx="84" cy="${y}" r="4.6" fill="${C.ink}"/><circle cx="116" cy="${y}" r="4.6" fill="${C.ink}"/>`;
  const st = `fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  switch (mood) {
    case 'happy': return brow('M76 79q8-6 16-1', '108 78q8-5 16 1') + dot()
      + `<path d="M82 110q18 5 36 0-3 18-18 18t-18-18Z" fill="${C.white}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
    case 'sad': return brow('M75 84q8-3 15-9', '110 75q7 6 15 9') + dot(94)
      + `<path d="M86 122q14-12 28 0" ${st}/><path d="M122 102c5 7 6 10 6 13a6 6 0 0 1-12 0c0-3 1-6 6-13Z" fill="#6fa3ff"/>`;
    case 'tired': return brow('M76 80q8-2 16 0', '108 80q8-2 16 0')
      + `<path d="M77 92q7 6 14 0M109 92q7 6 14 0" ${st}/><path d="M79 101q5 3 10 0M111 101q5 3 10 0" fill="none" stroke="${C.ink}" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>`
      + `<ellipse cx="100" cy="119" rx="8" ry="9" fill="${C.ink}"/>`;
    case 'angry': return brow('M74 74l18 9', '108 83l18-9') + dot(94)
      + `<path d="M84 122q16-9 32 0" ${st}/><circle cx="74" cy="107" r="7" fill="${C.pink}" opacity=".35"/><circle cx="126" cy="107" r="7" fill="${C.pink}" opacity=".35"/>`;
    case 'hungry': return brow('M76 78q8-6 16-2', '108 76q8-4 16 2')
      + `<circle cx="84" cy="92" r="8" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><circle cx="116" cy="92" r="8" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><circle cx="87" cy="88" r="4" fill="${C.ink}"/><circle cx="119" cy="88" r="4" fill="${C.ink}"/>`
      + `<path d="M84 113q16 12 32 0" ${st}/><path d="M104 118c0 8 2 12 6 12s6-5 4-14Z" fill="${C.pink}"/>`;
    default: return brow('M76 80q8-4 16-1', '108 79q8-3 16 1') + dot() + `<path d="M87 116q13 7 26 0" ${st}/>`;
  }
}

/** Erkek portresi. 200x200 çizim alanı, <g> döndürür. */
export function manG({ skin = 'a', hair = 'short', hairColor = '#2b2233', shirt = C.blue, mood = 'neutral', beard = false, moustache = false, glasses = false, outfit = '', bust = true } = {}) {
  const [s1, s2] = SKIN[skin];
  let o = `<path d="M22 200c0-38 30-52 78-52s78 14 78 52Z" fill="${shirt}"/>`;
  if (outfit === 'doctor') o = `<path d="M22 200c0-38 30-52 78-52s78 14 78 52Z" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M80 148h40l-20 40Z" fill="#7fb0ff"/><path d="M76 150c-6 22 0 34 12 36M126 150c6 14 4 24-2 30" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><circle cx="122" cy="186" r="8" fill="${C.sun}" stroke="${C.ink}" stroke-width="3"/>`;
  if (outfit === 'teacher') o += `<path d="M82 148l18 16 18-16 6 10-24 16-24-16Z" fill="#fff"/><path d="M94 166h12l5 34H89Z" fill="${C.pink}"/>`;
  if (outfit === 'student') o += `<path d="M52 154c-4 14-4 30-2 46h16c-3-18-2-34 2-50ZM148 154c4 14 4 30 2 46h-16c3-18 2-34-2-50Z" fill="${C.ink}"/>`;
  if (outfit === 'chef') o = `<path d="M22 200c0-38 30-52 78-52s78 14 78 52Z" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M76 148q24 18 48 0l4 12q-28 18-56 0Z" fill="${C.pink}"/><circle cx="90" cy="184" r="3.5" fill="${C.ink}"/><circle cx="112" cy="184" r="3.5" fill="${C.ink}"/>`;
  if (!bust) o = ''; // yalnızca baş: figure() gövdeyi kendisi çizer
  o += `<path d="M84 122h32v30q-16 14-32 0Z" fill="${s2}"/>`;
  o += `<circle cx="60" cy="94" r="9" fill="${s2}"/><circle cx="140" cy="94" r="9" fill="${s2}"/>`;
  o += `<rect x="61" y="40" width="78" height="98" rx="37" fill="${s1}"/>`;
  if (beard) o += `<path d="M61 92c0 36 14 50 39 50s39-14 39-50c-3 12-9 15-17 13q-22-7-44 0c-8 2-14-1-17-13Z" fill="${hairColor}"/><path d="M80 108h40v18q-20 10-40 0Z" fill="${s1}"/>`;
  if (hair) o += `<path d="${HAIR[hair]}" fill="${hairColor}"/>`;
  o += `<path d="M100 92q-5 10 1 11" fill="none" stroke="${s2}" stroke-width="4" stroke-linecap="round"/>`;
  o += face(mood, hairColor);
  if (moustache) o += `<path d="M100 106c-8-4-18-1-22 6 8 3 16 2 22-2 6 4 14 5 22 2-4-7-14-10-22-6Z" fill="${hairColor}"/>`;
  if (glasses) o += `<g fill="none" stroke="${C.ink}" stroke-width="3.5"><circle cx="84" cy="92" r="12.5"/><circle cx="116" cy="92" r="12.5"/><path d="M96.500 91h7M61 88l11 2M139 88l-11 2"/></g>`;
  if (outfit === 'chef') o += `<path d="M64 54c-22-6-18-38 6-36 6-16 54-16 60 0 24-2 28 30 6 36v14H64Z" fill="#fff" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
  if (outfit === 'driver') o += `<path d="M58 62c0-26 20-36 42-36s42 10 42 36l14 8c-30 4-70 4-98 0Z" fill="${C.ink}"/><g><circle cx="100" cy="206" r="44" fill="none" stroke="${C.ink}" stroke-width="11"/><path d="M58 200h84" stroke="${C.ink}" stroke-width="9"/><circle cx="64" cy="176" r="10" fill="${s1}"/><circle cx="136" cy="176" r="10" fill="${s1}"/></g>`;
  if (outfit === 'student') o += `<g transform="translate(112 160) rotate(-7)"><rect width="46" height="36" rx="3" fill="${C.sun}" stroke="${C.ink}" stroke-width="3"/><path d="M10 11h26M10 20h18" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/></g>`;
  if (outfit === 'teacher') o += `<g transform="translate(150 118) rotate(14)"><rect x="-3" width="6" height="62" rx="3" fill="#a86a32"/><circle cy="0" r="5" fill="${C.pink}"/></g>`;
  if (mood === 'tired') o += `<g fill="none" stroke="${C.blue}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"><path d="M150 46h13l-13 15h13"/><path d="M168 18h17l-17 19h17"/></g>`;
  if (mood === 'hungry') o += `<g><circle cx="146" cy="62" r="4" fill="${C.wash}" stroke="${C.ink}" stroke-width="2"/><circle cx="153" cy="52" r="6" fill="${C.wash}" stroke="${C.ink}" stroke-width="2"/><ellipse cx="168" cy="26" rx="29" ry="22" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M150 25c0-14 36-14 36 0Z" fill="#e39a3b"/><path d="M149 27h38" stroke="#0b8a5b" stroke-width="5" stroke-linecap="round"/><rect x="150" y="30" width="36" height="8" rx="4" fill="#e39a3b"/></g>`;
  return `<g>${o}</g>`;
}

export const svg = (vb, inner, label, cls = 'art') => `<svg class="${cls}" viewBox="${vb}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;

export const man = (opts, label) => svg('0 0 200 200', manG(opts), label);
export const twoMen = (a, b, label) => svg('0 0 320 200', `<g transform="translate(-14 0)">${manG(a)}</g><g transform="translate(134 0)">${manG(b)}</g>`, label);

/** İsim etiketi: kişiyi resmetmeden göstermek için (özellikle kadın isimleri). */
export const nameTag = (name, label) => svg('0 0 200 200', `
  <path d="M100 14v34" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
  <rect x="18" y="46" width="164" height="118" rx="16" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
  <path d="M18 80V62a16 16 0 0 1 16-16h132a16 16 0 0 1 16 16v18Z" fill="${C.blue}"/>
  <rect x="84" y="57" width="32" height="9" rx="4.500" fill="#fff"/>
  <text x="100" y="136" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="${name.length > 5 ? 38 : 46}" fill="${C.ink}">${name}</text>`, label || `İsim etiketi: ${name}`);

export const phone = (label) => svg('0 0 200 200', `<rect x="58" y="18" width="84" height="164" rx="16" fill="${C.ink}"/><rect x="66" y="34" width="68" height="126" rx="4" fill="${C.wash}"/><circle cx="100" cy="171" r="5" fill="#fff"/><rect x="76" y="48" width="48" height="10" rx="5" fill="${C.blue}"/><rect x="76" y="66" width="34" height="10" rx="5" fill="${C.sun}"/><rect x="76" y="84" width="42" height="10" rx="5" fill="${C.blue}"/>`, label);
const CAT = `<path d="M50 190c-6-50 14-72 50-72s56 22 50 72Z" fill="#e39a3b"/><path d="M52 50l-4-34 30 18h44l30-18-4 34c14 44-14 72-48 72S38 94 52 50Z" fill="#f0ad52"/><circle cx="80" cy="74" r="6" fill="${C.ink}"/><circle cx="120" cy="74" r="6" fill="${C.ink}"/><path d="M94 88h12l-6 7Z" fill="${C.pink}"/><path d="M100 95q-8 10-16 4M100 95q8 10 16 4M40 84l26 4M40 98l26-3M160 84l-26 4M160 98l-26-3" fill="none" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/>`;
export const cat = (label) => svg('0 0 200 200', CAT, label);

/* ---- Zıt sıfatlar ----
   Büyük/küçük ve uzun/kısa ancak karşılaştırınca anlaşılır: ikisi de çizilir, anlatılan renkli, öbürü soluktur. */
const ground = `<path d="M10 193h240" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>`;
const duo = (a, b, first) => ground + `<g${first ? '' : ' opacity=".22"'}>${a}</g><g${first ? ' opacity=".22"' : ''}>${b}</g>`;
const person = (x, k) => `<g transform="translate(${x} 192) scale(${k})"><rect x="-19" y="-80" width="17" height="80" rx="6" fill="${C.ink}"/><rect x="2" y="-80" width="17" height="80" rx="6" fill="${C.ink}"/><rect x="-37" y="-134" width="14" height="60" rx="7" fill="${SKIN.a[1]}"/><rect x="23" y="-134" width="14" height="60" rx="7" fill="${SKIN.a[1]}"/><rect x="-26" y="-138" width="52" height="66" rx="13" fill="${C.blue}"/><circle cy="-158" r="21" fill="${SKIN.a[0]}"/><path d="M-22-156c-3-20 8-28 22-28s25 8 22 28c-4-8-9-12-14-13-9 3-18 2-23 0-4 3-6 7-7 13Z" fill="#5a3320"/><circle cx="-7" cy="-156" r="2.600" fill="${C.ink}"/><circle cx="7" cy="-156" r="2.600" fill="${C.ink}"/></g>`;
const carG = (old) => `<path d="M24 150v-34q0-12 14-14l26-5 26-34q6-8 16-8h52q10 0 16 7l28 35 30 7q14 3 14 16v30Z" fill="${old ? '#b07a4a' : C.blue}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M80 97l20-26q3-4 8-4h16v30ZM134 67h22q5 0 8 4l20 26h-50Z" fill="${old ? '#d9d5cf' : '#dff0ff'}" stroke="${C.ink}" stroke-width="3.500" stroke-linejoin="round"/>${[74, 186].map((x) => `<circle cx="${x}" cy="152" r="23" fill="${C.ink}"/><circle cx="${x}" cy="152" r="9" fill="${old ? '#8d8a94' : '#fff'}"/>`).join('')}`
  + (old ? `<path d="M36 124q12-8 22 0t18 0v12H36ZM204 116q14 4 18 16l-22 2Z" fill="#7d4e2a"/><path d="M146 67l10 12-6 8 8 10" fill="none" stroke="${C.ink}" stroke-width="3"/><path d="M118 108l10 10-8 8 10 12" fill="none" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/><g fill="#c6c8d6"><circle cx="16" cy="118" r="9"/><circle cx="8" cy="96" r="12"/><circle cx="22" cy="72" r="15"/></g>`
    : `<g fill="${C.sun}" stroke="${C.ink}" stroke-width="2.500" stroke-linejoin="round"><path d="M40 28l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z"/><path d="M216 26l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z"/></g>`);
const thermo = (hot) => `<rect x="48" y="14" width="40" height="140" rx="20" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle cx="68" cy="160" r="30" fill="${hot ? '#f07800' : '#3f9bff'}" stroke="${C.ink}" stroke-width="5"/><path d="M68 ${hot ? 40 : 122}v36${hot ? 'v84' : ''}" stroke="${hot ? '#f07800' : '#3f9bff'}" stroke-width="16" stroke-linecap="round"/><path d="M98 44h12M98 70h12M98 96h12M98 122h12" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`
  + `<g transform="translate(186 92)">${hot ? `<circle r="29" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<path d="M0-41v-15" transform="rotate(${d})" stroke="#f07800" stroke-width="7" stroke-linecap="round"/>`).join('')}`
    : [0, 60, 120].map((d) => `<path d="M0-54V54M-13-44 0-31 13-44M-13 44 0 31 13 44" transform="rotate(${d})" fill="none" stroke="#3f9bff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
const stars = (n) => [0, 1, 2].map((i) => `<path transform="translate(${50 + i * 80} 104) scale(1.080)" d="M0-34 10-11 34-10 15 6 21 30 0 16-21 30-15 6-34-10-10-11Z" fill="${i < n ? C.sun : '#fff'}" stroke="${i < n ? C.ink : C.line}" stroke-width="4" stroke-linejoin="round"/>`).join('');
const sum = (t, size) => `<rect x="14" y="30" width="232" height="136" rx="10" fill="${C.ink}"/><text x="130" y="${98 + size * .35}" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="${size}" fill="#fff">${t}</text>`;
const ADJ = {
  big: () => duo(`<g transform="translate(-22 2)">${CAT}</g>`, `<g transform="translate(168 114) scale(.410)">${CAT}</g>`, true),
  small: () => duo(`<g transform="translate(-22 2)">${CAT}</g>`, `<g transform="translate(168 114) scale(.410)">${CAT}</g>`, false),
  tall: () => duo(person(76, 1), person(186, .58), true), short: () => duo(person(76, 1), person(186, .58), false),
  new: () => carG(false), old: () => carG(true), hot: () => thermo(true), cold: () => thermo(false), good: () => stars(3), bad: () => stars(1),
  easy: () => sum('2 + 2', 74), difficult: () => sum('793 + 86 + 5478', 31),
};
/** Sıfat resmi. "old" burada eski (araba) demektir; yaşlı kişi için oldMan(). */
export const adj = (word, label) => svg('0 0 260 200', ADJ[word](), label);
export const oldMan = (label) => svg('0 0 200 200', manG({ skin: 'a', hair: 'buzz', hairColor: '#c3c6d6', beard: true, glasses: true, shirt: '#6b6f8f' }) + `<path d="M80 62q20-6 40 0M84 71q16-4 32 0" fill="none" stroke="${SKIN.a[1]}" stroke-width="3.500" stroke-linecap="round"/>`, label);

/**
 * Piyon şeması: zamirleri cinsiyetsiz taşlarla anlatır.
 * list: [{x, on, speak, tag}]  on=zamirin gösterdiği kişi, speak=konuşan
 */
export function pawns(list, label) {
  const p = list.map(({ x, on, speak, tag, listen }) => {
    const f = on ? C.blue : '#fff', s = on ? C.blue : C.line;
    let g = `<g transform="translate(${x} 0)"><path d="M-23 150c0-34 10-46 23-46s23 12 23 46Z" fill="${f}" stroke="${s}" stroke-width="5" stroke-linejoin="round"/><circle cy="86" r="19" fill="${f}" stroke="${s}" stroke-width="5"/>`;
    if (speak) g += `<path d="M2 14h42a9 9 0 0 1 9 9v18a9 9 0 0 1-9 9H26L12 63V50H2a9 9 0 0 1-9-9V23a9 9 0 0 1 9-9Z" fill="${C.sun}"/><circle cx="12" cy="32" r="3.600" fill="${C.ink}"/><circle cx="23" cy="32" r="3.600" fill="${C.ink}"/><circle cx="34" cy="32" r="3.600" fill="${C.ink}"/>`;
    if (tag) g += `<rect x="-32" y="114" width="64" height="26" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="3"/><text y="133" text-anchor="middle" font-family="Ubuntu Sans Dersler, sans-serif" font-weight="800" font-size="18" fill="${C.ink}">${tag}</text>`;
    return g + '</g>';
  }).join('');
  return svg('0 0 260 156', p, label);
}
export const boxPawn = (label) => svg('0 0 260 156', `<g transform="translate(74 0)"><path d="M-23 150c0-34 10-46 23-46s23 12 23 46Z" fill="#fff" stroke="${C.line}" stroke-width="5"/><circle cy="86" r="19" fill="#fff" stroke="${C.line}" stroke-width="5"/><path d="M2 14h42a9 9 0 0 1 9 9v18a9 9 0 0 1-9 9H26L12 63V50H2a9 9 0 0 1-9-9V23a9 9 0 0 1 9-9Z" fill="${C.sun}"/><circle cx="12" cy="32" r="3.600" fill="${C.ink}"/><circle cx="23" cy="32" r="3.600" fill="${C.ink}"/><circle cx="34" cy="32" r="3.600" fill="${C.ink}"/></g><rect x="150" y="66" width="48" height="84" rx="9" fill="${C.blue}"/><rect x="157" y="77" width="34" height="58" rx="3" fill="#fff"/>`, label);

/* ---- Tam boy figür ----
   Açılar derece: 0 aşağı, 90 sağa, -90 sola, 180 yukarı. Kol ve bacak iki parçadır: [üst, alt].
   Figür sağa bakar; flip ile sola döner. L öndeki (sağ taraftaki), R arkadaki uzuvdur. */
export const POSES = {
  stand: { armL: [14, 8], armR: [-14, -8], legL: [6, 4], legR: [-6, -4] },
  walk: { lean: 4, armL: [-28, -10], armR: [28, 48], legL: [26, 8], legR: [-18, -38] },
  run: { lean: 14, armL: [-52, 34], armR: [44, 128], legL: [66, -6], legR: [-26, -84] },
  sit: { hip: [88, 134], armL: [36, 74], armR: [24, 66], legL: [86, 2], legR: [80, -4] },
  read: { hip: [88, 134], armL: [34, 112], armR: [22, 104], legL: [86, 2], legR: [80, -4] },
  jump: { hip: [100, 108], armL: [118, 158], armR: [-118, -158], legL: [44, -34], legR: [-44, 34] },
  wave: { armL: [108, 158], armR: [-14, -8], legL: [6, 4], legR: [-6, -4] },
  reach: { armL: [84, 92], armR: [66, 88], legL: [8, 4], legR: [-8, -4] },
  work: { armL: [40, 96], armR: [24, 88], legL: [6, 4], legR: [-6, -4] },
  carry: { lean: -5, armL: [42, 84], armR: [30, 80], legL: [16, 2], legR: [-12, -18] },
  climb: { armL: [116, 168], armR: [84, 160], legL: [78, 4], legR: [6, -10] },
  dance: { lean: -6, armL: [120, 172], armR: [-70, -140], legL: [30, -12], legR: [-16, -4] },
  kick: { lean: -8, armL: [-46, -24], armR: [58, 84], legL: [64, 48], legR: [-8, -14] },
  lie: { turn: -90, hip: [106, 150], armL: [10, 6], armR: [-6, -4], legL: [4, 2], legR: [-4, -2] },
};
/** props(p): eldeki ya da çevredeki eşyalar; p.handL, p.handR, p.head, p.hip, p.footL, p.footR = [x, y]. back arkaya, props öne çizilir. */
export function figureG(who = {}, pose = 'stand', { props, back, pants = C.ink, flip = false } = {}) {
  const P = { hip: [100, 126], lean: 0, ...(typeof pose === 'string' ? POSES[pose] : pose) };
  const go = ([x, y], a, l) => [x + Math.sin(a * Math.PI / 180) * l, y + Math.cos(a * Math.PI / 180) * l], n = (v) => Math.round(v * 10) / 10;
  const neck = go(P.hip, 180 - P.lean, 48), sh = go(P.hip, 180 - P.lean, 42), [skin, dark] = SKIN[who.skin || 'a'], shirt = who.outfit === 'chef' ? '#fff' : who.shirt || C.blue;
  const seg = (a, b, col, w) => `<path d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const line = who.outfit === 'chef' ? (a, b, w) => seg(a, b, C.ink, w + 3) : () => '';
  const arm = ([a, b], c) => { const e = go(sh, a, 25), h = go(e, b, 24); return [line(sh, e, 14) + seg(sh, e, shirt, 14) + seg(e, h, c, 11) + `<circle cx="${n(h[0])}" cy="${n(h[1])}" r="7.500" fill="${c}"/>`, h]; };
  const leg = ([a, b], c) => { const k = go(P.hip, a, 32), f = go(k, b, 31); return [seg(P.hip, k, c, 17) + seg(k, f, c, 15) + `<path d="M${n(f[0] - 7)} ${n(f[1] + 8)}v-7a7 7 0 0 1 12-4l9 5a5 5 0 0 1 2 6Z" fill="${C.pink}"/>`, f]; };
  const [aL, handL] = arm(P.armL, skin), [aR, handR] = arm(P.armR, dark), [lL, footL] = leg(P.legL, pants), [lR, footR] = leg(P.legR, pants);
  const pts = { handL, handR, footL, footR, hip: P.hip, head: go(neck, 180 - P.lean, 20) };
  const body = `${lR}${aR}${lL}${line(P.hip, sh, 30)}${seg(P.hip, sh, shirt, 30)}<g transform="translate(${n(neck[0])} ${n(neck[1] + 4)}) rotate(${P.lean}) scale(.4) translate(-100 -146)">${manG({ ...who, bust: false, outfit: who.outfit === 'chef' ? 'chef' : '' })}</g>`;
  // Kollar gövdenin önünde, eldeki eşya en önde.
  const all = `<g fill="none">${P.turn ? `<g transform="rotate(${P.turn} ${P.hip[0]} ${P.hip[1]})">${body}${aL}</g>` : body + aL}</g>`;
  const g = `${back ? back(pts) : ''}${all}${props ? props(pts) : ''}`;
  return flip ? `<g transform="translate(200 0) scale(-1 1)">${g}</g>` : g;
}
export const figure = (who, pose, opts = {}) => svg('0 0 200 200', figureG(who, pose, opts), opts.label);
