import { page, css, js, pad2, LETTERS } from './common.mjs';
import { sections } from '../curriculum.mjs';

const I = {
  home: '<path d="M4 11 12 4l8 7M6 10v9h12v-9"/>', prev: '<path d="m15 5-7 7 7 7"/>', next: '<path d="m9 5 7 7-7 7"/>',
  select: '<path d="m6 3 13 8-6 1.500L10 19Z"/>', pen: '<path d="m4 20 1.200-5L16 4.200l3.800 3.800L9 18.800ZM13.500 6.700l3.800 3.800"/>',
  hl: '<path d="m9 14 7-10 5 3.500-7 10ZM9 14l5 3.500-2 2.500H6ZM3 21h18"/>', eraser: '<path d="M10 19 4.500 13.500a1.500 1.500 0 0 1 0-2L12 4l7.500 7.500L12 19ZM8 8l7.500 7.500M10 19h10"/>',
  undo: '<path d="M8 5 4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11h-3"/>', redo: '<path d="m16 5 4 4-4 4M20 9H10a5.500 5.500 0 0 0 0 11h3"/>',
  clear: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>', board: '<path d="M3 5h18v11H3ZM8 21l2-5M16 21l-2-5"/>',
  timer: '<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 2M10 2.500h4"/>', notes: '<path d="M5 4h14v16H5ZM8.500 9h7M8.500 13h7M8.500 17h4"/>',
  fs: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', hw: '<path d="m4 17 1-4L15 3l3 3L8 16ZM4 21h16"/>',
};
const ic = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const b = (a, icon, label, { text = '', cls = '', attr = '' } = {}) => `<button type="button" data-a="${a}" class="${cls}" title="${label}" aria-label="${label}" ${attr}>${ic(icon)}${text}</button>`;

const PEN = [['#1c1b4a', 'Lacivert'], ['#e0201b', 'Kırmızı'], ['#1f5fff', 'Mavi'], ['#0a8f4f', 'Yeşil'], ['#f07800', 'Turuncu'], ['#8a2be2', 'Mor']];
const HL = [['#ffe14d', 'Sarı'], ['#9df07a', 'Açık yeşil'], ['#ff9ed2', 'Pembe'], ['#8fdcff', 'Açık mavi']];
const colors = (set, arr) => `<div class="grp" data-set="${set}" role="group" aria-label="${set === 'pen' ? 'Kalem' : 'Fosforlu kalem'} rengi">${arr.map(([k, n]) => `<button type="button" class="col" data-for="${set}" data-color="${k}" style="--k:${k}" title="${n}" aria-label="${n}"><i></i></button>`).join('')}</div>`;

const bar = () => `<nav class="bar" aria-label="Ders araçları">
<div class="grp"><a class="b home" href="../../index.html" title="Ana sayfa" aria-label="Ana sayfa">${ic('home')}</a>
<span class="grp nav deck-only">${b('prev', 'prev', 'Önceki slayt (sol ok)')}<span class="count" aria-live="polite"></span>${b('next', 'next', 'Sonraki slayt (sağ ok)')}</span></div>
<div class="grp" role="group" aria-label="Çizim araçları">${[['select', 'Seç: düğmelere tıkla (V)'], ['pen', 'Kalem (P)'], ['hl', 'Fosforlu kalem (H)'], ['eraser', 'Silgi (E)']].map(([t, l]) => `<button type="button" data-tool="${t}" title="${l}" aria-label="${l}">${ic(t)}</button>`).join('')}</div>
${colors('pen', PEN)}${colors('hl', HL)}
<div class="grp" role="group" aria-label="Kalınlık">${[['6px', 'İnce'], ['11px', 'Orta'], ['18px', 'Kalın']].map(([d, l], i) => `<button type="button" class="thk" data-w-i="${i}" style="--d:${d}" title="${l}" aria-label="${l}"><i></i></button>`).join('')}</div>
<div class="grp">${b('undo', 'undo', 'Geri al (Ctrl+Z)')}${b('redo', 'redo', 'Yinele (Ctrl+Y)')}${b('clear', 'clear', 'Bu sayfadaki çizimleri temizle')}${b('board', 'board', 'Boş tahta (B)')}</div>
<div class="grp end"><span class="grp deck-only">${b('timer', 'timer', 'Bölüm süresi: başlat / duraklat', { text: '<b></b>', cls: 'timer' })}${b('notes', 'notes', 'Öğretmen notu (N). Ekran paylaşımında öğrenci de görür')}</span>
${b('odev', 'hw', 'Ödeve geç', { text: '<span class="lbl">Ödev</span>', cls: 'deck-only' })}${b('ders', 'board', 'Derse dön', { text: '<span>Derse dön</span>', cls: 'hw-only' })}
${b('fs', 'fs', 'Tam ekran (F)', { cls: 'fs' })}</div></nav>`;

const slideHtml = (s, i) => `<section class="slide ${s.cls}" data-sec="${s.sec}" aria-label="Slayt ${i + 1}"${i ? ' hidden' : ''}><header>${i ? `<h2${s.titleLang === 'en' ? ' lang="en"' : ''}>${s.title}</h2>` : `<h1>${s.title}</h1>`}${s.lead ? `<p class="lead">${s.lead}</p>` : ''}</header><div class="body">${s.body}</div><template class="note">${s.note}</template></section>`;

const homework = (L, pdf) => {
  const { cur, hw } = L;
  return `<main class="hw"><h1>Ödev ${cur.n}: <span lang="en">${L.meta.title}</span></h1><p class="sub">${hw.intro} Cevapların bu cihazda kendiliğinden saklanır.</p>
<div class="tools no-print"><a class="act" download="ders-${pad2(cur.n)}-odev.pdf" href="data:application/pdf;base64,${pdf}">Ödevi PDF olarak indir</a></div>
<div class="who"><label>Ad<input type="text" data-t="ad" autocomplete="off"></label><label>Tarih<input type="text" data-t="tarih" autocomplete="off"></label></div>
<h2>Bölüm 1: Test</h2><p class="sub">Doğru seçeneği işaretle. Sonra “Kontrol et” düğmesine bas.</p>
${hw.mc.map((m, i) => `<fieldset class="item mc" data-q="${i + 1}" data-ok="${m.ok}" data-why="${m.why.replace(/"/g, '&quot;')}"><legend>${i + 1}. ${m.q}</legend>${m.art || ''}${m.opts.map((o, k) => `<label lang="${m.optLang || 'en'}"><input type="radio" name="q${i + 1}" value="${k}"><span>${LETTERS[k]}) ${o}</span></label>`).join('')}<p class="fb" aria-live="polite"></p></fieldset>`).join('\n')}
<div class="tools no-print"><button type="button" class="act grade">Kontrol et</button><button type="button" class="act alt retry" hidden>Testi yeniden çöz</button></div>
<div class="score" role="status" hidden><strong></strong><span></span></div>
<h2>Bölüm 2: Yazma</h2><p class="sub">Bu bölümü öğretmenin değerlendirir.</p>
${hw.open.map((o, i) => `<div class="item open"><p class="stem">${i + 1}. ${o.q}</p>${o.art || ''}${o.items.map((it, k) => `<label class="sub-q">${it || `<span class="vh">${i + 1}. sorunun cevabı</span>`}${o.lines === 1 ? `<input type="text" lang="en" data-t="${i + 1}.${k}" autocomplete="off" spellcheck="false">` : `<textarea lang="en" data-t="${i + 1}.${k}" rows="${o.lines}" spellcheck="false"></textarea>`}<span class="print-ans" lang="en"></span></label>`).join('')}</div>`).join('\n')}
<div class="tools no-print"><button type="button" class="act print">Cevaplarımı PDF kaydet / yazdır</button></div>
<p class="sub no-print" style="margin-top:.6em">Açılan pencerede hedef olarak “PDF olarak kaydet” seç ve dosyayı öğretmenine gönder.</p></main>`;
};

export const lessonPage = (L, pdf) => page({
  title: `Ders ${L.cur.n}: ${L.meta.title}`, desc: `A0-A1 İngilizce, Ders ${L.cur.n}: ${L.cur.grammar}. ${L.cur.vocab}.`,
  style: css('base.css', 'lesson.css'), bodyAttr: `data-lesson="${pad2(L.cur.n)}"`, script: js('ink.js', 'lesson.js'),
  body: `<div class="strip" role="group" aria-label="Ders bölümleri">${sections.map((s) => `<button type="button"><span><span lang="en">${s.name}</span> <small>10 dk</small></span></button>`).join('')}</div>
<main class="stage deck-only">${L.slides.map(slideHtml).join('\n')}</main>
${homework(L, pdf)}
<div class="board"><p>Boş tahta. Kapatmak için B.</p></div>
<canvas class="ink hl" aria-hidden="true"></canvas><canvas class="ink pn" aria-hidden="true"></canvas><div class="ink-pad"></div><div class="nib"></div>
<aside class="notes deck-only" aria-label="Öğretmen notu"><b>Öğretmen notu</b><div></div></aside>
${bar()}`,
});
