import { toon, toons, robot, newRobot, amazingRobot, kindBoy, train, toys, plane, cone, iceCream, van, day, flower, snail, who, where, son, okay, say, eat, forget } from '../../src/lib/art/cizgifilm.mjs';
import { familyPicture } from '../../src/lib/art/insanlar.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, watch, slide } from '../../src/lib/html.mjs';
import { text as robotText, sceneToy, sceneReturn } from '../01-am-is-are/lesson.mjs';

/* Ara ders: 1-3. dersleri eski kelimelerle bitiren öğrenciye yeni 1-3'ün 24 kelimesini verir. Gramer yeni değildir
   (am/is/are, not, soru). Kaynak: Assalamualaikum Iman 6. ve 4. bölüm; derse yalnızca bağlantı girer. */
export const EP4 = 'HUrHSvBnZMg';

export const words = {
  grammar: ['friends', 'toys', "don't"],
  vocabulary: ['boy', 'family', 'toy', 'robot', 'train', 'plane', 'kind', 'excited', 'amazing', 'ice cream', 'van', 'chocolate', 'vanilla', 'strawberry', 'day', 'beautiful', 'slow', 'who', 'where', 'son', 'okay', 'say', 'eat', 'forget'],
  support: ['the'],
  names: ['Iman', 'Popon', 'Bucing', 'Wudu', 'Bismillah'],
};
export const distractors = [];

export const sections = ['Oyuncaklar', '1. sahne', 'Dondurma', '2. sahne', 'Konuş ve yaz'].map((name) => ({ name, lang: 'tr' }));

const text = [
  'Today is a beautiful day. Where are Iman and the friends?',
  'Iman is slow today. The friends are not slow. They are very excited. It is the ice cream van!',
  'Iman, don’t forget! Say <mark>Bismillah</mark> and eat.',
  'The chocolate ice cream is good. The strawberry ice cream is good, too.',
  'Is Popon okay? Yes! Popon is happy.',
];

export const meta = {
  title: 'Toys and Ice Cream',
  goals: ['Çizgi filmin 24 kelimesini tanır ve cümlede kullanırım.', 'İki bölümden kısa sahneleri izler, kim ne yapıyor anlarım.', `${en('Who')} ve ${en('where')} ile soru sorarım.`],
  next: 'A, an ve çoğul: “bir oyuncak, iki oyuncak”.',
};

const cards = (list, n) => `<div class="cards" style="--n:${n}">${list.map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>`;

export const slides = [
  /* ---------------- OYUNCAKLAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Toys and ice cream'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${sent([['c', 'Where'], ['v', 'is'], ['s', 'the robot']], { size: 'big', end: '?' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${iceCream('Üç dondurma')}`,
    note: 'Bu derste yeni gramer yoktur; yalnızca kelime vardır. Öğrenciye söyle: “Bundan sonra derslerimiz bu çizgi filmi anlamak için. Önce kelimelerini öğreniyoruz.” İki videoyu dersten önce birer kez aç, başta reklam çıkabilir.',
  }),
  slide({
    sec: 0, min: 3, title: 'Kişiler ve oyuncaklar', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: cards([[toon('iman'), 'boy', 'erkek çocuk'], [familyPicture(), '<b>fam</b>ily', 'aile'], [toys(), 'toy', 'oyuncak'], [robot(), '<b>ro</b>bot', 'robot'], [train(), 'train', 'tren'], [plane(), 'plane', 'uçak']], 3),
    note: 'Her kelimeyi 2 kez söylet, sonra cümleye koydur: It is a train. It is not a plane. “Plane” ve “train” aynı sesle biter: “eyn”.',
  }),
  slide({
    sec: 0, min: 2, title: 'Nasıl?', lead: 'Üst sıra yeni. Alt sıradakileri biliyorsun: önce sen söyle.',
    body: cards([[kindBoy(), 'kind', 'iyi kalpli, nazik'], [toon('iman', 'excited'), 'ex<b>ci</b>ted', 'heyecanlı'], [amazingRobot(), 'a<b>ma</b>zing', 'harika'], [toon('bird', 'happy'), '<b>hap</b>py', 'mutlu'], [toon('bird', 'sad'), 'sad', 'üzgün'], [newRobot(), 'new', 'yeni']], 3),
    note: 'Kişi için he, eşya için it: He is kind. It is amazing. Olumsuzunu da sor: Is he sad? No, he isn’t.',
  }),
  slide({
    sec: 0, min: 2, title: 'Resme uygun kelimeyi bul', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([
      { word: 'plane', tr: 'oyuncak uçak', art: plane() }, { word: 'excited', tr: 'heyecanlı bir tablet', art: toon('tablet', 'excited') }, { word: 'family', tr: 'çerçevede aile resmi', art: familyPicture() },
      { word: 'kind', tr: 'robotunu arkadaşına veren çocuk', art: kindBoy() }, { word: 'train', tr: 'oyuncak tren', art: train() }, { word: 'boy', tr: 'erkek çocuk', art: toon('iman') },
    ], [3, 5, 0, 2, 1, 4]),
    note: 'Eşleştirdikten sonra her resim için tam cümle iste. Yavaş kalan kelimeyi kart slaydına dönüp yeniden dinlet.',
  }),
  slide({
    sec: 0, min: 1, title: `${en('A robot')} mu, ${en('the robot')} mu?`, lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">${[
      ['O bir robot.', [['s', 'It'], ['v', 'is'], ['c', 'a robot']], `${en('<b>a</b>')}: bir. İlk kez söylüyorsun, herhangi biri.`],
      ['Robot yeni.', [['s', 'The robot'], ['v', 'is'], ['c', 'new']], `${en('<b>the</b>')}: hangi robot olduğu artık belli.`],
      ['O bir uçak.', [['s', 'It'], ['v', 'is'], ['c', 'a plane']], ''],
      ['Uçak harika.', [['s', 'The plane'], ['v', 'is'], ['c', 'amazing']], `Türkçede ${en('<b>the</b>')} yok: yalnızca “uçak” deriz.`],
    ].map(([tr, parts, hint]) => `<span class="tr-s">${tr}</span>${reveal('', sent(parts), { cls: 'solo' })}<span class="hint">${hint}</span>`).join('')}</div>`,
    note: '“The” bu öğrenci için yenidir ve bundan sonra her slaytta geçer. Tek cümleyle ver: önce a robot (bir robot), sonra the robot (o belli robot). Kişi adının önüne gelmez: Iman, the Iman değil. Başka ayrıntıya girme.',
  }),
  slide({
    sec: 0, min: 1, title: 'Cümleyi tamamla', lead: 'Cümleyi oku, anlamına uyan kelimeyi seç.',
    body: `<div class="qs" style="--n:2">${[
      ['Iman is not a man. He is a', '.', 'boy', ['boy', 'toy', 'family']], ['The robot is not old. It is', '.', 'new', ['sad', 'new', 'kind']],
      ['We are not sad. We are', '.', 'excited', ['excited', 'train', 'old']], ['Is the robot bad? No, it is', '!', 'amazing', ['bad', 'amazing', 'sad']],
    ].map(([before, after, ok, opts]) => choice({ before, after, ok, opts })).join('')}</div>`,
    note: 'Eski kelimeler (man, old, bad) ipucudur. Öğrenci seçmeden önce cümleyi Türkçe düşünsün, sonra tamamını sesli okusun.',
  }),

  /* ---------------- 1. SAHNE: ROBOT (10 dk) ---------------- */
  { ...sceneToy, sec: 1, min: 3 },
  { ...sceneReturn, sec: 1, min: 4 },
  slide({
    sec: 1, min: 3, title: 'Metne bak ve cevapla', lead: 'Metni sesli oku. Kısa cevabı metinden bul.',
    body: withText(robotText, `<div class="qs" style="--n:2">${[
      ['Is Iman a boy?', 'Yes, he is.', ['Yes, he is.', 'No, he isn’t.']], ['Is the toy a train?', 'No, it isn’t.', ['Yes, it is.', 'No, it isn’t.']],
      ['Are the friends excited?', 'Yes, they are.', ['Yes, they are.', 'No, they aren’t.']], ['Is the robot old?', 'No, it isn’t.', ['Yes, it is.', 'No, it isn’t.']],
    ].map(([before, ok, opts]) => choice({ before, ok, opts })).join('')}</div>`),
    note: 'Sorular ve kısa cevaplar 3. dersten bilinir. “The toy” ve “the robot” az önce öğrenildi: belli olan oyuncak. Hayır cevabından sonra doğrusunu söylet: It is a robot.',
  }),

  /* ---------------- DONDURMA (10 dk) ---------------- */
  slide({
    sec: 2, min: 3, title: 'Dondurma günü', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: cards([[iceCream(), 'ice cream', 'dondurma'], [van(), 'van', 'kamyonet, minibüs'], [cone('chocolate'), '<b>choc</b>olate', 'çikolata'], [cone('vanilla'), 'va<b>ni</b>lla', 'vanilya'], [cone('strawberry'), '<b>straw</b>berry', 'çilek'], [day(), 'day', 'gün'], [flower(), '<b>beau</b>tiful', 'çok güzel'], [snail(), 'slow', 'yavaş']], 4),
    note: '“Chocolate” iki hece okunur: “çok-lıt”. “Vanilla”da vurgu ortadadır. Kelimeleri birleştir: ice cream van, chocolate ice cream, a beautiful day.',
  }),
  slide({
    sec: 2, min: 2, title: 'Hangi dondurma, hangi kelime?', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([
      { word: 'vanilla', tr: 'açık sarı dondurma ve vanilya çiçeği', art: cone('vanilla') }, { word: 'slow', tr: 'salyangoz', art: snail() }, { word: 'strawberry', tr: 'pembe dondurma ve çilek', art: cone('strawberry') },
      { word: 'day', tr: 'güneşli bir gün', art: day() }, { word: 'chocolate', tr: 'kahverengi dondurma ve çikolata', art: cone('chocolate') }, { word: 'van', tr: 'dondurma arabası', art: van() },
    ], [5, 2, 3, 4, 0, 1]),
    note: 'Sonra sor: Is it chocolate? Yes, it is. / No, it isn’t. It is vanilla.',
  }),
  slide({
    sec: 2, min: 3, title: 'Sorular ve küçük sözler', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:4">${[[who(), 'who', 'kim'], [where(), 'where', 'nerede'], [son(), 'son', 'oğul'], [okay(), 'o<b>kay</b>', 'iyi, tamam'], [say(), 'say', 'söyle, de'], [eat(), 'eat', 'ye'], [forget(), 'for<b>get</b>', 'unut']].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}
      <div class="tip"><p><strong lang="en">Forget</strong> unut</p><p><strong lang="en">Don’t forget!</strong> Unutma!</p></div></div>`,
    note: 'Say, eat ve forget bugün yalnızca “yap / yapma” diye söylenir: Say Bismillah! Eat! Don’t forget! Kuralı 7. derstedir. “Who” sözcüğü “hu” okunur, w duyulmaz.',
  }),
  slide({
    sec: 2, min: 2, title: 'Doğru kelime hangisi?', lead: 'Türkçesine bak, eksik kelimeyi seç.',
    body: `<div class="qs" style="--n:3">${[
      ['', 'is the van?', 'Where', ['Who', 'Where', 'What'], 'Kamyonet nerede?'], ['', 'is he?', 'Who', ['Who', 'Where', 'What'], 'O kim?'],
      ['', 'Bismillah!', 'Say', ['Eat', 'Forget', 'Say'], 'Bismillah de!'], ['Don’t', '!', 'forget', ['okay', 'forget', 'slow'], 'Unutma!'],
      ['He is my', '.', 'son', ['boy', 'son', 'family'], 'O benim oğlum.'], ['', 'the ice cream!', 'Eat', ['Say', 'Eat', 'Who'], 'Dondurmayı ye!'],
    ].map(([before, after, ok, opts, tr]) => choice({ before, after, ok, opts, tr })).join('')}</div>`,
    note: 'What’s your name kalıbı 3. dersten bilinir: what ne, who kim, where nerede. Üçünü art arda sorup yerleştir. My 3. dersten bilinir; boy herhangi bir erkek çocuk, son birinin oğludur.',
  }),

  /* ---------------- 2. SAHNE: DONDURMA (10 dk) ---------------- */
  slide({
    sec: 3, min: 3, title: 'İzle: dondurma arabası', lead: 'Önce soruları oku. İzledikten sonra cevabı İngilizce söyle ve dokun.',
    body: `<div class="scene">${watch({ id: EP4, from: 72, to: 121, steps: ['Altyazısız izle ve cevapları bul.', 'Altyazıyı aç (C tuşu) ve yeniden izle.', 'Hangi kelimeleri duydun? Önce söyle, sonra dokun.'] })}
      <div><div class="pics">${[[van(), 'Ne geldi?', 'The ice cream van!'], [toons([['tablet'], ['wudu']]), 'Popon ve Wudu nasıl?', 'They are excited.'], [toon('iman'), 'Iman hızlı mı?', 'No. He is slow.']]
        .map(([art, q, a]) => reveal(`${art}<b>${q}</b>`, a)).join('')}</div>
      <div class="short">${[['slow', 1], ['robot', 0], ['excited', 1], ['family', 0], ['forget', 1], ['son', 1]].map(([w, y]) => reveal(en(w), y ? 'Duyulur' : 'Duyulmaz', { lang: 'tr' })).join('')}</div></div></div>`,
    note: '2.01’de durdur. Iman her adımda Bismillah dediği için yavaştır; bunu Türkçe söyle. ice cream van 1.14, excited 1.19, slow 1.26, forget 1.51, son 1.55–2.00 arasında duyulur: Peygamberimizin (s.a.v.) “Oh my son” diye başlayan sözü. Hedef her cümleyi değil, bu kelimeleri yakalamaktır.',
  }),
  slide({
    sec: 3, min: 3, title: 'İzle: kim, hangi dondurma?', lead: 'Resme bak, dondurmayı İngilizce söyle, sonra dokun.',
    body: `<div class="scene">${watch({ id: EP4, from: 171, to: 204, steps: ['Altyazısız izle: Kim ne yiyor?', 'Yeniden izle. Dondurmanın adını duyunca söyle.', 'Yemeden önce ne diyorlar?'] })}
      <div class="pics" style="--n:2">${[[toon('iman', 'happy'), 'Iman', 'chocolate ice cream'], [toon('wudu', 'happy'), 'Wudu', 'vanilla ice cream'], [toon('bird', 'happy'), 'Bucing', 'strawberry ice cream'], [say(), 'Hepsi ne diyor?', 'Bismillah!']]
        .map(([art, q, a]) => reveal(`${art}<b>${q}</b>`, a)).join('')}</div></div>`,
    note: '3.24’te durdur. Bu sahne en kolayıdır: her tadın adı söylenirken ekranı o tat kaplar. Öğrencinin altyazısız anladığını fark etmesini sağla.',
  }),
  slide({
    sec: 3, min: 4, title: 'Oku: doğru mu, yanlış mı?', lead: 'Metni sesli oku. Cevabı metinde bul, yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'It is a bad day.', ok: false, fix: 'It is a beautiful day.' }, { s: 'Iman is slow.', ok: true }, { s: 'The friends are sad.', ok: false, fix: 'The friends are excited.' },
      { s: 'The chocolate ice cream is good.', ok: true }, { s: 'Popon is okay.', ok: true }, { s: 'It is the robot van.', ok: false, fix: 'It is the ice cream van.' },
    ].map(trueFalse).join('')}</div>`),
    note: 'Metin ekranda kalır: öğrenci cevabı metinde gösterir. Yanlış cümlenin doğrusunu tam cümleyle söylesin.',
  }),

  /* ---------------- KONUŞ VE YAZ (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Resimdekini iki cümleyle anlat', lead: `Örnek: ${en('<b>It is a train. It is not slow.</b>')} Söyledikten sonra dokun.`,
    body: `<div class="pics">${[
      [toons([['tablet', 'excited'], ['wudu', 'excited']], 'Heyecanlı iki arkadaş'), 'They are friends.<br>They are excited.'], [plane('Oyuncak uçak'), 'It is a toy.<br>It is a plane.'],
      [kindBoy('Robotunu arkadaşına veren çocuk'), 'He is a boy.<br>He is kind.'], [day('Güneşli bir gün'), 'It is a beautiful day.<br>It is not cold.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'Cevaplar örnektir; öğrencinin kurduğu başka doğru cümleleri de kabul et: It is not a train. They are not sad.',
  }),
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Tren nerede?', words: [['s', 'train'], ['v', 'is'], ['s', 'the'], ['c', 'Where']], accept: 'Where is the train' },
      { tr: 'O erkek çocuk kim?', words: [['v', 'is'], ['s', 'boy'], ['c', 'Who'], ['s', 'the']], accept: 'Who is the boy' },
      { tr: 'Kamyonet yavaş mı?', words: [['c', 'slow'], ['s', 'van'], ['v', 'Is'], ['s', 'the']], accept: 'Is the van slow' },
      { tr: 'Bugün çok güzel bir gün.', words: [['c', 'beautiful'], ['v', 'is'], ['c', 'day'], ['s', 'Today'], ['c', 'a']], accept: 'Today is a beautiful day' },
    ].map(order).join('')}</div>`,
    note: 'Soruda who / where başta, is hemen arkasındadır; soru kelimesi yoksa is başa gelir. Bitince her cümleyi sesli okut.',
  }),
  slide({
    sec: 4, min: 3, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Robot nerede?', 'Where is the robot?'], ['O (Iman) iyi kalpli.', 'He is kind.'], ['Uçak yeni değil.', 'The plane is not new.'], ['Biz heyecanlıyız.', 'We are excited.'], ['Dondurma harika.', 'The ice cream is amazing.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: '“Where’s”, “isn’t”, “we’re” gibi kısa hâller de doğrudur. Soru işaretini unutturma.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 4 yazma görevi. Yaklaşık 15 dakika. Son görev için dondurma sahnesini yeniden izle.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
