import { man, twoMen, cat, adj, oldMan } from '../../src/lib/art.mjs';
import { en, sent, sayBtn, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['not', "isn't", "aren't"],
  vocabulary: ['big', 'small', 'new', 'old', 'tall', 'short', 'young', 'hot', 'cold', 'good', 'bad', 'easy', 'difficult'],
  support: ['cat', 'but', 'very', 'English'],
  names: ['Pamuk'],
};

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = ["amn't", 'im'];

const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const two = (mood, label) => twoMen({ ...cast.plain, mood }, { ...cast.can, outfit: '', mood }, label);
const N = (s, v, o, opt) => sent([['s', s], ['v', v], ['n', 'not'], ['c', o]], opt);

const text = [
  'Pamuk is a <mark>cat</mark>. It is young. It is not big.',
  'It is <mark>very</mark> cold today. Pamuk is hungry and tired. It is not happy.',
  'Kerem is a driver. He is not hungry, <mark>but</mark> he is cold, too.',
  'Ali is a chef. He is not cold. He is happy.',
  '“Hello, Kerem! You are cold. Hello, Pamuk! You are hungry, <mark>but</mark> I am a chef!”',
];

const machine = [
  ['I', 'am not', 'old', 'Ben yaşlı değilim.'], ['He', 'is not', 'tall', 'O (erkek) uzun boylu değil.'], ['She', 'is not', 'a student', 'O (kadın) bir öğrenci değil.'],
  ['We', 'are not', 'angry', 'Biz kızgın değiliz.'], ['It', 'is not', 'cold', 'Hava soğuk değil.'], ['They', 'are not', 'young', 'Onlar genç değil.'],
  ['You', 'are not', 'short', 'Sen kısa boylu değilsin.'], ['It', 'is not', 'difficult', 'O (İngilizce) zor değil.'], ['He', 'is not', 'a driver', 'O (erkek) bir şoför değil.'],
  ['I', 'am not', 'sad', 'Ben üzgün değilim.'], ['She', 'is not', 'hungry', 'O (kadın) aç değil.'], ['It', 'is not', 'new', 'O (telefon) yeni değil.'],
];

export const meta = {
  title: 'Am Not, Is Not, Are Not',
  goals: ['“Değil” anlamını İngilizcede doğru yere koyarım.', `Kısa hâlleri kullanırım: ${en('I’m not, isn’t, aren’t')}.`, '13 yeni sıfatı zıddıyla birlikte öğrenirim.'],
  next: 'Am/Is/Are ile soru: “Sen öğrenci misin?”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Am not, is not'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${N('I', 'am', 'tired', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${c('murat', 'happy', 'Öğretmen Murat')}`,
    note: 'Selamlaş: “Hello! I am not tired today. I am happy.” Öğrenciden bugün nasıl olduğunu Ders 1’deki kalıpla söylemesini iste. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Bu kim, nasıl?', lead: 'Geçen dersten. İki cümle söyle, sonra resme dokun.',
    body: `<div class="pics">${[
      [c('kerem', 'angry', 'Kızgın bir şoför'), 'He is a driver.<br>He is angry.'], [c('can', 'sad', 'Üzgün bir öğrenci'), 'He is a student.<br>He is sad.'],
      [c('ali', 'hungry', 'Aç bir aşçı'), 'He is a chef.<br>He is hungry.'], [two('happy', 'İki mutlu adam'), 'They are happy.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: '“He driver” derse “is” parçasını sor. Hungry ile angry’yi art arda söylet; geçen dersin zor çiftidir.',
  }),
  slide({
    sec: 0, min: 2, title: '“Değil” sonda, not ortada', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Ben yorgun <span class="suf">değilim</span>.</span>${reveal('', N('I', 'am', 'tired'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Biz aç <span class="suf">değiliz</span>.</span>${reveal('', N('We', 'are', 'hungry'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">O (Ali) bir doktor <span class="suf">değil</span>.</span>${reveal('', N('He', 'is', 'a doctor'), { cls: 'solo' })}<span class="hint">Önce <b lang="en">is</b>, hemen arkasından <b lang="en">not</b>.</span>
      <span class="tr-s">Onlar üzgün <span class="suf">değil</span>.</span>${reveal('', N('They', 'are', 'sad'), { cls: 'solo' })}<span class="hint"><b lang="en">Are</b> yerinde kalır; <b lang="en">not</b> onun yerine geçmez.</span>
    </div>`,
    note: 'Dersin ana fikri: “değil” tek başına “am/is/are + not” demektir. Sık hata “I not tired” ya da “I tired not” olur. Kalemle “değil” ile “not” arasına çizgi çek; yer değiştirdiği görünsün.',
  }),
  slide({
    sec: 0, min: 2, title: 'Cümleyi olumsuz yap', lead: 'Cümleyi oku, olumsuzunu söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I am happy.', ['I', 'am', 'happy']], ['We are hungry.', ['We', 'are', 'hungry']], ['She is a student.', ['She', 'is', 'a student']], ['They are tired.', ['They', 'are', 'tired']], ['It is sad.', ['It', 'is', 'sad']],
    ].map(([a, b]) => reveal(en(a), N(...b))).join('')}</div>`,
    note: 'Am/is/are değişmez, yalnızca arkasına not gelir. Hızlı bitirirse ters yönde sor: sen olumsuzunu söyle, öğrenci olumlusunu.',
  }),
  slide({
    sec: 0, min: 1, title: 'Konuşurken kısalt', lead: 'Kısa hâlini söyle, sonra dokun.',
    body: `<div class="short" style="font-size:.86em">${[['You are not', 'You aren’t'], ['We are not', 'We aren’t'], ['They are not', 'They aren’t'], ['He is not', 'He isn’t'], ['She is not', 'She isn’t'], ['It is not', 'It isn’t'], ['I am not', 'I’m not']].map(([a, b]) => reveal(en(a), b)).join('')}
      <div class="tip" style="grid-column:span 2"><p>${en('<b>I</b>')} farklıdır: ${en('<b>I’m not</b>')}. ${en('Amn’t')} diye bir kısaltma kullanılmaz.</p></div></div>
      <div class="row" style="gap:1em">${sent([['s', 'He'], ['v', 'isn’t'], ['c', 'angry']], { size: 'big', say: false })}${sayBtn("He isn't angry.")}</div>`,
    note: '“He’s not”, “they’re not” da doğrudur; öğrenci söylerse kabul et. Uzun hâlini kullanırsa düzeltme.',
  }),
  slide({
    sec: 0, min: 2, title: 'Resme göre doğru mu, değil mi?', lead: 'Resme bak ve doğru kelimeyi seç.',
    body: `<div class="qs" style="--n:4">${[
      [c('plain', 'hungry', 'Aç bir adam'), 'He', 'hungry.', 'is', ['is', 'isn’t']], [c('kerem', 'neutral', 'Direksiyon tutan bir şoför'), 'He', 'a doctor.', 'isn’t', ['is', 'isn’t']],
      [c('ali', 'happy', 'Mutlu bir aşçı'), 'He', 'a chef.', 'is', ['is', 'isn’t']], [two('sad', 'İki üzgün adam'), 'They', 'happy.', 'aren’t', ['are', 'aren’t']],
    ].map(([art, a, b, ok, opts]) => `<div class="pq">${art}${choice({ before: a, after: b, ok, opts })}</div>`).join('')}</div>`,
    note: 'Olumsuz çıkan her resim için doğru cümleyi de iste: “He isn’t a doctor. He is a driver.” Dörtte üç doğruysa kelime bölümüne geç; değilse 3. slayta dön.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Sıfatlar ve zıtları', lead: 'Dinle, tekrar et, anlamını tahmin et. Yan yana duran iki kart birbirinin zıddıdır.',
    body: `<div class="cards" style="--n:6">${[['big', 'big', 'büyük'], ['small', 'small', 'küçük'], ['new', 'new', 'yeni'], ['old', 'old', 'eski'], ['tall', 'tall', 'uzun boylu'], ['short', 'short', 'kısa']]
      .map(([k, word, tr]) => wordCard({ art: adj(k), word, tr })).join('')}</div>
      <div class="tip"><p>Sıfat hiç değişmez: ${en('<b>He is tall.</b>')} ${en('<b>They are tall.</b>')}</p></div>`,
    note: 'Soluk çizim karşılaştırma içindir; kelime renkli olanı anlatır. Big boyut için, tall kişinin boyu içindir: “He is tall” (uzun boylu), “It is big” (büyük).',
  }),
  slide({
    sec: 1, min: 3, title: 'Sekiz sıfat daha', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:4">${[
      [c('can', 'neutral'), 'young', 'genç'], [oldMan(), 'old', 'yaşlı'], [adj('hot'), 'hot', 'sıcak'], [adj('cold'), 'cold', 'soğuk'],
      [adj('good'), 'good', 'iyi'], [adj('bad'), 'bad', 'kötü'], [adj('easy'), '<b>ea</b>sy', 'kolay'], [adj('difficult'), '<b>dif</b>ficult', 'zor'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>`,
    note: 'Old iki anlama gelir: kişi için yaşlı (zıddı young), eşya için eski (zıddı new). “Üşüyorum” = I am cold; Türkçedeki fiil İngilizcede sıfattır. Örnek ver: “English is easy!”',
  }),
  slide({
    sec: 1, min: 2, title: 'Zıddını bul', lead: 'Önce kutuya, sonra zıddına dokun.',
    body: match([['big', 'small'], ['tall', 'short'], ['hot', 'cold'], ['good', 'bad'], ['easy', 'difficult'], ['young', 'old']].map(([a, b]) => ({ word: b, art: `<span class="big-w" lang="en">${a}</span>` })), [4, 2, 5, 0, 3, 1]),
    note: 'Eşleşen her çiftle iki cümle iste: “It isn’t hot. It is cold.” Sonra sor: old’un öbür zıddı ne? (new)',
  }),
  slide({
    sec: 1, min: 2, title: 'Olumsuz cümle makinesi', lead: 'Cümleyi olumsuz tamamla ve tamamını söyle. Sonra cevabı gör.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: 'Bütün cevaplar olumsuzdur: am not, is not, are not. Kısa hâlleri de kabul et. Cevaptan sonra zıt sıfatla ikinci cümle iste: “He is not tall. He is short.”',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Resimlerde ne var?', lead: 'Bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [cat('Bir kedi'), 'Pamuk', 'Pamuk is a cat.'], [adj('cold', 'Düşük sıcaklık gösteren termometre ve kar tanesi'), '', 'It is cold.'], [c('kerem', 'neutral', 'Bir şoför'), 'Kerem', 'Kerem is a driver.'], [c('ali', 'happy', 'Mutlu bir aşçı'), 'Ali', 'Ali is a chef.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="${n ? 'en' : 'tr'}">${n || 'Hava'}</b>`, a)).join('')}</div>`,
    note: 'Cat = kedi yeni kelimedir, resimden ver. Hava için özne “it” olur: It is cold. Sonra sor: Sence kedi mutlu mu?',
  }),
  slide({
    sec: 2, min: 5, title: en('Pamuk is not happy'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read">${passage(text)}
    <div class="gloss">${cat('Kedi Pamuk')}<p><b lang="en">cat</b> kedi</p><p><b lang="en">very</b> çok</p><p><b lang="en">but</b> ama</p></div></div>`,
    note: 'Birinci okuma: sen oku, öğrenci takip etsin. İkinci: öğrenci okusun. İkinci paragrafta ilk “it” hava, son “it” Pamuk’tur. Hayvan için it kullanılır.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Pamuk is small.', ok: true }, { s: 'Pamuk is old.', ok: false, fix: 'Pamuk isn’t old.' }, { s: 'It is hot today.', ok: false, fix: 'It isn’t hot today.' },
      { s: 'Kerem is cold.', ok: true }, { s: 'Kerem is hungry.', ok: false, fix: 'Kerem isn’t hungry.' }, { s: 'Ali isn’t cold.', ok: true },
    ].map(trueFalse).join('')}</div>`),
    note: 'Metin ekranda kalır: amaç hatırlamak değil, metinde bulmak. İlk iki soruda cevap zıt sıfattan çıkar: not big = small, young = not old. Yanlış cümleyi iki cümleyle düzelttir: “Pamuk isn’t old. It is young.”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Kendini anlat: Ne değilsin?', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines">${[
        [['s', 'I'], ['v', 'am'], ['c', '<span class="blank"></span>']], [['s', 'I'], ['v', 'am'], ['n', 'not'], ['c', '<span class="blank"></span>']],
        [['s', 'I'], ['v', 'am'], ['n', 'not'], ['c', 'a <span class="blank"></span>']], [['s', 'It'], ['v', 'is'], ['n', 'not'], ['c', '<span class="blank"></span> today']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['tall', 'short', 'young', 'old', 'happy', 'tired', 'hungry', 'cold', 'hot', 'teacher', 'student', 'doctor', 'chef'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendinle örnek ver: “I am tall. I am not old. I am not a chef. It is not hot today.” Üçüncü satırda meslek, dördüncüde hava söylenir. Konuşurken kesme; hataları turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Yanlış cümleyi düzelt', lead: `Örnek: ${en('<b>He isn’t a teacher. He is a chef.</b>')} Söyledikten sonra dokun.`,
    body: `<div class="pics">${[
      [oldMan('Yaşlı bir adam'), 'He is young.', 'He isn’t young.<br>He is old.'], [c('kerem', 'neutral', 'Bir şoför'), 'He is a teacher.', 'He isn’t a teacher.<br>He is a driver.'],
      [adj('cold', 'Soğuk hava'), 'It is hot.', 'It isn’t hot.<br>It is cold.'], [two('sad', 'İki üzgün adam'), 'They are happy.', 'They aren’t happy.<br>They are sad.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Sonra öğrenci hakkında yanlış cümle söyle: “You are a chef.” Öğrenci düzeltsin: “I’m not a chef. I am a student.” Birden fazla öğrenci varsa birbirlerine sorsunlar.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Ben yaşlı değilim.', words: [['c', 'old'], ['n', 'not'], ['s', 'I'], ['v', 'am']], accept: 'I am not old' },
      { tr: 'O (Elif) bir öğrenci değil.', words: [['n', 'not'], ['c', 'student'], ['v', 'is'], ['s', 'She'], ['c', 'a']], accept: 'She is not a student' },
      { tr: 'Biz bugün üzgün değiliz.', words: [['c', 'sad'], ['v', 'are'], ['c', 'today'], ['s', 'We'], ['n', 'not']], accept: ['We are not sad today', 'today We are not sad'] },
      { tr: 'Murat ve Can kızgın değil.', words: [['v', 'are'], ['s', 'Can'], ['c', 'angry'], ['s', 'and'], ['n', 'not'], ['s', 'Murat']], accept: ['Murat and Can are not angry', 'Can and Murat are not angry'] },
    ].map(order).join('')}</div>`,
    note: 'Her cümle bitince öğrenci sesli okusun, sonra kısa hâliyle söylesin: “I’m not old.” Murat ve Can = they, bu yüzden are.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I not tired.', 'I <u>am</u> not tired.'], ['He is no old.', 'He is <u>not</u> old.'], ['They not are young.', 'They <u>are not</u> young.'], ['I amn’t cold.', '<u>I’m not</u> cold.'], ['Zeynep isn’t tall. He is short.', 'Zeynep isn’t tall. <u>She</u> is short.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk hata en sık olandır: not, am/is/are’ın yerine geçmez. No “hayır” demektir, cümlenin içinde not kullanılır. Son cümle geçen dersin he/she tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Ben aç değilim.', 'I am not hungry.'], ['O (Zeynep) yaşlı değil.', 'She is not old.'], ['Biz kızgın değiliz.', 'We are not angry.'], ['Bugün hava sıcak değil.', 'It is not hot today.'], ['İngilizce zor değil.', 'English is not difficult.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Kısa hâller de doğrudur: “I’m not hungry”, “She isn’t old”. Havadan söz ederken özne “it” olur. English her zaman büyük harfle başlar.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
