// Kullanım: node scripts/test.mjs [taban-adres]
// Testler birbirinden bağımsız parçalara bölünür ve ayrı Chrome'larda aynı anda koşar. --ders=N yalnızca o dersi sınar.
// Varsayılan olarak docs/ klasörünü file:// ile (sunucusuz) sınar. Adres verilirse yayındaki siteyi sınar.
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch, sleep } from './chrome.mjs';
import { ROOT, loadLessons } from './lessons.mjs';
import { curriculum, nextLesson } from '../src/curriculum.mjs';
import { pad2 } from '../src/templates/common.mjs';

const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const remote = process.argv.slice(2).find((a) => /^https?:/.test(a))?.replace(/\/?$/, '/'), part = arg('parca'), only = +arg('ders') || 0;
const base = remote || pathToFileURL(join(ROOT, 'docs/')).href;
let fail = 0, n = 0;
const ok = (c, name, info = '') => { n++; if (!c) fail++; console.log(`${c ? '  ok  ' : ' HATA '} ${name}${c ? '' : '  ' + (typeof info === 'string' ? info : JSON.stringify(info))}`); };
const all = await loadLessons();

/* ---- Koordinatör: parçaları paralel çalıştırır ---- */
if (!part) {
  const picked = all.filter((l) => !only || l.cur.n === only);
  const jobs = [['genel', 0], ...picked.flatMap((l) => ['yerlesim', 'cizim', 'isaretci', 'etkinlik', 'odev'].map((x) => [x, l.cur.n]))];
  let pass = 0, total = 0, broken = 0; const t0 = Date.now();
  const run = ([name, d]) => new Promise((r) => {
    const c = spawn(process.execPath, [fileURLToPath(import.meta.url), ...(remote ? [remote] : []), `--parca=${name}`, `--ders=${d}`]); let o = '';
    c.stdout.on('data', (x) => { o += x; }); c.stderr.on('data', (x) => { o += x; });
    c.on('close', (code) => { const m = o.match(/(\d+) \/ (\d+) test geçti/); if (m) { pass += +m[1]; total += +m[2]; } if (code) broken++; console.log(o.replace(/\n\d+ \/ \d+ test geçti\.\n?$/, '')); r(); });
  });
  const width = Math.max(1, Math.min(5, Math.floor(availableParallelism() / 2)));
  await Promise.all(Array.from({ length: width }, async () => { while (jobs.length) await run(jobs.shift()); }));
  console.log(`\n${pass} / ${total} test geçti (${Math.round((Date.now() - t0) / 1000)} sn).`); process.exit(broken || pass !== total ? 1 : 0);
}
const lessons = all.filter((l) => part === 'genel' || l.cur.n === only), general = part === 'genel';

/* ---- 1. İçerik kuralları ---- */
if (general) console.log('\nİçerik');
const known = new Set(), fresh = new Set(); // known: eski yol dahil her şey; fresh: yalnızca yenilenmiş derslerin kelimeleri
const norm = (w) => w.toLocaleLowerCase('en').replace(/’/g, "'");
const learn = (set, list) => list.forEach((w) => w.split(' ').forEach((x) => set.add(norm(x))));
for (const c of curriculum) {
  const L = all.find((l) => l.cur.n === c.n), own = L ? Object.values(L.words).flat() : [], renewed = !c.old && !c.review;
  learn(known, own);
  // Yenilenen ders yalnızca yenilenmiş derslere (ve 2-3'ün kelime planına) dayanabilir; doctor, Germany gibi eski kelimeler hata verir.
  learn(fresh, renewed ? own : c.words || []);
  if (!L) continue;
  L.allow = new Set(['grammar', 'vocabulary', 'reading', 'speaking', 'practice', ...(L.distractors || [])]); L.known = new Set(renewed ? fresh : known);
  // Geçiş: yeniden yazılan dersin eski kelimeleri, henüz yenilenmemiş derslerde bilinen sayılır; dersin kendisinde sayılmaz.
  learn(known, L.legacy || []);
}
const progress = existsSync(join(ROOT, 'PROGRESS.md')) ? readFileSync(join(ROOT, 'PROGRESS.md'), 'utf8') : '';
if (general) for (const [name, md] of [['CLAUDE.md', readFileSync(join(ROOT, 'CLAUDE.md'), 'utf8')], ['PROGRESS.md', progress]]) {
  const missing = curriculum.filter((c) => !(c.review && name === 'CLAUDE.md') && !md.includes(`| ${c.n} | ${c.grammar} | ${c.vocab} | ${c.ep.join(', ')} |`)).map((c) => c.n);
  ok(!missing.length, `${name} tablosu müfredatla aynı`, missing);
}
if (general) ok(new RegExp(`Sıradaki iş:\\*\\* Ders ${nextLesson.n}\\b`).test(progress), `PROGRESS.md sıradaki dersi doğru gösteriyor (${nextLesson.n})`);
if (general) for (const L of lessons) {
  const nn = L.cur.n;
  for (let s = 0; s < 5; s++) { const t = L.slides.filter((x) => x.sec === s).reduce((a, x) => a + x.min, 0); ok(t === 10, `Ders ${nn}: ${s + 1}. bölüm 10 dakika`, `${t} dk`); }
  ok(L.slides.every((s) => s.note), `Ders ${nn}: her slaytta öğretmen notu var`);
  ok(L.slides.filter((s) => L.cur.review ? s.body.includes('class="q tf"') : s.sec === 2 && s.body.includes('data-w="choice"')).every((s) => s.body.includes('class="text"')), `Ders ${nn}: okuma sorularında metin ekranda`);
  const filler = L.slides.filter((s) => /hatırla|ezber|sessiz sinema|canlandır|yüz ifadesi|ne öğrendin/i.test(s.title + s.lead + s.body)).map((s) => s.title); ok(!filler.length, `Ders ${nn}: hafıza ölçen ya da dolgu etkinlik yok`, filler);
  const nv = L.words.vocabulary.length, ns = L.words.support.length; const max = L.cur.review ? 24 : 14; ok(nv >= 10 && nv <= max && ns <= 8, `Ders ${nn}: 10-${max} hedef, en çok 8 destek kelimesi`, `${nv} / ${ns}`);
  const { mc, open } = L.hw;
  ok(mc.length >= 8 && open.length >= 3, `Ders ${nn}: ödevde test ve yazma soruları yeterli`);
  ok(mc.every((q) => q.ok >= 0 && q.ok < q.opts.length && q.why && new Set(q.opts).size === q.opts.length), `Ders ${nn}: test sorularının tek cevabı ve açıklaması var`);
  const c = [0, 1, 2].map((i) => mc.filter((q) => q.ok === i).length); ok(Math.min(...c) >= 2, `Ders ${nn}: doğru şıklar dengeli dağılmış`, c);
  ok(open.every((o) => o.answers.length === o.items.length && o.points), `Ders ${nn}: yazma sorularının cevabı ve puanı var`);
  const status = L.cur.old ? 'Yenilenecek' : 'Tamamlandı'; ok(new RegExp(`\\|\\s*${nn}\\s*\\|[^\\n]*${status}`).test(progress), `Ders ${nn}: PROGRESS.md durumu doğru (${status})`);
}

/* ---- 2. Gizli veri taraması ---- */
if (general) {
console.log('\nGizlilik');
const files = []; (function walk(d) { for (const f of readdirSync(d)) { if (f === '.git' || f === 'node_modules') continue; const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(ROOT);
const bad = files.filter((f) => /\.(mjs|js|css|html|md|txt|sh|json)$/.test(f) && /(ghp_|gho_|github_pat_|sk-[A-Za-z0-9]{16}|BEGIN [A-Z ]*PRIVATE KEY|[\w.+-]+@gmail\.com|\/home\/\w+\/)/.test(readFileSync(f, 'utf8').replace(/base64,[A-Za-z0-9+/=]+/g, '')) && !f.endsWith('scripts/test.mjs'));
ok(!bad.length, 'Anahtar, e-posta ya da kişisel yol yok', bad);
}

/* ---- 3. Tarayıcı ---- */
const chrome = await launch();
try {
  const p = await chrome.newPage();
  if (general) {
  console.log('\nAna sayfa  ' + base);
  await p.goto(base + 'index.html');
  ok(await p.js('document.querySelectorAll(".plan .step").length') === curriculum.length && curriculum.filter((c) => !c.review).length === 20, '20 ders ve ara dersler listeleniyor');
  ok(JSON.stringify(await p.js('[...document.querySelectorAll(".plan .step h2 span:first-child")].map(e=>e.textContent)')) === JSON.stringify(curriculum.map((c) => c.grammar)), 'Ana sayfa yeni müfredatı gösteriyor');
  ok(await p.js('document.querySelectorAll(".plan .step.ready").length') === lessons.filter((l) => !l.cur.old).length, 'Yenilenen dersler açık');
  ok(await p.js('document.querySelectorAll(".old .step").length') === lessons.filter((l) => l.cur.old).length, 'Yenilenmemiş dersler eski dersler listesinde');
  const links = await p.js('[...document.querySelectorAll("a")].map(a=>a.href.split("#")[0])');
  await p.goto(base + 'ogretmen/index.html'); links.push(...await p.js('[...document.querySelectorAll("a")].map(a=>a.href.split("#")[0])'));
  for (const l of new Set(links)) ok(remote ? (await fetch(l)).ok : existsSync(new URL(l)), 'Bağlantı: ' + l.slice(base.length));
  }

  if (!general) for (const L of lessons) {
    const nn = pad2(L.cur.n), url = `${base}dersler/${L.cur.slug}/index.html`;
    console.log(`\nDers ${L.cur.n}: ${part}`);
    await p.size(1366, 768); await p.s('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    // Başsız Chrome'da ses yoktur; okuma düğmeleri sahte bir ses motoruyla sınanır. İptal olayı gerçekteki gibi geç gelir.
    if (part === 'etkinlik') await p.s('Page.addScriptToEvaluateOnNewDocument', { source: `(()=>{let cur=null;window.TTS=[];
      Object.defineProperty(window,'speechSynthesis',{value:{get speaking(){return !!cur},pending:false,getVoices:()=>[{lang:'en-US',name:'t',voiceURI:'t',localService:true}],addEventListener(){},
        speak(u){cur=u;TTS.push(u.text)},cancel(){const u=cur;cur=null;if(u)setTimeout(()=>u.onerror?.({error:'canceled'}),30)},end(){const u=cur;cur=null;u?.onend?.()},lose(){cur=null}}});
      window.SpeechSynthesisUtterance=function(t){this.text=t}})()` });
    p.requests.length = 0; p.errors.length = 0; await p.goto(url);
    const ext = p.requests.filter((r) => !r.startsWith('data:') && r !== url && !r.endsWith('favicon.ico')); ok(!ext.length, 'Dış kaynak isteği yok (tek dosya, internetsiz)', ext);
    await p.js('localStorage.clear();sessionStorage.clear()'); await p.goto(url);
    await p.js('document.head.insertAdjacentHTML("beforeend","<style>*{transition:none!important;animation:none!important}</style>")');
    const count = await p.js('document.querySelectorAll(".slide").length');
    const S = 'JSON.parse(JSON.stringify(__ders.ink.strokes()))', px = (sel, x, y) => p.js(`(()=>{const c=document.querySelector("${sel}"),d=c.width/innerWidth;return [...c.getContext("2d").getImageData(${x}*d,${y}*d,1,1).data]})()`);
    const line = (x0, y0, x1, y1, k = 30) => Array.from({ length: k + 1 }, (_, i) => [x0 + (x1 - x0) * i / k, y0 + (y1 - y0) * i / k]);
    if (part === 'yerlesim') {
    for (const [w, h] of [[1280, 720], [1366, 768], [1920, 1080], [1280, 1024]]) {
      await p.size(w, h); await sleep(60); const over = [];
      for (let i = 0; i < count; i++) {
        const m = await p.js(`(()=>{__ders.show(${i});const s=document.querySelector(".slide:not([hidden])");s.querySelectorAll("[data-w=reveal]").forEach(e=>e.classList.add("open"));s.querySelectorAll("[data-w=choice]").forEach(e=>e.classList.add("done"));const r=s.getBoundingClientRect(),b=s.querySelector(".body");let m=0;s.querySelectorAll("*").forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&!e.closest(".vh,svg"))m=Math.max(m,q.bottom-r.bottom,q.right-r.right)});return Math.max(m,b.scrollHeight-b.clientHeight)})()`);
        if (m > 1) over.push(`slayt ${i + 1}: ${Math.round(m)}px`);
      }
      ok(!over.length, `${w}x${h}: ${count} slaytta taşma yok (cevaplar açıkken)`, over);
    }
    const words = await p.js(`(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),o=[];let t;while(t=w.nextNode()){const e=t.parentElement;if(!e.closest('script,style,template,svg')&&e.closest('[lang]').lang==='en')o.push(t.data)}return [...document.querySelectorAll('[lang=en].w')].map(x=>x.textContent).concat(o)})()`);
    const cards = new Set(await p.js(`[...document.querySelectorAll('.w b')].flatMap(b=>[...b.parentElement.childNodes].map(n=>n.textContent.toLowerCase()))`));
    const unknown = [...new Set(words.join(' ').match(/[\p{L}]+(?:[’'][\p{L}]+)?/gu).filter((x) => x.length > 1 && !L.known.has(norm(x)) && !L.allow.has(norm(x)) && !cards.has(norm(x))))];
    ok(!unknown.length, 'Öğretilmemiş İngilizce kelime yok', unknown);
    // araç çubuğu sığıyor mu
    await p.size(1280, 720); await sleep(60); ok(await p.js('(()=>{const b=document.querySelector(".bar");return b.scrollWidth<=b.clientWidth})()'), '1280 genişlikte araç çubuğu sığıyor');
    await p.size(1100, 700); await sleep(60); ok(await p.js('(()=>{const b=document.querySelector(".bar");return b.scrollWidth<=b.clientWidth})()'), '1100 genişlikte araç çubuğu sığıyor');

    }
    if (part === 'cizim') {
    // gezinme
    await p.goto(url); await p.size(1366, 768); await sleep(60);
    await p.key('ArrowRight', 'ArrowRight', 39); await p.key('ArrowRight', 'ArrowRight', 39); ok(await p.js('document.querySelector(".count").textContent') === `3 / ${count}`, 'Ok tuşlarıyla slayt geçişi');

    // çizim
    await p.key('p', 'KeyP', 80); await p.drag(line(20, 700, 1340, 700));
    let st = await p.js(S); ok(st.length === 1 && st[0].t === 'pen' && st[0].p.length > 30, 'Kalem, sayfanın kenarlarında da çiziyor');
    ok((await px('.ink.pn', 700, 700))[3] > 200, 'Çizgi ekranda görünüyor');
    await p.js('document.querySelector("[data-for=pen][data-color=\\"#e0201b\\"]").click()'); await p.js('document.querySelector("[data-w-i=\\"2\\"]").click()');
    await p.drag(line(300, 300, 600, 300)); st = await p.js(S); const c1 = await px('.ink.pn', 450, 300);
    ok(st[1].c === '#e0201b' && st[1].w === 9 && c1[0] > 200 && c1[1] < 60, 'Renk ve kalınlık değişiyor', c1);
    await p.key('h', 'KeyH', 72); await p.drag(line(300, 400, 600, 400)); ok((await p.js(S))[2]?.t === 'hl' && (await px('.ink.hl', 450, 405))[3] > 200, 'Fosforlu kalem ayrı katmanda çiziyor');
    await p.key('e', 'KeyE', 69); await p.drag(line(450, 280, 450, 320, 6)); st = await p.js(S);
    ok(st.length === 4 && (await px('.ink.pn', 450, 300))[3] === 0 && (await px('.ink.pn', 350, 300))[3] > 200, 'Silgi yalnızca değdiği yeri siliyor', st.length);
    await p.key('z', 'KeyZ', 90, 2); ok((await p.js(S)).length === 3 && (await px('.ink.pn', 450, 300))[3] > 200, 'Geri al (Ctrl+Z)');
    await p.key('y', 'KeyY', 89, 2); ok((await p.js(S)).length === 4, 'Yinele (Ctrl+Y)');
    await p.size(1920, 1080); await sleep(80); const q = await p.js('(()=>{const r=document.querySelector(".stage").getBoundingClientRect(),s=r.width/1600,a=__ders.ink.strokes()[1].p;return [Math.round(a[3]*s+r.left),Math.round(a[4]*s+r.top)]})()');
    ok((await px('.ink.pn', q[0], q[1]))[3] > 100, 'Ekran boyutu değişince çizim yerinde kalıyor'); await p.size(1366, 768); await sleep(60);
    await p.key('ArrowRight', 'ArrowRight', 39); ok((await p.js(S)).length === 0, 'Her slaydın çizimi ayrı'); await p.key('ArrowLeft', 'ArrowLeft', 37); ok((await p.js(S)).length === 4, 'Geri dönünce çizim duruyor');
    await p.js('document.querySelector("[data-a=clear]").click()'); ok((await p.js(S)).length === 0, 'Temizle'); await p.key('z', 'KeyZ', 90, 2); ok((await p.js(S)).length === 4, 'Temizleme geri alınabiliyor');
    await p.key('b', 'KeyB', 66); ok(await p.js('getComputedStyle(document.querySelector(".board")).display') === 'block' && (await p.js(S)).length === 0, 'Boş tahta'); await p.key('b', 'KeyB', 66);
    await p.js('document.querySelector("[data-a=fs]").click()'); await sleep(500); ok(await p.js('!!document.fullscreenElement'), 'Tam ekran açılıyor'); await p.js('document.exitFullscreen()'); await sleep(300);
    await p.key('v', 'KeyV', 86);

    }
    if (part === 'isaretci') {
    // Kalemle düğmeye basma ve sayfa içi işaretçi
    const TOOLS = [['select', 'v', 'arrow'], ['laser', 'l', 'laser'], ['pen', 'p', 'pen'], ['hl', 'h', 'hl'], ['eraser', 'e', 'eraser']];
    const setT = (t) => p.key(t, 'Key' + t.toUpperCase(), t.toUpperCase().charCodeAt(0)), nStroke = async () => (await p.js(S)).length;
    const ptr = () => p.js(`new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))).then(()=>{const e=document.querySelector('.ptr'),m=new DOMMatrix(getComputedStyle(e).transform),v=[...e.children].some(c=>{const s=getComputedStyle(c);return s.display!=='none'&&s.opacity!=='0'});return {k:e.dataset.kind,parts:[...e.children].filter(c=>getComputedStyle(c).display!=='none'&&!c.matches('.ring')).map(c=>c.className.baseVal??c.className).join(),on:e.classList.contains('on'),see:!e.hidden&&v,x:Math.round(m.e),y:Math.round(m.f),sys:getComputedStyle(document.elementFromPoint(m.e,m.f)||document.body).cursor}})`);
    const good = (s, x, y, k) => s.see && s.sys === 'none' && Math.abs(s.x - x) < 2 && Math.abs(s.y - y) < 2 && (!k || s.k === k);
    const slide = await p.js('[...document.querySelectorAll(".slide")].findIndex(s=>s.querySelector(".card-face"))');
    const reset = async () => { await p.js(`__ders.show(${slide});__ders.ink.clear();document.querySelectorAll('.card-face').forEach(e=>e.classList.remove('open'))`); await sleep(20); };
    ok(await p.js('document.querySelector(".ptr").hidden&&getComputedStyle(document.body).cursor!=="none"'), 'Hareketten önce sistem imleci gizlenmiyor');
    await reset(); const [bx, by] = await p.js('(()=>{const r=document.querySelector(".slide:not([hidden]) .card-face").getBoundingClientRect();return [Math.round(r.left+r.width/2),Math.round(r.top+r.height/2)]})()');
    const isOpen = () => p.js('document.querySelector(".slide:not([hidden]) .card-face").classList.contains("open")'), ex = 1330, ey = 660;
    for (const [t, k, kind] of TOOLS) {
      await reset(); await setT(k); await p.hover(ex, ey); const free = await ptr(); await p.hover(bx, by); const over = await ptr();
      ok(good(free, ex, ey, kind) && !free.on && good(over, bx, by, t === 'laser' ? 'laser' : 'hand') && over.on, `${t}: işaretçi görünüyor, düğme üstünde şekil değişiyor`, [free, over]);
      await p.drag([[bx, by]]); ok(await isOpen() && await nStroke() === 0, `${t}: kalemle dokununca düğmeye basılıyor, iz kalmıyor`);
      await reset(); await p.click(bx, by); ok(await isOpen() && await nStroke() === 0, `${t}: fareyle de basılıyor`);
    }
    const dots = []; for (const k of ['p', 'h', 'e']) { await reset(); await setT(k); await p.hover(ex, ey); const s = await ptr(); if (s.parts !== 'dot') dots.push([k, s.parts]); }
    ok(!dots.length, 'Kalem, fosforlu ve silgide işaretçi yalnızca nokta', dots);
    // Tam ekran katmanlar boşken gizli olmalı; görünür kalırlarsa her işaretçi hareketi yavaşlar.
    const layers = () => p.js('[...document.querySelectorAll(".ink, .trail")].filter(c=>getComputedStyle(c).display!=="none").map(c=>c.className).join()');
    await reset(); const l0 = await layers(); await setT('p'); await p.drag(line(300, ey, 500, ey)); const l1 = await layers(); await setT('h'); await p.drag(line(300, ey + 20, 500, ey + 20)); const l2 = await layers(); await p.js('__ders.ink.clear()'); const l3 = await layers();
    ok(l0 === '' && l1 === 'ink pn' && l2 === 'ink hl,ink pn' && l3 === '', 'Boş çizim katmanları gizli, çizince görünüyor', [l0, l1, l2, l3]);
    await reset(); await setT('p'); await p.drag(line(bx, by, bx + 5, by + 4, 3)); ok(await isOpen() && await nStroke() === 0, 'Titrek dokunuş da düğmeye basıyor');
    await reset(); await p.drag(line(bx, by, bx + 160, by, 12)); let d = await p.js(S); const pn = await px('.ink.pn', bx + 3, by);
    ok(!await isOpen() && d.length === 1 && pn[3] > 200, 'Düğmenin üstünden sürükleyince baştan itibaren çiziyor', [d.length, pn]);
    await p.drag([[bx + 20, by - 25]]); ok(!await isOpen() && await nStroke() === 2, 'Yazının hemen yanındaki nokta (i, nokta) yazı sayılıyor');
    await sleep(900); ok((await ptr()).k === 'hand', 'Yazı bitince işaretçi kendiliğinden ele dönüyor', await ptr());
    await p.drag([[bx + 20, by + 50]]); ok(await isOpen() && await nStroke() === 2, 'Yazı bitince aynı düğmeye yeniden basılabiliyor');
    await reset(); await p.drag(line(bx - 40, by, bx + 40, by, 10)); await setT('e'); await p.drag([[bx, by]]); ok(!await isOpen() && await nStroke() === 2, 'Silgi, düğmenin üstündeki yazıya dokununca siliyor', await nStroke());

    // işaretçi hiçbir geçişte kaybolmaz: hareket etmeden araç, slayt ve tahta değişimi
    await reset(); const lost = []; await p.hover(ex, ey);
    for (const [a, ka] of TOOLS) for (const [b, kb, kind] of TOOLS) { await setT(ka); await setT(kb); const s = await ptr(); if (!good(s, ex, ey, kind)) lost.push([a, b, s]); }
    for (const [, k] of TOOLS) for (const [key, code, vk] of [['ArrowRight', 'ArrowRight', 39], ['ArrowLeft', 'ArrowLeft', 37], ['b', 'KeyB', 66], ['b', 'KeyB', 66]]) { await setT(k); await p.key(key, code, vk); const s = await ptr(); if (!good(s, ex, ey)) lost.push([k, key, s]); }
    ok(!lost.length, 'Araç, slayt ve tahta değişince işaretçi kaybolmuyor', lost.slice(0, 3));
    const back = []; for (const [, k] of TOOLS.slice(1)) {
      await p.js('__ders.show(1)'); await setT(k); await p.hover(400, 650);
      const [sx, sy] = await p.js('(()=>{const r=document.querySelector("[data-tool=select]").getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()');
      await p.hover(sx, sy, 'mouse'); const s1 = await ptr(); await p.click(sx, sy); await p.hover(ex, ey, 'mouse'); const s2 = await ptr(); if (!good(s1, sx, sy, 'hand') || !good(s2, ex, ey, 'arrow')) back.push([k, s1, s2]);
    }
    ok(!back.length, 'Araç çubuğundan oka dönünce işaretçi görünüyor', back);
    const miss = []; for (const [x, y] of [[100, 18], [700, 18], [30, 740], [683, 740], [1340, 740], [5, 400]]) { await p.hover(x, y); const s = await ptr(); if (!good(s, x, y)) miss.push([x, y, s]); }
    ok(!miss.length, 'İşaretçi bölüm şeridinde, çubukta ve kenarda da görünüyor', miss);

    // yarıda kesilen çizgi
    await reset(); await setT('p');
    await p.press(300, ey); await p.s('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 380, y: ey, button: 'left', buttons: 1, pointerType: 'pen', force: .6 });
    await p.key('ArrowRight', 'ArrowRight', 39); await p.release(380, ey); ok(await nStroke() === 0, 'Çizerken slayt değişirse çizgi yeni slayta geçmiyor');
    await p.key('ArrowLeft', 'ArrowLeft', 37); ok(await nStroke() === 1, 'Yarım kalan çizgi kendi slaydında duruyor'); await p.drag(line(300, ey - 40, 500, ey - 40)); ok(await nStroke() === 2, 'Kesintiden sonra kalem çalışmaya devam ediyor');

    // lazer
    const ink = () => p.js('(()=>{const c=document.querySelector(".trail");return c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(v=>v)})()');
    await reset(); await setT('l'); await p.drag(line(300, ey, 700, ey)); const t1 = await ink(); await sleep(1600); ok(t1 && !await ink() && await nStroke() === 0, 'Lazer iz gösteriyor, iz sönüyor ve slayta yazılmıyor', t1);
    await p.drag(line(300, ey, 700, ey)); await setT('p'); await sleep(60); ok(!await ink(), 'Araç değişince lazer izi ekranda kalmıyor');

    // ödev: yazı alanı
    await p.js('__ders.setMode("odev");document.querySelector(".hw textarea").scrollIntoView({block:"center"})'); await sleep(60); await setT('p');
    const [fx, fy] = await p.js('(()=>{const r=document.querySelector(".hw textarea").getBoundingClientRect();return [Math.round(r.left+60),Math.round(r.top+r.height/2)]})()');
    await p.hover(fx, fy); const ft = await ptr(); await p.drag([[fx, fy]]); ok(ft.k === 'text' && await p.js('document.activeElement===document.querySelector(".hw textarea")'), 'Ödevde kalemle yazı alanına girilebiliyor', ft);
    }
    if (part === 'etkinlik') {
    // etkinlikler: hepsi doğru cevapla tamamlanabiliyor mu
    const act = await p.js(`(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)],bad=[];
      q('[data-w=choice]').forEach(e=>{const w=q('.opts button',e).find(b=>b.textContent!==e.dataset.ok);w.click();if(e.classList.contains('done'))bad.push('yanlış kabul: '+e.textContent);const b=q('.opts button',e).find(b=>b.textContent===e.dataset.ok);b?.click();if(!e.classList.contains('done'))bad.push(e.textContent)});
      q('[data-w=order]').forEach(e=>{const words=e.dataset.accept.split('|')[0].split(' ');words.forEach(w=>q('.order-bank .t',e).find(b=>b.textContent===w)?.click());if(!e.classList.contains('ok'))bad.push(e.dataset.accept)});
      q('[data-w=match]').forEach(e=>{q('.match-pics button',e).forEach(b=>{b.click();q('.match-words button',e).find(x=>x.dataset.k===b.dataset.k).click()});if(q('.match-pics .done',e).length!==q('.match-pics button',e).length)bad.push('eşleştirme')});
      q('[data-w=builder]').forEach(e=>q('.g button',e).forEach(b=>{b.click();if(q('.sent',e)[0].textContent.indexOf(b.textContent+' '+b.dataset.v)!==0)bad.push('kurucu '+b.textContent)}));
      q('[data-w=machine]').forEach(e=>{const d=JSON.parse(q('script',e)[0].textContent);for(let i=0;i<d.length*2;i++){q('.m-show',e)[0].click();if(!/^(am|is|are|.+)$/.test(q('.m-v',e)[0].textContent)||q('.m-v',e)[0].textContent==='?')bad.push('makine');q('.m-next',e)[0].click()}});
      return bad})()`); ok(!act.length, 'Bütün ders etkinlikleri çalışıyor', act);

    // sesli okuma
    const read = await p.js('[...document.querySelectorAll(".slide")].findIndex(s=>s.querySelector(".text"))');
    const say = (i) => p.js(`document.querySelectorAll('.slide:not([hidden]) .say')[${i}].click()`), tts = () => p.js(`({on:[...document.querySelectorAll('.say')].filter(b=>b.classList.contains('on')).map(b=>[...document.querySelectorAll('.slide:not([hidden]) .say')].indexOf(b)),n:TTS.length,sp:speechSynthesis.speaking,label:document.querySelector('.slide:not([hidden]) .say').getAttribute('aria-label').split(':')[0]})`);
    await p.js(`__ders.show(${read})`); await say(0); await sleep(50); const a1 = await tts(); await say(0); await sleep(150); const a2 = await tts();
    ok(a1.sp && a1.on[0] === 0 && a1.label === 'Durdur' && !a2.sp && !a2.on.length && a2.n === a1.n && a2.label === 'Dinle', 'Okutma: ikinci basış durduruyor', [a1, a2]);
    await say(0); await sleep(50); await say(1); await sleep(200); const a3 = await tts(); ok(a3.sp && a3.on.length === 1 && a3.on[0] === 1, 'Okutma: başka düğmeye basınca ona geçiyor', a3);
    await say(1); await sleep(20); await say(1); await sleep(200); const a4 = await tts(); ok(a4.sp && a4.on[0] === 1, 'Okutma: durdurup hemen yeniden başlatılabiliyor', a4);
    await say(0); await say(0); await sleep(200); const a5 = await tts(); ok(!a5.sp && !a5.on.length, 'Okutma: hızlı çift basışta ses sonradan başlamıyor', a5);
    await say(0); await sleep(50); await p.js('speechSynthesis.end()'); ok(!(await tts()).on.length, 'Okutma: bitince düğme eski hâline dönüyor');
    await say(0); await sleep(900); await p.js('speechSynthesis.lose()'); await say(0); await sleep(50); ok((await tts()).sp, 'Okutma: bitiş olayı gelmese de düğme takılmıyor');
    await p.key('ArrowRight', 'ArrowRight', 39); await sleep(60); ok(!(await tts()).sp, 'Okutma: slayt değişince ses kesiliyor');
    await p.js(`__ders.show(${read});__ders.ink.setTool('pen')`); const [zx, zy] = await p.js('(()=>{const r=document.querySelector(".slide:not([hidden]) .say").getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()');
    await p.drag([[zx, zy]]); await sleep(50); const b1 = await tts(); await p.drag([[zx, zy]]); await sleep(150); const b2 = await tts(); ok(b1.sp && !b2.sp, 'Okutma: kalemle de başlatılıp durduruluyor', [b1, b2]);

    }
    if (part === 'odev') {
    // ödev
    await p.goto('about:blank'); await p.goto(url + '#odev'); ok(await p.js('getComputedStyle(document.querySelector(".hw")).display') === 'block' && await p.js('getComputedStyle(document.querySelector(".score")).display') === 'none', 'Ödev doğrudan bağlantıyla açılıyor');
    const N = L.hw.mc.length;
    await p.js('document.querySelector(".grade").click()'); ok(/boş/.test(await p.js('document.querySelector(".score span").textContent')), 'Boş sorular uyarı veriyor');
    await p.js('document.querySelectorAll(".mc").forEach((f,i)=>f.querySelectorAll("input")[i===0?(+f.dataset.ok+1)%3:+f.dataset.ok].click());document.querySelector(".grade").click()');
    ok(await p.js('document.querySelector(".score strong").textContent') === `${N - 1} / ${N}` && await p.js('document.querySelectorAll(".fb.bad").length') === 1, 'Otomatik değerlendirme doğru puan veriyor');
    await p.js('document.querySelector(".retry").click();document.querySelectorAll(".mc").forEach(f=>f.querySelectorAll("input")[+f.dataset.ok].click());document.querySelector(".grade").click()');
    ok(await p.js('document.querySelector(".score strong").textContent') === `${N} / ${N}`, 'Yeniden çözünce tam puan alınabiliyor');
    await p.js('(()=>{const t=document.querySelector(".hw textarea");t.value="I am happy.";t.dispatchEvent(new Event("input",{bubbles:true}));__ders.ink.setTool("pen")})()');
    await p.js('scrollTo(0,300)'); await sleep(60); await p.drag(line(30, 200, 500, 200)); const y0 = await p.js('__ders.ink.strokes()[0].p[1]+document.querySelector(".hw").getBoundingClientRect().top'); await p.js('scrollTo(0,350)'); await sleep(100);
    ok(Math.abs(y0 - 200) < 2 && (await px('.ink.pn', 250, 150))[3] > 100, 'Ödevde çizim yapılıyor ve sayfayla kayıyor', y0);
    const link = await p.js('(()=>{const a=document.querySelector(".hw a[download]");return [a.download,atob(a.href.split(",")[1]).slice(0,5),a.href.length]})()'); ok(link[1] === '%PDF-' && link[0].endsWith('.pdf'), 'Gömülü ödev PDF’i indirilebiliyor', link);
    ok((await p.pdf()).length > 20000, 'Öğrenci cevapları PDF’e yazdırılıyor');
    await p.goto('about:blank'); await p.goto(url + '#odev'); ok(await p.js('document.querySelector(".hw textarea").value') === 'I am happy.', 'Cevaplar sayfa yenilenince korunuyor');
    await p.goto(base + 'index.html'); ok((await p.js(`document.querySelector('.done-tag[data-l="${nn}"]').textContent`)).includes(`${N} / ${N}`), 'Ana sayfada ödev sonucu görünüyor');

    }
    if (part === 'yerlesim') {
    // telefon
    await p.size(390, 844, true); await p.goto('about:blank'); await p.goto(url); await sleep(80); ok(await p.js('document.documentElement.scrollWidth<=innerWidth'), 'Telefonda yatay taşma yok', await p.js('[...document.querySelectorAll(".slide *")].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest("svg,.vh")).slice(0,4).map(e=>e.className+":"+e.textContent.slice(0,20))'));
    }
    ok(!p.errors.length, 'Tarayıcı hatası yok', p.errors);
  }
} finally { await chrome.close(); }
console.log(`\n${n - fail} / ${n} test geçti.`); process.exit(fail ? 1 : 0);
