// Proje illüstrasyonları. Hepsi kodla çizilen SVG'dir.
// KURAL: Kadın görseli çizilmez. Kadın kişiler yalnızca isim etiketiyle (nameTag) gösterilir.
const C = { ink: '#1c1b4a', blue: '#2f5bea', pink: '#d61f5c', sun: '#ffc527', wash: '#e3eaff', white: '#fff', line: '#aeb8e6' };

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
function manG({ skin = 'a', hair = 'short', hairColor = '#2b2233', shirt = C.blue, mood = 'neutral', beard = false, moustache = false, glasses = false, outfit = '' } = {}) {
  const [s1, s2] = SKIN[skin];
  let o = `<path d="M22 200c0-38 30-52 78-52s78 14 78 52Z" fill="${shirt}"/>`;
  if (outfit === 'doctor') o = `<path d="M22 200c0-38 30-52 78-52s78 14 78 52Z" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M80 148h40l-20 40Z" fill="#7fb0ff"/><path d="M76 150c-6 22 0 34 12 36M126 150c6 14 4 24-2 30" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><circle cx="122" cy="186" r="8" fill="${C.sun}" stroke="${C.ink}" stroke-width="3"/>`;
  if (outfit === 'teacher') o += `<path d="M82 148l18 16 18-16 6 10-24 16-24-16Z" fill="#fff"/><path d="M94 166h12l5 34H89Z" fill="${C.pink}"/>`;
  if (outfit === 'student') o += `<path d="M52 154c-4 14-4 30-2 46h16c-3-18-2-34 2-50ZM148 154c4 14 4 30 2 46h-16c3-18 2-34-2-50Z" fill="${C.ink}"/>`;
  if (outfit === 'chef') o = `<path d="M22 200c0-38 30-52 78-52s78 14 78 52Z" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M76 148q24 18 48 0l4 12q-28 18-56 0Z" fill="${C.pink}"/><circle cx="90" cy="184" r="3.5" fill="${C.ink}"/><circle cx="112" cy="184" r="3.5" fill="${C.ink}"/>`;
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

const svg = (vb, inner, label, cls = 'art') => `<svg class="${cls}" viewBox="${vb}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;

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
export const cat = (label) => svg('0 0 200 200', `<path d="M50 190c-6-50 14-72 50-72s56 22 50 72Z" fill="#e39a3b"/><path d="M52 50l-4-34 30 18h44l30-18-4 34c14 44-14 72-48 72S38 94 52 50Z" fill="#f0ad52"/><circle cx="80" cy="74" r="6" fill="${C.ink}"/><circle cx="120" cy="74" r="6" fill="${C.ink}"/><path d="M94 88h12l-6 7Z" fill="${C.pink}"/><path d="M100 95q-8 10-16 4M100 95q8 10 16 4M40 84l26 4M40 98l26-3M160 84l-26 4M160 98l-26-3" fill="none" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/>`, label);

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
