import { page, css, lessonName, LETTERS } from './common.mjs';
import { sections } from '../curriculum.mjs';

export const homeworkPrint = ({ cur, meta, hw }) => page({
  title: `${lessonName(cur)} ödev`, style: css('base.css', 'print.css'),
  body: `<div class="sheet"><h1>${cur.name ? 'Ödev' : `Ödev ${cur.n}`}: <span lang="en">${meta.title}</span></h1><p class="sub">${hw.intro}</p>
<div class="who"><span>Ad:</span><span>Tarih:</span></div>
<h2>Bölüm 1: Test</h2>
${hw.mc.map((m, i) => { const long = m.opts.join('').length > 45; const inner = `<p class="stem">${i + 1}. ${m.q}</p><div class="opts3 ${long ? 'long' : ''}" lang="${m.optLang || 'en'}">${m.opts.map((o, k) => `<span><i></i>${LETTERS[k]}) ${o}</span>`).join('')}</div>`; return `<div class="item ${m.art ? 'with-art' : ''}">${m.art ? `<div>${inner}</div>${m.art}` : inner}</div>`; }).join('')}
<h2>Bölüm 2: Yazma</h2>
${hw.open.map((o, i) => { const lines = o.items.map((it) => it ? `<div class="sq"><span>${it}</span><div class="wl"></div></div>` : '<div class="wl"></div>'.repeat(o.lines)).join(''); return `<div class="item ${o.art ? 'with-art' : ''}"><div><p class="stem">${i + 1}. ${o.q}</p>${lines}</div>${o.art || ''}</div>`; }).join('')}</div>`,
});

export const answerKey = ({ cur, meta, hw, slides, sections: own }) => {
  const secs = own || sections;
  const total = hw.mc.length * 2, open = hw.open.reduce((a, o) => a + o.points, 0);
  return page({
    title: `${lessonName(cur)} cevap anahtarı`, style: css('base.css', 'print.css'), head: '<meta name="robots" content="noindex">\n',
    body: `<div class="sheet"><h1>${lessonName(cur)} cevap anahtarı</h1><p class="sub">Öğretmen içindir. ${cur.grammar}. ${cur.vocab}.</p>
<p style="margin-top:3mm"><b>Puanlama:</b> test ${hw.mc.length} × 2 = ${total} puan, yazma ${open} puan. Toplam ${total + open} puan.</p>
<h2>Bölüm 1: Test</h2><table><thead><tr><th>Soru</th><th>Cevap</th><th>Neden?</th></tr></thead><tbody>${hw.mc.map((m, i) => `<tr><td>${i + 1}. ${m.q}</td><td class="ans" lang="${m.optLang || 'en'}">${LETTERS[m.ok]})&nbsp;${m.opts[m.ok]}</td><td>${m.why}</td></tr>`).join('')}</tbody></table>
<h2>Bölüm 2: Yazma</h2>${hw.open.map((o, i) => `<div class="item"><p class="stem">${i + 1}. ${o.q} <span class="sub">(${o.points} puan)</span></p>${o.items.map((it, k) => `<p>${it ? it + ' &nbsp; ' : 'Örnek cevap: '}<span class="ans" lang="en">${o.answers[k]}</span></p>`).join('')}${o.rubric ? `<p class="sub">${o.rubric}</p>` : ''}</div>`).join('')}
<h2>Sık yapılan hatalar</h2><table><thead><tr><th>Öğrenci der ki</th><th>Doğrusu</th><th>Neden ve ne yapmalı?</th></tr></thead><tbody>${hw.mistakes.map(([a, b, c]) => `<tr><td lang="en">${a}</td><td class="ans" lang="en">${b}</td><td>${c}</td></tr>`).join('')}</tbody></table>
<h2>Ders akışı (50 dakika)</h2><table><thead><tr><th>Slayt</th><th>Süre</th><th>Öğretmen notu</th></tr></thead><tbody>${slides.map((s, i) => `<tr><td class="num">${i + 1}</td><td class="num">${s.min} dk</td><td><b>${secs[s.sec].name}: ${s.title}</b><br>${s.note}</td></tr>`).join('')}</tbody></table></div>`,
  });
};
