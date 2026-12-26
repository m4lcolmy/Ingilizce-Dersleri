// Kullanım: node scripts/build.mjs        → tüm hazır dersleri docs/ altına üretir.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch } from './chrome.mjs';
import { ROOT, loadLessons } from './lessons.mjs';
import { pad2, lessonName } from '../src/templates/common.mjs';
import { lessonPage } from '../src/templates/lesson.mjs';
import { homeworkPrint, answerKey } from '../src/templates/print.mjs';
import { homePage, teacherPage } from '../src/templates/home.mjs';

const out = (p, data) => { const f = join(ROOT, 'docs', p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, data); console.log('yazıldı', 'docs/' + p, Math.round(data.length / 1024) + ' KB'); };
// PDF'e yazılan tarih sabitlenir; içerik değişmediyse çıktı da değişmez.
const stable = (buf) => Buffer.from(buf.toString('latin1').replace(/\(D:\d{14}/g, '(D:20260101000000'), 'latin1');
const lessons = await loadLessons();
const chrome = await launch();
const footer = (t) => ({ displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="font:8pt sans-serif;color:#55557d;width:100%;padding:0 16mm;display:flex;justify-content:space-between"><span>${t}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>` });
try {
  const p = await chrome.newPage();
  const toPdf = async (html, foot) => {
    const f = join(ROOT, 'docs', '.tmp.html'); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html);
    try { await p.goto(pathToFileURL(f).href); return stable(await p.pdf(footer(foot))); } finally { (await import('node:fs')).rmSync(f); }
  };
  for (const L of lessons) {
    const nn = pad2(L.cur.n), dir = `dersler/${L.cur.slug}`;
    const pdf = await toPdf(homeworkPrint(L), `İngilizce Dersleri, ${lessonName(L.cur)} ödevi`);
    const key = answerKey(L);
    out(`${dir}/ders-${nn}-odev.pdf`, pdf);
    out(`${dir}/index.html`, lessonPage(L, pdf.toString('base64')));
    out(`ogretmen/ders-${nn}-cevap-anahtari.html`, key);
    out(`ogretmen/ders-${nn}-cevap-anahtari.pdf`, await toPdf(key, `${lessonName(L.cur)} cevap anahtarı (öğretmen)`));
  }
  const ready = new Set(lessons.map((l) => l.cur.n));
  out('index.html', homePage(ready)); out('ogretmen/index.html', teacherPage(ready)); out('.nojekyll', '');
} finally { await chrome.close(); }
