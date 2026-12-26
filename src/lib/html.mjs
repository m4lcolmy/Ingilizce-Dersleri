// Ders içeriği yazarken kullanılan küçük HTML yardımcıları.
export const en = (s, cls = '') => `<span lang="en"${cls ? ` class="${cls}"` : ''}>${s}</span>`;
const plain = (s) => String(s).replace(/<[^>]+>/g, '');
const attr = (s) => plain(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** Renk kodlu cümle. parts: [['s','I'],['v','am'],['c','happy']]  s=özne v=fiil n=olumsuz c=geri kalan x=nötr */
export const sent = (parts, { end = '.', size = '', say = false, lang = 'en', cls = '' } = {}) => {
  const text = parts.map((p) => plain(p[1])).join(' ') + end;
  return `<span class="sent ${size} ${cls}" lang="${lang}">${parts.map(([r, w], i) => `<span class="t ${r}">${w}${i === parts.length - 1 ? end : ''}</span>`).join(' ')}</span>${say ? sayBtn(text) : ''}`;
};
export const sayBtn = (text) => `<button class="say" type="button" data-say="${attr(text)}" aria-label="Dinle: ${attr(text)}"><svg viewBox="0 0 24 24" aria-hidden="true"><g class="i-play"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></g><rect class="i-stop" x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg></button>`;

/** Okuma metni. Her paragrafın kendi dinleme düğmesi vardır. */
export const passage = (paras) => `<div class="text" lang="en">${paras.map((p) => `<p>${p} ${sayBtn(p)}</p>`).join('')}</div>`;
/** Metin solda, sorular sağda: öğrenci cevabı hatırlamaz, metinde bulur. */
export const withText = (paras, body) => `<div class="with-text">${passage(paras)}${body}</div>`;

/** Tıklayınca Türkçesi açılan kelime kartı. word içinde vurgulu hece <b> ile yazılır. */
export const wordCard = ({ art, word, tr, cls = '' }) => `<div class="card ${cls}"><button type="button" class="card-face" data-w="reveal" aria-expanded="false">${art}<span class="w" lang="en">${word}</span><span class="hid tr">${tr}</span></button>${sayBtn(plain(word))}</div>`;

/** Boşluk + seçenekler. before/after HTML olabilir. */
export const choice = ({ before = '', after = '', ok, opts, tr = '', lang = 'en' }) => `<div class="q" data-w="choice" data-ok="${attr(ok)}"><p class="q-s" lang="${lang}">${before} <span class="gap" aria-live="polite"></span>${after ? ' ' + after : ''}</p><div class="opts" lang="${lang}">${opts.map((o) => `<button type="button">${o}</button>`).join('')}</div>${tr ? `<p class="q-tr">${tr}</p>` : ''}</div>`;

/** Doğru / yanlış; yanlışsa doğrusu görünür. */
export const trueFalse = ({ s, ok, fix = '' }) => `<div class="q tf" data-w="choice" data-ok="${ok ? 'True' : 'False'}"><p class="q-s" lang="en">${s}</p><div class="opts" lang="en"><button type="button">True</button><button type="button">False</button></div><p class="fix" lang="en">${fix}</p></div>`;

/** Kelimeleri sıraya koy. words karışık sırada verilir; accept: kabul edilen cümle(ler). */
export const order = ({ words, accept, tr = '' }) => `<div class="order" data-w="order" data-accept="${attr([].concat(accept).join('|'))}">${tr ? `<p class="q-tr">${tr}</p>` : ''}<div class="order-line" lang="en" aria-live="polite"></div><div class="order-bank" lang="en">${words.map(([r, w]) => `<button type="button" class="t ${r}">${w}</button>`).join('')}</div></div>`;

/** Resim–kelime eşleştirme. */
export const match = (pairs, wordOrder) => `<div class="match" data-w="match"><div class="match-pics">${pairs.map((p) => `<button type="button" data-k="${attr(p.word)}">${p.tr ? `<span class="vh">Resim: ${p.tr}</span>` : ''}${p.art}<span class="slot" lang="en"></span></button>`).join('')}</div><div class="match-words" lang="en">${wordOrder.map((i) => `<button type="button" data-k="${attr(pairs[i].word)}">${pairs[i].word}</button>`).join('')}</div></div>`;

/** Tıklayınca açılan herhangi bir cevap. */
export const reveal = (shown, hidden, { lang = 'en', cls = '' } = {}) => `<button type="button" class="rev ${cls}" data-w="reveal" aria-expanded="false"><span class="rev-q">${shown}</span><span class="hid rev-a" lang="${lang}">${hidden}</span></button>`;

const mmss = (t) => `${Math.floor(t / 60)}.${String(t % 60).padStart(2, '0')}`;
/** Çizgi film sahnesine bağlantı: video kopyalanmaz, YouTube'da doğru saniyeden açılır (internet gerekir). from/to saniyedir. */
export const sceneLink = ({ id, from, to, text = 'Sahneyi YouTube’da aç', cls = '' }) => `<a${cls ? ` class="${cls}"` : ''} href="https://www.youtube.com/watch?v=${id}&amp;t=${from}s" target="_blank" rel="noopener">${text}: <span style="white-space:nowrap">${mmss(from)} – ${mmss(to)}</span></a>`;
/** İzleme kutusu: bağlantı ve adımlar. */
export const watch = ({ id, from, to, steps = [] }) => `<div class="watch">${sceneLink({ id, from, to, cls: 'act' })}${steps.length ? `<ol>${steps.map((x) => `<li>${x}</li>`).join('')}</ol>` : ''}</div>`;

export const slide = ({ sec, title, lead = '', body, note = '', min = 1, cls = '', titleLang = 'tr' }) => ({ sec, title, lead, body, note, min, cls, titleLang });
