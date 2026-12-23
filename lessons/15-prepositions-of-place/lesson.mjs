import { man } from '../../src/lib/art.mjs';
import { place, position, twoBoxes, room, cityMap } from '../../src/lib/art/yerler.mjs';
import { en, sent, wordCard, choice as pick, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast as base } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['in', 'on', 'under', 'behind', 'between', 'next', 'front', 'of', 'opposite', 'near', 'boxes', 'windows', 'pictures', 'books', 'loves', 'asks', 'walks', 'calls', 'works', 'lives', "doesn't", 'gets', 'sleeps', 'keys', 'hotels', 'cats', 'chairs', 'plays'],
  vocabulary: ['city', 'street', 'bank', 'supermarket', 'hospital', 'pharmacy', 'restaurant', 'café', 'station', 'library', 'museum', 'cinema', 'hotel'],
  support: ['excuse', 'me', 'map', 'left', 'right'],
  names: ['Kenji'],
};

/* Boşluktan sonra yalnız noktalama varsa araya boşluk girmesin */
const choice = (o) => pick(o).replace(/<\/span> ([.?])(?=<)/, '</span>$1');

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = [];

const cast = { ...base, kenji: { skin: 'a', hair: 'quiff', hairColor: '#17131f', shirt: '#d61f5c' } };
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const S = (s, v, o, opt) => sent([['s', s], ['v', v], ['c', o]], opt);
const Where = (s) => sent([['c', 'Where'], ['v', 'is'], ['s', s]], { end: '?' });
const hl = (s) => `<span style="background:var(--c);padding:0 .2em .06em;border-radius:.2em">${s}</span>`;
/** Kısa soru sözcüğü + uzun cevap: ilk sütun dar */
const narrow = (a, b) => reveal(a, b).replace('class="rev ', 'style="grid-template-columns:6.2em 1fr" class="rev ');
const blank = '<span class="blank"></span>';

/* Okuma metninin haritası ve konuşma haritası */
const storyMap = { top: ['library', 'museum', 'hotel', 'café'], bottom: ['station', 'bank', 'supermarket', 'pharmacy'] };
const talkMap = { top: ['restaurant', 'bank', 'supermarket', 'cinema'], bottom: ['hospital', 'pharmacy', 'café', 'hotel'], bus: 1 };

const text = [
  'Kenji is in the city today. He loves old pictures, but where is the museum? He asks a driver.',
  '“<mark>Excuse me</mark>, where is the museum?”',
  '“It is near the station, opposite the bank. The library is <mark>on the left</mark> and the hotel is <mark>on the right</mark>.”',
  'Kenji walks and walks, but he doesn’t understand the <mark>map</mark>. He is tired. He calls Can.',
  '“Can, where is the museum? I am between the library and the hotel.”',
  '“What is in front of you?” “A street and the bank.”',
  '“And what is behind you?” “A very big door with a picture next to it.”',
  '“Kenji! The museum is behind you!”',
];

export const meta = {
  title: 'In, On, Under, Next To, Between',
  goals: ['Bir şeyin yerini dokuz edatla söylerim.', `Yol sorarım: ${en('Excuse me, where is the bank?')}`, 'Şehirdeki 13 yeri İngilizce söylerim.'],
  next: 'Can/can’t: “Yüzebilirim ama araba kullanamam.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Where is the bank?'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${S('It', 'is', 'near the hotel', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${place('bank', 'Banka binası')}`,
    note: 'Öğrenciye bildiği kalıpla sor: “Where do you live? Is there a park in your street?” Bilmediği yer adını Türkçe söyleyebilir; o kelimeler bugün gelecek.',
  }),
  slide({
    sec: 0, min: 1, title: 'Isınma: Ne var, ne sıklıkla?', lead: 'Resmi bir cümleyle anlat, sonra dokun.',
    body: `<div class="pics">${[
      [twoBoxes('İki kutu'), 'There …', 'There are two boxes.'], [place('park', 'Üç ağaçlı bir park'), 'There …', 'There is a park.'],
      [c('ali', 'happy', 'Bir aşçı'), '6.00: 7 / 7', 'Ali always gets up at six o’clock.'], [c('can', 'happy', 'Bir öğrenci'), 'football: 5 / 7', 'Can often plays football.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'İlk ikisi Ders 14’ün, son ikisi Ders 13’ün tekrarıdır. 7 / 7 haftanın her günü, 5 / 7 çoğu gün demektir; “usually” da doğrudur. Beklenen hata: “There is two boxes.”',
  }),
  slide({
    sec: 0, min: 2, title: 'Kedi nerede?', lead: 'Dinle, tekrar et, anlamını tahmin et, sonra dokun.',
    body: `<div class="cards" style="--n:5">${[['in', 'içinde'], ['on', 'üstünde'], ['under', 'altında'], ['in front of', 'önünde'], ['behind', 'arkasında'], ['next to', 'yanında, bitişiğinde'], ['between', 'ikisinin arasında'], ['near', 'yakınında'], ['opposite', 'karşısında']]
      .map(([k, tr]) => wordCard({ art: position(k), word: k.replace('under', '<b>un</b>der').replace('behind', 'be<b>hind</b>').replace('between', 'be<b>tween</b>').replace('opposite', '<b>op</b>posite'), tr })).join('')}
      <div class="tip"><p>${en('<b>Next to</b>')} hemen yanı, ${en('<b>near</b>')} yakın bir yer.</p></div></div>`,
    note: 'Her kart için cümle söylet: “The cat is in the box.” In front of üç, next to iki kelimedir; kelime atlanmasın. Opposite, yolun karşı tarafındaki yerdir; “zıt” anlamıyla karıştırma.',
  }),
  slide({
    sec: 0, min: 2, title: '“-de” sonda, edat önde', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Kedi kutu${hl('da')}.</span>${reveal('', S('The cat', 'is', 'in the box'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Telefon masanın ${hl('üstünde')}.</span>${reveal('', S('The phone', 'is', 'on the table'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Banka otelin ${hl('yanında')}.</span>${reveal('', S('The bank', 'is', 'next to the hotel'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Otobüs evin ${hl('önünde')}.</span>${reveal('', S('The bus', 'is', 'in front of the house'), { cls: 'solo' })}<span class="hint"></span>
    </div>
    <div class="tip"><p>Sıra: önce yer kelimesi, sonra isim: ${en('<b>on the table</b>')}. Türkçede fiil görünmese de ${en('<b>is</b>')} gerekir.</p></div>`,
    note: 'Dersin ana fikri: “-de, üstünde, yanında” Türkçede isimden sonra, İngilizcede isimden önce gelir. Beklenen hata: “the hotel next to”. Kalemle edatı ve ismi okla yer değiştir.',
  }),
  slide({
    sec: 0, min: 2, title: 'Doğru edatı seç', lead: 'Resme bak, cümleyi tamamla ve sesli oku.',
    body: `<div class="qs" style="--n:4">${[
      ['behind', 'Kutunun arkasından bakan kedi', 'the box.', ['in front of', 'behind']], ['on', 'Kutunun üstünde oturan kedi', 'the box.', ['on', 'in']],
      ['between', 'İki kutunun ortasında kedi', 'two boxes.', ['next to', 'between']], ['under', 'Masanın altında oturan kedi', 'the table.', ['under', 'on']],
    ].map(([k, label, after, opts]) => `<div class="pq">${position(k, label)}${choice({ before: 'It is', after, ok: k, opts })}</div>`).join('')}</div>`,
    note: 'Yanlış seçerse o edatın resmini 3. slaytta yeniden göster. Dördü de kolay geldiyse kendi masasından sor: “Where is your phone?”',
  }),
  slide({
    sec: 0, min: 2, title: 'Odada ne nerede?', lead: `Önce soruyu sor: ${en('<b>Where is the cat?</b>')} Sonra cevapla ve dokun.`,
    body: `<div class="two" style="align-items:start">${room('Oda: masa, lamba, kedi, iki pencere, resim, sandalye, çanta, kutu ve şemsiye')}
      <div class="stack">${[['the cat', 'under the table'], ['the lamp', 'on the table'], ['the bag', 'next to the chair'], ['the umbrella', 'in the box'], ['the picture', 'between the windows']].map(([a, b]) => narrow(en(a), `It is ${b}.`)).join('')}</div></div>`,
    note: 'Soruyu da öğrenci kursun; “Where the cat is?” derse Ders 12’deki sırayı sor. Başka doğru cevap da kabul edilir: “The bag is near the box.” Beşte dört doğruysa kelimelere geç.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Şehirde', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:4">${[
      ['city', '<b>ci</b>ty', 'şehir'], ['street', 'street', 'sokak, cadde'], ['bank', 'bank', 'banka'], ['supermarket', '<b>su</b>permarket', 'süpermarket'], ['hospital', '<b>hos</b>pital', 'hastane'], ['pharmacy', '<b>phar</b>macy', 'eczane'], ['hotel', 'ho<b>tel</b>', 'otel'],
    ].map(([k, word, tr]) => wordCard({ art: place(k), word, tr })).join('')}
      <div class="tip"><p>“ph” harfleri “f” okunur: ${en('<b>pharmacy, phone</b>')}</p></div></div>`,
    note: 'Türkçeye benzeyen kelimelerde vurgu farklıdır: hospital ve supermarket başta vurgulanır. Street’in önüne “i” ekletme. Sor: “Is there a pharmacy in your street?”',
  }),
  slide({
    sec: 1, min: 3, title: 'Gezilecek ve oturulacak yerler', lead: `Kartı aç, sonra söyle: ${en('<b>There is a café near my house.</b>')}`,
    body: `<div class="cards" style="--n:3">${[
      ['restaurant', '<b>res</b>taurant', 'restoran'], ['café', 'ca<b>fé</b>', 'kafe'], ['station', '<b>sta</b>tion', 'istasyon, gar'], ['library', '<b>li</b>brary', 'kütüphane'], ['museum', 'mu<b>se</b>um', 'müze'], ['cinema', '<b>ci</b>nema', 'sinema'],
    ].map(([k, word, tr]) => wordCard({ art: place(k), word, tr })).join('')}</div>`,
    note: 'Library kütüphanedir, kitapçı değil. Museum “myu-zi-ım” gibi üç hecedir. Örnek cümle There is kalıbını tekrar ettirir; olumsuzunu da iste: “There isn’t a museum near my house.”',
  }),
  slide({
    sec: 1, min: 2, title: 'Bina hangi kelime?', lead: 'Önce binaya, sonra kelimeye dokun.',
    body: match([['library', 'çatısında açık kitap olan bina'], ['pharmacy', 'yeşil artı işaretli dükkân'], ['station', 'içinden tren çıkan bina'], ['hotel', 'yatak tabelalı bina'], ['museum', 'sütunlu, vazolu bina'], ['restaurant', 'çatal bıçak tabelalı dükkân']].map(([k, tr]) => ({ word: k, tr, art: place(k) })), [4, 2, 5, 0, 3, 1]),
    note: 'Eşleşen iki binayla cümle kurdur: “The library is next to the pharmacy.” Resimde yan yana duranları kullansın.',
  }),
  slide({
    sec: 1, min: 2, title: 'Nerede yaparız?', lead: 'Doğru yeri seç, cümleyi sesli oku.',
    body: `<div class="qs" style="--n:3">${[
      ['Elif is a doctor. She works in a', '.', 'hospital', ['hospital', 'museum']], ['I read books in the', '.', 'library', ['pharmacy', 'library']], ['We eat in a', '.', 'restaurant', ['bank', 'restaurant']],
      ['He sleeps in a', 'in Ankara.', 'hotel', ['hotel', 'cinema']], ['There are many old pictures in the', '.', 'museum', ['station', 'museum']], ['Is there milk in the', '?', 'supermarket', ['supermarket', 'library']],
    ].map(([a, b, ok, opts]) => choice({ before: a, after: b, ok, opts })).join('')}</div>`,
    note: 'Çalışılan ve oturulan yerlerin önünde de in vardır: in a hospital. Eski dersten sıklık ekle: “Do you often eat in a restaurant?”',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kenji’nin haritası', lead: 'Haritaya bak, soruyu cevapla, sonra dokun.',
    body: `<div class="two" style="align-items:start">${cityMap({ ...storyMap, mystery: 'museum' }, 'Sokak haritası. Üstte kütüphane, soru işareti, otel, kafe. Altta istasyon, banka, süpermarket, eczane.')}
      <div class="stack">${[['Where is the bank?', 'It is next to the station.'], ['Where is the café?', 'It is opposite the pharmacy.'], ['What is opposite the hotel?', 'The supermarket.'], ['What is between the library and the hotel?', '<span lang="tr">Metinde bul!</span>']].map(([a, b]) => reveal(en(a), b)).join('')}</div></div>`,
    note: 'İlk soruda “between the station and the supermarket” da doğrudur. Son soruda tahmin iste: “Is it a museum? Is it a cinema?” Cevabı söyleme; Kenji de onu arıyor.',
  }),
  slide({
    sec: 2, min: 5, title: en('Where is the museum?'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read">${passage(text).replace('class="text"', 'class="text" style="font-size:1em;line-height:1.48;gap:.35em"')}
    <div class="gloss">${c('kenji', 'tired', 'Yorgun Kenji')}<p><b lang="en">Excuse me</b><br>affedersiniz</p><p><b lang="en">on the left</b> solda</p><p><b lang="en">on the right</b> sağda</p><p><b lang="en">map</b> harita</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: öğrenci Kenji, sen şoför ve Can ol. “Can” isimdir. Altıncı ve yedinci satırda iki kişi konuşur. Excuse me yabancıya seslenirken, sorry özür dilerken kullanılır.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:1;font-size:.79em;gap:.35em">${[
      { s: 'The museum is near the station.', ok: true }, { s: 'The bank is next to the museum.', ok: false, fix: 'The bank is opposite the museum.' },
      { s: 'Kenji is in front of the museum.', ok: true }, { s: 'The bank is behind Kenji.', ok: false, fix: 'The bank is in front of Kenji.' },
    ].map(trueFalse).join('')}</div>`).replace('class="text"', 'class="text" style="font-size:.84em;line-height:1.4;gap:.4em"'),
    note: 'Metin ekranda kalır: amaç hatırlamak değil, bulmak. Son soruda öğrenci Kenji’nin yerine geçsin: müze arkasında, banka önünde. Bitince sor: “Why does Kenji call Can?”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Yol sor, yer tarif et', lead: `Örnek: ${en('<b>Excuse me, where is the bank?</b>')} Karşılıklı konuşun, sonra dokunup karşılaştırın.`,
    body: `<div class="two" style="align-items:start">${cityMap(talkMap, 'Sokak haritası. Üstte restoran, banka, süpermarket, sinema; bankanın önünde otobüs. Altta hastane, eczane, kafe, otel.')}
      <div class="stack" style="font-size:.88em">${[['the bank', 'It is between the restaurant and the supermarket.'], ['the café', 'It is opposite the supermarket.'], ['the cinema', 'It is next to the supermarket.'], ['the bus', 'It is in front of the bank.'], ['the hospital', 'It is next to the pharmacy.']].map(([a, b]) => narrow(en(a), b)).join('')}</div></div>
      <div class="bank" lang="en">${['Excuse me, where is …?', 'It is next to …', 'It is opposite …', 'It is between … and …', 'Thank you!'].map((w) => `<span>${w}</span>`).join('')}</div>`,
    note: 'Önce sen sor, öğrenci tarif etsin; sonra değişin. Bir yerin birden fazla doğru tarifi vardır: the bank için “opposite the pharmacy” de olur. Hızlanınca “near” ile soru sor: “Is there a hotel near the cinema?”',
  }),
  slide({
    sec: 3, min: 5, title: 'Kendi sokağını anlat', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken. Kalemle haritasını da çizebilirsin.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.25em">${[
        S('I', 'live', `in ${blank}`), sent([['s', 'There'], ['v', 'is'], ['c', `a ${blank} near my house`]]), S('It', 'is', `next to the ${blank}`), S(`The ${blank}`, 'is', `opposite the ${blank}`), sent([['s', 'There'], ['v', 'is'], ['n', 'not'], ['c', `a ${blank} in my street`]]),
      ].join('')}</div>
      <div class="bank" lang="en">${['bank', 'supermarket', 'pharmacy', 'hospital', 'restaurant', 'café', 'station', 'library', 'museum', 'cinema', 'hotel', 'park', 'school'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendi sokağını iki cümleyle anlat. Gerçek adres gerekmez. Öğrenci anlatırken sen boş tahtaya çiz ve yanlış yere koy: “Is it here?” Öğrenci “No, it is next to the bank.” diye düzeltsin.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Eczane hastanenin yanında.', words: [['c', 'hospital'], ['v', 'is'], ['c', 'to'], ['s', 'pharmacy'], ['c', 'the'], ['s', 'The'], ['c', 'next']], accept: 'The pharmacy is next to the hospital' },
      { tr: 'Kedi sandalyenin altında.', words: [['c', 'chair'], ['s', 'cat'], ['c', 'under'], ['s', 'The'], ['v', 'is'], ['c', 'the']], accept: 'The cat is under the chair' },
      { tr: 'Müze nerede?', words: [['s', 'the'], ['v', 'is'], ['s', 'museum'], ['c', 'Where']], accept: 'Where is the museum' },
      { tr: 'Kerem istasyonun önünde.', words: [['c', 'station'], ['c', 'front'], ['v', 'is'], ['c', 'of'], ['s', 'Kerem'], ['c', 'in'], ['c', 'the']], accept: 'Kerem is in front of the station' },
    ].map(order).join('')}</div>`,
    note: 'Her cümle bitince sesli okunsun. Yerle ilgili kelime her zaman isimden önce gelir. In front of üç ayrı parçadır.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['The bank is the hotel next to.', 'The bank is <u>next to the hotel</u>.'], ['The café is next the cinema.', 'The café is next <u>to</u> the cinema.'], ['The bus is in front the museum.', 'The bus is in front <u>of</u> the museum.'], ['The phone on the table.', 'The phone <u>is</u> on the table.'], ['Where the station is?', 'Where <u>is the station</u>?'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk hata Türkçe sıradan gelir. Dördüncüde “is” atlanmıştır, çünkü Türkçede “Telefon masada” cümlesinde fiil görünmez. Son cümle Ders 12’nin tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Affedersiniz, otel nerede?', 'Excuse me, where is the hotel?'], ['Bankanın karşısında.', 'It is opposite the bank.'], ['Anahtarlar çantanın içinde.', 'The keys are in the bag.'], ['Evimin yakınında bir park var.', 'There is a park near my house.'], ['Ali restoranda çalışır.', 'Ali works in a restaurant.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'İkinci cümlede özne Türkçede gizlidir, İngilizcede it gerekir. Üçüncüde keys çoğul: are. Dördüncü cümle Ders 14’ün, beşinci Ders 9’un tekrarıdır.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün. Vedalaşırken sor: “Where is your notebook?”',
  }),
];
