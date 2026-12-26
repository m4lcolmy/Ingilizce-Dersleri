import { page, css, pad2, lessonName } from './common.mjs';
import { curriculum, published } from '../curriculum.mjs';
import { sent } from '../lib/html.mjs';

const files = (c, dir) => `<a href="${dir}/ders-${pad2(c.n)}-odev.pdf" download>Ödev PDF’i</a><a href="${dir}/index.html" download="ders-${pad2(c.n)}.html">İnternetsiz kullanım için dersi indir</a><span class="done-tag" data-l="${pad2(c.n)}" hidden></span>`;
/** Yenilenmemiş dersler: planda “Hazırlanıyor” görünür, eski hâlleri ayrı listede açık kalır. */
const oldLessons = (ready) => published.filter((c) => c.old && ready.has(c.n));

export const homePage = (ready) => page({
  title: 'İngilizce Dersleri: A0’dan A1’e', desc: '20 derslik A0-A1 İngilizce programı. Her ders 50 dakika: slaytlar, etkinlikler ve ödev.',
  style: css('base.css', 'home.css'),
  body: `<div class="wrap"><header class="top"><h1>20 derste çizgi filmi altyazısız anla</h1>
<p>Hedefimiz “Assalamualaikum Iman” çizgi filmini altyazısız izlemek. Her dersin sonunda aşağıdaki cümlelerden birini kurabileceksin. Mavi parça özne, pembe parça fiil, sarı parça cümlenin geri kalanı.</p></header>
<main><ol class="steps plan">${curriculum.map((c) => {
    const ok = ready.has(c.n) && !c.old, s = sent(c.sentence, { end: c.end || '.' }), dir = `dersler/${c.slug}`;
    return `<li class="step ${ok ? 'ready' : 'soon'}"><span class="n">${c.tag || c.n}</span><div>${s}<h2><span lang="en">${c.grammar}</span> <span>${c.vocab}</span></h2>${ok ? `<p class="files">${files(c, dir)}</p>` : ''}</div>${ok
      ? `<div class="go"><a class="open" href="${dir}/index.html" aria-label="${lessonName(c)}: dersi aç">Dersi aç</a><a class="hwl" href="${dir}/index.html#odev" aria-label="${lessonName(c)}: ödevi yap">Ödevi yap</a></div>` : '<span class="soon-l">Hazırlanıyor</span>'}</li>`;
  }).join('\n')}</ol>
${oldLessons(ready).length ? `<section class="old"><h2>Eski dersler</h2><p>Önceki programın dersleri. Yenisi hazır olunca buradan kalkar.</p><ol class="steps">${oldLessons(ready).map((c) => `<li class="step"><span class="n">${c.n}</span><div><h3><span lang="en">${c.grammar}</span> <span>${c.vocab}</span></h3><p class="files"><a href="dersler/${c.slug}/index.html" aria-label="Eski ders ${c.n}: dersi aç">Dersi aç</a><a href="dersler/${c.slug}/index.html#odev" aria-label="Eski ders ${c.n}: ödevi yap">Ödevi yap</a>${files(c, `dersler/${c.slug}`)}</p></div></li>`).join('')}</ol></section>` : ''}</main>
<footer><span>Hazır ders: ${curriculum.filter((c) => !c.review && !c.old && ready.has(c.n)).length} / 20</span><a href="ogretmen/index.html">Öğretmen sayfası</a></footer></div>`,
  script: `document.querySelectorAll('.done-tag').forEach((t) => { try { const d = JSON.parse(localStorage.getItem('odev-' + t.dataset.l)); if (d && d.best != null) { t.textContent = 'Test sonucun: ' + d.best + ' / ' + d.total; t.hidden = false; } } catch {} });`,
});

export const teacherPage = (ready) => page({
  title: 'Öğretmen sayfası', style: css('base.css', 'home.css'), head: '<meta name="robots" content="noindex">\n',
  body: `<div class="wrap" style="max-width:860px"><header class="top"><h1>Öğretmen sayfası</h1><p>Cevap anahtarları, puanlama ve slayt slayt ders akışı. Bu sayfa herkese açıktır; bağlantısını öğrencilerle paylaşma.</p><p><a href="../index.html">Ana sayfaya dön</a></p></header>
<main><ol class="steps">${published.filter((c) => ready.has(c.n)).map((c) => `<li class="step"><span class="n">${c.tag || c.n}</span><div><h2 style="font-size:1.2rem;margin:0"><span lang="en">${c.grammar}</span>${c.old ? ' <span>eski ders</span>' : ''}</h2><p class="files"><a href="ders-${pad2(c.n)}-cevap-anahtari.html">Cevap anahtarını aç</a><a href="ders-${pad2(c.n)}-cevap-anahtari.pdf" download>PDF indir</a><a href="../dersler/${c.slug}/index.html">Dersi aç</a></p></div></li>`).join('')}</ol>
<h2 style="font-size:1.8rem;margin-bottom:.5em">Derste kısayollar</h2><p style="font-size:1.1rem;padding-bottom:60px">Sol ve sağ ok: slayt. F: tam ekran. V: seç, P: kalem, H: fosforlu kalem, E: silgi. Ctrl+Z: geri al, Ctrl+Y: yinele. B: boş tahta. N: öğretmen notu. Grafik tablet kaleminin silgi ucu doğrudan siler.</p></main></div>`,
});
