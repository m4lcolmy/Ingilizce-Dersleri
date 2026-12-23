import { man, cat } from '../../src/lib/art.mjs';
import { thing, pic, room, item, houseCut } from '../../src/lib/art/esyalar.mjs';
import { en, sent, sayBtn, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['there', "there's", 'room', 'rooms', 'houses', 'flats', 'kitchens', 'bathrooms', 'bedrooms', 'gardens', 'balconies', 'sofas', 'wardrobes', 'fridges', 'ovens', 'mirrors', 'bed', 'beds', 'chairs', 'tables', 'windows', 'doors', 'lamps', 'pictures', 'books', 'desks', 'eyes', 'cats', 'has', 'lives', 'comes', 'goes', 'gets', 'plays', 'likes', 'sleeps'],
  vocabulary: ['house', 'flat', 'kitchen', 'bathroom', 'bedroom', 'living room', 'garden', 'balcony', 'sofa', 'wardrobe', 'fridge', 'oven', 'mirror'],
  support: ['many', 'only', 'carpet'],
  names: [],
};

export const distractors = [];

const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const T = (v, o, opt) => sent([['s', 'There'], [/n’t/.test(v) ? 'n' : 'v', v], ['c', o]], opt);
const ask = (v, o) => sent([['v', v], ['s', 'there'], ['c', o]], { end: '?' });

/* Sayılabilir sahneler */
const twoBeds = room([item('bed', 2, .6), item('bed', 134, .6), ['window', 96, 14, .36]], 'İki yataklı bir oda');
const threeChairs = room([item('chair', 0, .5), item('chair', 78, .5), item('chair', 156, .5)], 'Üç sandalyeli bir oda');
/* Konuşma slaydındaki evin mutfağı: sandalyeler kolay sayılsın diye fırın yok */
const kitchen2 = [item('fridge', -26, .74), item('table', 134, .47), item('chair', 78, .43, 192), item('chair', 188, .43, 192), ['window', 142, 18, .36]];

const text = [
  'Kerem lives in a small flat with his cat Pamuk. <mark>There is</mark> a kitchen, a bathroom, a living room and <mark>only</mark> one bedroom. <mark>There isn’t</mark> a garden, but there is a small balcony.',
  'Kerem comes home at eight o’clock. Pamuk is always hungry in the evening, but where is Pamuk today? Is there a cat in the kitchen? No, there isn’t. <mark>There are</mark> two chairs and a fridge. Is there a cat in the bathroom? No! There is only a mirror.',
  'Kerem goes to the bedroom. There is an old wardrobe here. There are two green eyes in the wardrobe! “Hello, Pamuk! This is not your bed!”',
];

const machine = [
  ['There', 'is', 'a sofa in the living room', 'Oturma odasında bir kanepe var.'], ['There', 'are', 'two mirrors in the bathroom', 'Banyoda iki ayna var.'], ['There', 'is', 'an oven in the kitchen', 'Mutfakta bir fırın var.'],
  ['There', 'are', 'three bedrooms in the house', 'Evde üç yatak odası var.'], ['There', 'is', 'a cat in the garden', 'Bahçede bir kedi var.'], ['There', 'are', 'four chairs in the kitchen', 'Mutfakta dört sandalye var.'],
  ['There', 'is', 'only one balcony', 'Yalnızca bir balkon var.'], ['There', 'are', 'many books in my room', 'Odamda çok kitap var.'], ['There', 'is', 'a big wardrobe in the bedroom', 'Yatak odasında büyük bir gardırop var.'],
  ['There', 'are', 'two windows in the living room', 'Oturma odasında iki pencere var.'], ['There', 'is', 'a carpet in the bedroom', 'Yatak odasında bir halı var.'], ['There', 'are', 'three cats in the garden', 'Bahçede üç kedi var.'],
];

export const meta = {
  title: 'There Is, There Are',
  goals: [`Bir yerde ne olduğunu söylerim: ${en('There is a sofa')}.`, `Ne olmadığını söylerim: ${en('There isn’t a garden')}.`, `Sorarım: ${en('Is there a balcony? How many rooms are there?')}`],
  next: 'Banka nerede? Yer edatları ve şehir',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('There is, there are'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${T('is', 'a balcony', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${pic('house', 'Küçük bir ev')}`,
    note: 'Selamlaş ve sor: “How are you? What day is it today?” Sonra odandan iki örnek ver: “There is a lamp in my room. There are two chairs.” Kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Ne, nerede, ne zaman?', lead: 'Soruyu oku, tam cümleyle cevap ver. Sonra dokun.',
    body: `<div class="pics">${[
      [c('ali', 'neutral', 'Aşçı Ali'), 'What time does Ali get up?', 'He always gets up<br>at six o’clock.'], [c('can', 'happy', 'Öğrenci Can'), 'What does Can often play?', 'He often plays football.'],
      [c('murat', 'neutral', 'Öğretmen Murat'), 'Does Murat like coffee?', 'No, he doesn’t.<br>He likes tea.'], [c('kerem', 'tired', 'Yorgun şoför Kerem'), 'When does Kerem go to bed?', 'He usually goes to bed late.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Son iki dersin tekrarı: soru kelimeleri ve sıklık zarfları. Cevapta fiilin -s aldığını dinle. Bilgiyi bilmiyorsa tahmin etsin, sen düzelt. Ardından aynı soruları öğrenciye sor: “What time do you get up?”',
  }),
  slide({
    sec: 0, min: 2, title: '“Var” sonda, there is başta', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast" style="font-size:1.1em;grid-template-columns:auto max-content 1fr;row-gap:.8em">
      <span class="tr-s">Mutfakta bir masa <span class="suf">var</span>.</span>${reveal('', T('is', 'a table in the kitchen'), { cls: 'solo' })}<span class="hint">Bir tane: <b lang="en">is</b>. Yer sona gider.</span>
      <span class="tr-s">Banyoda iki ayna <span class="suf">var</span>.</span>${reveal('', T('are', 'two mirrors in the bathroom'), { cls: 'solo' })}<span class="hint">Çok tane: <b lang="en">are</b>.</span>
      <span class="tr-s">Dairede balkon <span class="suf">yok</span>.</span>${reveal('', T('isn’t', 'a balcony in the flat'), { cls: 'solo' })}<span class="hint">“Yok” için ayrı kelime yoktur: <b lang="en">is + not</b>.</span>
      <span class="tr-s">Bahçede çok sandalye <span class="suf">yok</span>.</span>${reveal('', T('aren’t', 'many chairs in the garden'), { cls: 'solo' })}<span class="hint"><b lang="en">many</b> çok (sayılan eşyalar)</span>
    </div>`,
    note: 'Türkçede tek kelime (var / yok) sondadır; İngilizcede there + is/are cümleyi açar. Kalemle “var”dan “There is”e çizgi çek. Buradaki there “orada” demek değildir. Beklenen hata: “In kitchen a table there is.”',
  }),
  slide({
    sec: 0, min: 1, title: 'Resme göre seç', lead: 'Say, bak, seç.',
    body: `<div class="qs" style="--n:4">${[
      [twoBeds, 'two beds.', 'are', ['is', 'are']], [pic('kitchen', 'Buzdolabı, fırın ve masa olan bir mutfak'), 'a fridge.', 'is', ['is', 'are']],
      [pic('bedroom', 'Yatak, gardırop ve resim olan bir yatak odası'), 'a sofa.', 'isn’t', ['is', 'isn’t']], [threeChairs, 'four chairs.', 'aren’t', ['are', 'aren’t']],
    ].map(([art, a, ok, opts]) => `<div class="pq">${art}${choice({ before: 'There', after: a, ok, opts })}</div>`).join('')}</div>`,
    note: 'Son iki resimde doğrusunu da söylet: “There is a bed. There are three chairs.” Dörtte üç doğruysa devam et.',
  }),
  slide({
    sec: 0, min: 2, title: 'İki farklı “var”', lead: 'Kişinin sahip olduğu şey mi, bir yerde bulunan şey mi? Söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.05em">${[
      ['Benim büyük bir yatağım var.', sent([['s', 'I'], ['v', 'have'], ['c', 'a big bed']])], ['Odamda büyük bir yatak var.', T('is', 'a big bed in my room')],
      ['Kerem’in bir kedisi var.', sent([['s', 'Kerem'], ['v', 'has'], ['c', 'a cat']])], ['Bahçede bir kedi var.', T('is', 'a cat in the garden')],
    ].map(([a, b]) => reveal(a, b)).join('')}
      <div class="tip"><p>Özne kişiyse <b lang="en">have / has</b>, cümle bir yeri anlatıyorsa <b lang="en">there is / there are</b>.</p></div></div>`,
    note: 'Türkçede ikisi de “var”dır; dersin en önemli hatası buradan çıkar: “In my room has a bed.” Sor: Cümlede sahip olan bir kişi var mı? Yoksa there ile başla.',
  }),
  slide({
    sec: 0, min: 2, title: 'Sor ve kısa cevap ver', lead: 'Cümleyi soru yap ya da soruya cevap ver. Sonra dokun.',
    body: `<div class="stack" style="font-size:1.05em">${[
      [en('There is a balcony.'), ask('Is', 'a balcony')], [en('There are two bathrooms.'), ask('Are', 'two bathrooms')], [en('There are <b>four</b> rooms.'), sent([['c', 'How many rooms'], ['v', 'are'], ['s', 'there']], { end: '?' })],
      [`${en('Is there a garden?')} (evet)`, 'Yes, there is.'], [`${en('Are there two ovens?')} (hayır)`, 'No, there aren’t.'],
    ].map(([a, b]) => reveal(a, b)).join('')}</div>`,
    note: 'Ders 3’teki am/is/are sorusunun aynısı: is ve are öne geçer. How many’den sonra isim çoğuldur: “How many room” beklenen hatadır. Kısa cevap “Yes, it is” değil, “Yes, there is”.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Ev ve odalar', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:4">${[['house', 'house', 'ev (müstakil)'], ['flat', 'flat', 'daire'], ['garden', '<b>gar</b>den', 'bahçe'], ['balcony', '<b>bal</b>cony', 'balkon'], ['kitchen', '<b>kit</b>chen', 'mutfak'], ['bathroom', '<b>bath</b>room', 'banyo'], ['bedroom', '<b>bed</b>room', 'yatak odası'], ['living', '<b>living</b> room', 'oturma odası']]
      .map(([k, word, tr]) => wordCard({ art: pic(k), word, tr })).join('')}</div>`,
    note: 'Flat resminde renkli kat dairedir; bütün bina değil. House binadır, home (Ders 8: come home) yaşadığın yerdir. Room kelimesi üç oda adının içinde geçer. Sor: “Do you live in a flat?”',
  }),
  slide({
    sec: 1, min: 2, title: 'Odalardaki eşyalar', lead: 'Dinle, tekrar et. Bu eşya hangi odada olur?',
    body: `<div class="cards" style="--n:3">${[['sofa', '<b>so</b>fa', 'kanepe'], ['wardrobe', '<b>ward</b>robe', 'gardırop'], ['fridge', 'fridge', 'buzdolabı'], ['oven', '<b>ov</b>en', 'fırın'], ['mirror', '<b>mir</b>ror', 'ayna']]
      .map(([k, word, tr]) => wordCard({ art: thing(k), word, tr })).join('')}
      <div class="tip"><p>${en('an <b>oven</b>')}: ünlü sesle başlar.</p><p>${en('<b>carpet</b>')} halı, ${en('<b>bed</b>')} yatak</p></div></div>`,
    note: 'Her eşyadan sonra bir cümle iste: “There is a sofa in the living room.” Oven “avın” gibi okunur, o harfine aldanma.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resim ve kelimeyi eşleştir', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([['fridge', 'fridge', 'buzdolabı'], ['balcony', 'balcony', 'balkon'], ['wardrobe', 'wardrobe', 'gardırop'], ['bathroom', 'bathroom', 'banyo'], ['oven', 'oven', 'fırın'], ['mirror', 'mirror', 'ayna']].map(([k, word, tr]) => ({ word, art: pic(k), tr })), [4, 2, 0, 5, 3, 1]),
    note: 'Eşleşen her kelimeyle soru sor: “Is there a mirror in your room?” Öğrenci kısa cevap versin.',
  }),
  slide({
    sec: 1, min: 3, title: 'Is mi, are mı?', lead: 'Cümleyi olumlu tamamla ve tamamını söyle. Sonra cevabı gör.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en" style="font-size:2em"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: 'There’den sonraki ilk isme baktır: a sofa → is, two mirrors → are. Cevaptan sonra aynı cümleyi soruya ya da olumsuza çevirt.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Pamuk nerede?', lead: 'Kerem eve geliyor ama kedisi ortada yok. Resimleri söyle, sonra dokun.',
    body: `<div class="pics">${[
      [cat('Turuncu kedi Pamuk'), 'a cat'], [pic('kitchen', 'Mutfak'), 'a kitchen'], [pic('bathroom', 'Banyo'), 'a bathroom'], [thing('wardrobe', 'Gardırop'), 'a wardrobe'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'Tahmin iste: “Is there a cat in the kitchen? In the bathroom?” Öğrenci kısa cevap versin. Doğru yeri söyleme, metinde bulacak.',
  }),
  slide({
    sec: 2, min: 5, title: en('Where is Pamuk?'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read"><div style="font-size:.93em">${passage(text)}</div>
    <div class="gloss">${cat('Kedi Pamuk')}<p><b lang="en">only</b> yalnızca</p><p><b lang="en">there isn’t</b> yok</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: öğrenci okusun; soruları sen, cevapları o okuyabilir. Son paragrafta dur ve sor: “İki yeşil göz kimin?”',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'There is a garden.', ok: false, fix: 'There isn’t a garden.' }, { s: 'There is only one bedroom.', ok: true },
      { s: 'There are three chairs in the kitchen.', ok: false, fix: 'There are two chairs.' }, { s: 'Pamuk is in the bathroom.', ok: false, fix: 'Pamuk is in the wardrobe.' },
    ].map(trueFalse).join('')}</div>`).replace('class="with-text"', 'class="with-text" style="grid-template-columns:1.3fr 1fr"'),
    note: 'Metin ekranda kalır; öğrenci cevabın geçtiği cümleyi göstersin. Son cümlede yer belli olduğu için “Pamuk is in …” denir; there is ilk kez söz edilen şey içindir.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Eve bak ve cevap ver', lead: 'Soruyu oku, resme bakıp cevap ver, sonra dokun.',
    body: `<div class="two" style="grid-template-columns:1fr 1.08fr;align-items:start"><div style="height:15em">${houseCut({ br: kitchen2 }, 'İki katlı bir ev: yukarıda yatak odası ve banyo, aşağıda oturma odası ve mutfak, sağda bahçe')}</div>
      <div class="stack" style="font-size:.92em">${[
        ['Is there a garden?', 'Yes, there is.'], ['How many chairs are there in the kitchen?', 'There are two chairs.'], ['Is there a mirror in the bedroom?', 'No, there isn’t.'], ['Are there two bathrooms?', 'No, there aren’t.'], ['Where is the sofa?', 'It is in the living room.'],
      ].map(([a, b]) => reveal(en(a), b)).join('')}</div></div>`,
    note: 'Beş sorudan sonra yer değiştirin: öğrenci bu resim hakkında üç soru sorsun, biri “How many …” ile başlasın. Öğretmen bazen yanlış cevap versin, öğrenci düzeltsin.',
  }),
  slide({
    sec: 3, min: 5, title: 'Evini anlat', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines">${[
        [['s', 'I'], ['v', 'live'], ['c', 'in a <span class="blank"></span>']], [['s', 'There'], ['v', 'are'], ['c', '<span class="blank"></span> rooms']],
        [['s', 'There'], ['v', 'is'], ['c', 'a <span class="blank"></span> in my <span class="blank"></span>']], [['s', 'There'], ['n', 'isn’t'], ['c', 'a <span class="blank"></span>']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['house', 'flat', 'kitchen', 'bathroom', 'bedroom', 'living room', 'garden', 'balcony', 'sofa', 'wardrobe', 'fridge', 'mirror', 'big', 'small', 'old'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendi evinle örnek ver: “I live in a flat. There are four rooms. There is an old sofa in my living room. There isn’t a garden.” Sonra öğrenciye iki soru sor: “How many windows are there in your bedroom?”',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Banyoda bir ayna var.', words: [['c', 'mirror'], ['s', 'There'], ['c', 'in'], ['c', 'bathroom'], ['v', 'is'], ['c', 'the'], ['c', 'a']], accept: 'There is a mirror in the bathroom' },
      { tr: 'Mutfakta buzdolabı var mı?', words: [['s', 'there'], ['c', 'kitchen'], ['c', 'a'], ['v', 'Is'], ['c', 'the'], ['c', 'fridge'], ['c', 'in']], accept: 'Is there a fridge in the kitchen' },
      { tr: 'Kaç yatak odası var?', words: [['v', 'are'], ['c', 'bedrooms'], ['s', 'there'], ['c', 'How'], ['c', 'many']], accept: 'How many bedrooms are there' },
      { tr: 'Bahçede çok sandalye yok.', words: [['c', 'garden'], ['n', 'aren’t'], ['c', 'many'], ['c', 'in'], ['s', 'There'], ['c', 'chairs'], ['c', 'the']], accept: 'There aren’t many chairs in the garden' },
    ].map(order).join('')}</div>`,
    note: 'Yer bilgisi hep sonda kalır. Biten her cümleyi sesli okut; ikinci ve üçüncü soruya kendi evi için cevap versin.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.05em">${[
      ['In my room has a bed.', '<u>There is</u> a bed in my room.'], ['There is two sofas.', 'There <u>are</u> two sofas.'], ['How many room are there?', 'How many <u>rooms</u> are there?'], ['Is there a garden? Yes, it is.', 'Is there a garden? Yes, <u>there</u> is.'], ['Kerem always come home late.', 'Kerem always <u>comes</u> home late.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk hata Türkçe “odamda var” kalıbından gelir. Son cümle he/she/it fiilindeki -s tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Mutfakta bir fırın var.', 'There is an oven in the kitchen.'], ['Evde iki banyo var.', 'There are two bathrooms in the house.'], ['Balkon yok.', 'There isn’t a balcony.'], ['Kaç sandalye var?', 'How many chairs are there?'], ['Kerem’in bir kedisi var.', 'Kerem has a cat.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Kısa hâller de doğrudur: “There’s an oven”, “There’s not a balcony”. Son cümlede there is kullanılmaz: sahip olan bir kişi var.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
