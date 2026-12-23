import { man } from '../../src/lib/art.mjs';
import { thing, things, pic, pointAt } from '../../src/lib/art/esyalar.mjs';
import { en, sent, sayBtn, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast as base } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['this', 'that', 'these', 'those', 'tables', 'chairs', 'desks', 'boards', 'doors', 'windows', 'lamps', 'clocks', 'pictures', 'computers', 'pencils', 'notebooks', 'classrooms', 'books', 'pens', 'keys', 'phones', 'boxes', 'umbrellas', 'bags', 'oranges', 'students', 'friends'],
  vocabulary: ['table', 'chair', 'desk', 'board', 'door', 'window', 'lamp', 'clock', 'picture', 'computer', 'pencil', 'notebook', 'classroom'],
  support: ['six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'here'],
  names: [],
};

/* Hata bulma sorularında ve ödevde bilerek kullanılan yanlış yazımlar */
export const distractors = ['thats', 'thises'];

const cast = { ...base, kenji: { skin: 'a', hair: 'quiff', hairColor: '#17131f', shirt: '#d61f5c' } };
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
/* özne, fiil, kalan */
const S = (s, v, o, opt) => sent([['s', s], ['v', v], ['c', o]], opt);
/* What is this? kalıbı */
const Q = (v, s) => sent([['c', 'What'], ['v', v], ['s', s]], { end: '?' });

const text = [
  'Murat: “Hello, Kenji! <mark>This</mark> is an English classroom. <mark>These</mark> are new desks, and <mark>that</mark> is a big board.”',
  'Kenji: “What is this? Is it a notebook?” Murat: “No, it isn’t. It is a small computer.”',
  'Twelve students are <mark>here</mark> today. Kenji is tired. Eleven chairs? It is not good!',
  'Can: “Hello! I am Can. This is a box, but today it is a chair!”',
];

const machine = [
  ['This', 'is', 'a new computer', 'Bu yeni bir bilgisayar.'], ['These', 'are', 'pencils', 'Bunlar kurşun kalem.'], ['That', 'is', 'an old clock', 'Şu eski bir duvar saati.'],
  ['Those', 'are', 'big windows', 'Şunlar büyük pencereler.'], ['This door', 'is', 'old', 'Bu kapı eski.'], ['These chairs', 'are', 'small', 'Bu sandalyeler küçük.'],
  ['That lamp', 'is', 'new', 'Şu lamba yeni.'], ['Those desks', 'are', 'old', 'Şu sıralar eski.'], ['That', 'is', 'a good picture', 'Şu güzel bir resim.'],
  ['These notebooks', 'are', 'new', 'Bu defterler yeni.'], ['This table', 'is', 'big', 'Bu masa büyük.'], ['Those students', 'are', 'tired', 'Şu öğrenciler yorgun.'],
];

export const meta = {
  title: 'This, That, These, Those',
  goals: [`Yakındakini gösteririm: ${en('this, these')}.`, `Uzaktakini gösteririm: ${en('that, those')}.`, `Bilmediğim eşyanın adını sorarım: ${en('What is this?')}`],
  next: 'Benim, senin, onun: aile üyeleri',
};

const near1 = (w, l) => pointAt(w, {}, l), far1 = (w, l) => pointAt(w, { far: true }, l);
const nearN = (w, l, n = 2) => pointAt(w, { n }, l), farN = (w, l, n = 2) => pointAt(w, { far: true, n }, l);

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('This and that'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${S('This', 'is', 'a chair', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${thing('chair', 'Bir sandalye')}`,
    note: 'Selamlaş. Elindeki kalemi göster: “This is a pen.” Sonra uzaktaki kapıyı göster: “That is a door.” İki cümleyi birkaç kez değiştir, açıklama yapma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Ne görüyorsun?', lead: 'Soruya cevap ver ya da resmi söyle. Sonra dokun.',
    body: `<div class="pics">${[
      [things('umbrella', 2, 'İki şemsiye'), 'two …', 'They are two umbrellas.'], [thing('oldPhone', 'Eski bir telefon'), 'Is it a new phone?', 'No, it isn’t.<br>It is an old phone.'],
      [c('kenji', 'happy', 'Japon öğrenci Kenji'), 'Is Kenji Italian?', 'No, he isn’t.<br>He is Japanese.'], [things('box', 3, 'Üç kutu'), 'Are they bags?', 'No, they aren’t.<br>They are boxes.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Son iki dersin tekrarı: a/an, çoğul -s, soru ve kısa cevap. Çoğul -s düşerse “How many?” diye sorma; parmakla iki göster ve bekle.',
  }),
  slide({
    sec: 0, min: 2, title: 'Yakın mı, uzak mı? Bir mi, çok mu?', lead: 'Aynı kişi, aynı eşya. Cümleyi tahmin et, sonra dokun.',
    body: `<div class="pics">${[
      [near1('chair', 'Yakındaki sandalyeyi gösteren adam'), 'yakın, bir', 'This is a chair.'], [nearN('chair', 'Yakındaki iki sandalyeyi gösteren adam'), 'yakın, çok', 'These are chairs.'],
      [far1('chair', 'Uzaktaki sandalyeyi gösteren adam'), 'uzak, bir', 'That is a chair.'], [farN('chair', 'Uzaktaki iki sandalyeyi gösteren adam'), 'uzak, çok', 'Those are chairs.'],
    ].map(([art, q, a]) => reveal(`${art}<b>${q}</b>`, a)).join('')}</div>
    <div class="row" style="gap:1.2em">${['this', 'these', 'that', 'those'].map((w) => `<span>${en(`<b>${w}</b>`)} ${sayBtn(w)}</span>`).join('')}</div>`,
    note: 'İki soru yeter: Elim yetişiyor mu? Kaç tane? This kısa, these uzun okunur: “dis / diiz”. İkisini art arda dinlet. Dört resimden sonra sınıftan gerçek örnek iste.',
  }),
  slide({
    sec: 0, min: 2, title: 'Bu, şu, o: üç kelime yerine iki', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s"><span class="suf">Bu</span> bir kapı.</span>${reveal('', S('This', 'is', 'a door'), { cls: 'solo' })}<span class="hint">Yakında: elim yetişir.</span>
      <span class="tr-s"><span class="suf">Şu</span> bir pencere.</span>${reveal('', S('That', 'is', 'a window'), { cls: 'solo' })}<span class="hint">Uzakta: elim yetişmez.</span>
      <span class="tr-s"><span class="suf">O</span> bir lamba.</span>${reveal('', S('That', 'is', 'a lamp'), { cls: 'solo' })}<span class="hint">Uzağı gösteren “şu” ve “o” için tek kelime: <b lang="en">that</b>.</span>
      <span class="tr-s"><span class="suf">Bunlar</span> sandalye.</span>${reveal('', S('These', 'are', 'chair<u>s</u>'), { cls: 'solo' })}<span class="hint">Türkçede yalnız “bunlar” çoğuldur. İngilizcede üç parça da çoğul olur.</span>
      <span class="tr-s"><span class="suf">Şunlar</span> kalem.</span>${reveal('', S('Those', 'are', 'pen<u>s</u>'), { cls: 'solo' })}<span class="hint"></span>
    </div>`,
    note: 'Beklenen hatalar: “These is chair”, “This is a chairs”. Üç rengin birlikte değiştiğini kalemle göster: these, are, -s. Üçüncü satırda “o” ile gösteriyoruz; göstermeden söz ederken it kullanılır.',
  }),
  slide({
    sec: 0, min: 1, title: 'Resme göre seç', lead: 'Önce uzaklığa, sonra sayıya bak.',
    body: `<div class="qs" style="--n:4">${[
      [farN('picture', 'Uzaktaki iki resmi gösteren adam'), 'are pictures.', 'Those', ['These', 'Those']], [near1('computer', 'Yakındaki bilgisayarı gösteren adam'), 'is a computer.', 'This', ['This', 'That']],
      [far1('door', 'Uzaktaki kapıyı gösteren adam'), 'is a door.', 'That', ['That', 'Those']], [nearN('pencil', 'Yakındaki üç kalemi gösteren adam', 3), 'are pencils.', 'These', ['This', 'These']],
    ].map(([art, a, ok, opts]) => `<div class="pq">${art}${choice({ after: a, ok, opts })}</div>`).join('')}</div>`,
    note: 'Yanlışta hangi ölçünün kaçtığını sor: uzaklık mı, sayı mı? Dörtte üç doğruysa devam et; değilse 3. slayta dön.',
  }),
  slide({
    sec: 0, min: 1, title: 'Bu sandalye eski', lead: `${en('This')} bir isimle birlikte de durur. Cümleyi değiştir, sonra dokun.`,
    body: `<div class="stack" style="font-size:1.1em">${[
      ['This is an old chair.', S('This chair', 'is', 'old')], ['That is a small window.', S('That window', 'is', 'small')], ['These are new desks.', S('These desks', 'are', 'new')], ['Those are big boxes.', S('Those boxes', 'are', 'big')],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Türkçede “bu sandalyeler” derken bu tekil kalır; İngilizcede these desks: ikisi de çoğuldur. “This desks” beklenen hatadır. This chair birlikte özne olduğu için mavidir.',
  }),
  slide({
    sec: 0, min: 1, title: 'Adını bilmiyorsan sor', lead: 'Soruyu oku, cevabı söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.15em">${[
      [Q('is', 'this'), S('It', 'is', 'a lamp')], [Q('is', 'that'), S('It', 'is', 'an old clock')], [Q('are', 'these'), S('They', 'are', 'pencils')], [Q('are', 'those'), S('They', 'are', 'pictures')],
    ].map(([a, b]) => reveal(a, b)).join('')}</div>`,
    note: 'Kalıp olarak ver; what soruları Ders 12’de açıklanır. Cevapta this yerine it, these yerine they gelir. “What’s this?” kısa hâlini de söyle ve kabul et.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Evde ve sınıfta', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:3">${[['table', '<b>ta</b>ble', 'masa'], ['desk', 'desk', 'çalışma masası, sıra'], ['chair', 'chair', 'sandalye'], ['door', 'door', 'kapı'], ['window', '<b>win</b>dow', 'pencere'], ['lamp', 'lamp', 'lamba']]
      .map(([k, word, tr]) => wordCard({ art: thing(k), word, tr })).join('')}</div>`,
    note: 'Table yemek masası, desk çalışma masası ya da okul sırasıdır. Her kelimeden sonra odayı göstererek cümle iste: “This is a table. That is a door.”',
  }),
  slide({
    sec: 1, min: 3, title: 'Yedi kelime daha', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:4">${[['classroom', '<b>class</b>room', 'sınıf'], ['board', 'board', 'tahta'], ['clock', 'clock', 'duvar saati'], ['picture', '<b>pic</b>ture', 'resim'], ['computer', 'com<b>pu</b>ter', 'bilgisayar'], ['pencil', '<b>pen</b>cil', 'kurşun kalem'], ['notebook', '<b>note</b>book', 'defter']]
      .map(([k, word, tr]) => wordCard({ art: pic(k), word, tr })).join('')}
      <div class="tip"><p>${en('6 six, 7 seven, 8 eight, 9 nine, 10 ten, 11 eleven, 12 twelve')}</p><p>${sayBtn('six, seven, eight, nine, ten, eleven, twelve')}</p></div></div>`,
    note: 'Geçen dersten ayır: pen tükenmez, pencil kurşun kalem; watch kol saati, clock duvar saati; book kitap, notebook defter. Sayıları bir kez dinlet ve tekrar ettir; okuma metninde gerekecek.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resim ve kelimeyi eşleştir', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([['clock', 'clock', 'duvar saati'], ['desk', 'desk', 'çalışma masası'], ['notebook', 'notebook', 'defter'], ['window', 'window', 'pencere'], ['pencil', 'pencil', 'kurşun kalem'], ['picture', 'picture', 'resim']].map(([k, word, tr]) => ({ word, art: thing(k), tr })), [2, 5, 0, 4, 1, 3]),
    note: 'Eşleşen her kelimeyle iki soru sor: “Is this a watch?” “No, it isn’t. It is a clock.” Desk için table, notebook için book kelimesini kullan.',
  }),
  slide({
    sec: 1, min: 2, title: 'Is mi, are mı?', lead: 'Cümleyi tamamla ve tamamını söyle. Sonra cevabı gör.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: 'This ve that ile is, these ve those ile are. Cevaptan sonra “olumsuz yap” ya da “soru yap” diyerek aynı cümleyi bir kez daha kullan: “Is this door old?”',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Sınıfta ne var?', lead: 'Kenji yeni bir sınıfta. Resimdeki eşyayı İngilizce söyle, sonra dokun.',
    body: `<div class="pics">${[
      [pic('classroom', 'Bir sınıf'), 'It is a classroom.'], [things('chair', 5, 'Beş sandalye'), 'They are chairs.'], [thing('computer', 'Bir bilgisayar'), 'It is a computer.'], [thing('box', 'Bir kutu'), 'It is a box.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'Sonra tahmin ettir: “Sınıfta 12 öğrenci, 11 sandalye var. Kutu ne işe yarar?” Türkçe cevap yeter; doğrusu metinde.',
  }),
  slide({
    sec: 2, min: 5, title: en('Twelve students, eleven chairs'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read">${passage(text)}
    <div class="gloss">${pic('classroom', 'Sınıf')}<p><b lang="en">here</b> burada</p><p><b lang="en">eleven</b> on bir</p><p><b lang="en">twelve</b> on iki</p></div></div>`,
    note: 'Birinci okuma: sen oku, konuşan kişiyi resimsiz de belli edecek kadar ara ver. İkinci: öğrenci Kenji’yi, sen Murat’ı oku. Sor: Kenji neden yorgun ve mutsuz? Ona sandalye kalmamış.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'That board is small.', ok: false, fix: 'That board is big.' }, { s: 'This computer is small.', ok: true },
      { s: 'Ten students are here today.', ok: false, fix: 'Twelve students are here.' }, { s: 'Can is a teacher.', ok: false, fix: 'He is a student.' },
    ].map(trueFalse).join('')}</div>`),
    note: 'Öğrenci cevabın geçtiği cümleyi metinde göstersin. Yanlış cümlede önce olumsuzunu, sonra doğrusunu söylet: “It isn’t small. It is big.”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Odanı göster ve anlat', lead: 'Eşyaları elinle göster. İki kez: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines">${[
        [['s', 'This'], ['v', 'is'], ['c', 'a <span class="blank"></span>']], [['s', 'These'], ['v', 'are'], ['c', '<span class="blank"></span>']],
        [['s', 'That'], ['v', 'is'], ['c', 'an old <span class="blank"></span>']], [['s', 'Those <span class="blank"></span>'], ['v', 'are'], ['n', 'not'], ['c', 'new']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['table', 'desk', 'chair', 'door', 'window', 'lamp', 'clock', 'picture', 'computer', 'pencil', 'notebook', 'book', 'phone', 'bag'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendi odanla örnek ver. Yakındaki eşyaya dokunsun, uzaktakini parmakla göstersin: doğru kelime hareketten gelsin. Bankadaki kelimeler tekildir, çoğul ekini öğrenci koyar.',
  }),
  slide({
    sec: 3, min: 5, title: 'Adam soruyor, sen cevap ver', lead: 'Önce soruyu kur, sonra cevabı söyle. Örnek: resim 1.',
    body: `<div class="pics">${[
      [near1('lamp', 'Yakındaki lambayı gösteren adam'), 'What is this?<br>It is a lamp.'], [far1('clock', 'Uzaktaki duvar saatini gösteren adam'), 'What is that?<br>It is a clock.'],
      [nearN('notebook', 'Yakındaki iki defteri gösteren adam'), 'What are these?<br>They are notebooks.'], [farN('orange', 'Uzaktaki iki portakalı gösteren adam'), 'What are those?<br>They are oranges.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'İlk resmi birlikte yapın. Sonra aynı soruları gerçek odada sorun: öğretmen sorar, öğrenci cevaplar, sonra yer değiştirin. Öğrenci adını bilmediği eşyayı da sorsun; what is this bunun içindir.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Bunlar yeni bilgisayarlar.', words: [['c', 'computers'], ['v', 'are'], ['s', 'These'], ['c', 'new']], accept: 'These are new computers' },
      { tr: 'Şu bir kapı değil.', words: [['c', 'door'], ['n', 'not'], ['s', 'That'], ['c', 'a'], ['v', 'is']], accept: 'That is not a door' },
      { tr: 'Şunlar ne?', words: [['s', 'those'], ['v', 'are'], ['c', 'What']], accept: 'What are those' },
      { tr: 'Bu pencereler küçük.', words: [['c', 'small'], ['s', 'windows'], ['v', 'are'], ['s', 'These']], accept: 'These windows are small' },
    ].map(order).join('')}</div>`,
    note: 'Birinci ve dördüncü cümleyi karşılaştır: “These are new computers” ve “These windows are small”. Biten her cümleyi sesli okut.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['These is pencils.', 'These <u>are</u> pencils.'], ['This is a chairs.', 'This is a <u>chair</u>. / <u>These are</u> chairs.'], ['This desks are new.', '<u>These</u> desks are new.'], ['What are those? It is clocks.', 'What are those? <u>They are</u> clocks.'], ['That is a umbrella.', 'That is <u>an</u> umbrella.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İkinci cümlenin iki doğru düzeltmesi vardır. Son cümle geçen dersin a/an tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Bu bir defter.', 'This is a notebook.'], ['Şunlar eski resimler.', 'Those are old pictures.'], ['Bu sandalye iyi değil.', 'This chair is not good.'], ['Şu bir bilgisayar mı?', 'Is that a computer?'], ['Bunlar ne?', 'What are these?']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Kısa hâller de doğrudur: “This chair isn’t good.” Soru cümlesinde soru işaretini kontrol et.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
