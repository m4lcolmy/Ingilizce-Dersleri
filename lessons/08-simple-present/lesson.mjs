import { man, oldMan } from '../../src/lib/art.mjs';
import { act, clock, week, pairAt, icon } from '../../src/lib/art/rutinler.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['eyes', 'eggs', 'books', 'students'],
  vocabulary: ['get up', 'wash', 'have breakfast', 'go to work', 'come home', 'study', 'cook', 'eat', 'lunch', 'dinner', 'read', 'watch TV', 'go to bed', 'sleep'],
  support: ['the', 'at', "o'clock", 'morning', 'evening', 'every', 'day', 'school'],
  names: ['Marco'],
};
export const distractors = [];

const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const marco = { skin: 'a', hair: 'curly', hairColor: '#a8672c', shirt: '#0a7a50', outfit: 'chef' };
const S = (s, v, o, opt) => sent([['s', s], ['v', v], ...(o ? [['c', o]] : [])], opt);

const text = [
  'Hello! I am small and young. I have green eyes. Kerem is my friend.',
  'I get up at five o’clock <mark>every day</mark>. I wash. I am hungry, but Kerem is <mark>in bed</mark>! We have breakfast at seven o’clock.',
  'The children go to school and their parents go to work. I sleep!',
  'Kerem and I eat dinner at eight o’clock. We watch TV in the evening. We go to bed at twelve o’clock.',
  'I am not a student. I am Pamuk. I am a cat!',
];

const machine = [
  ['I', 'get up', 'at seven o’clock', 'Ben yedide kalkarım.'], ['We', 'watch', 'TV in the evening', 'Biz akşamleyin televizyon izleriz.'], ['They', 'go', 'to school every day', 'Onlar her gün okula gider.'],
  ['You', 'come', 'home at six o’clock', 'Sen altıda eve gelirsin.'], ['We', 'are', 'tired in the evening', 'Biz akşamleyin yorgunuz.'], ['I', 'study', 'English every day', 'Ben her gün İngilizce çalışırım.'],
  ['They', 'cook', 'dinner every evening', 'Onlar her akşam yemek pişirir.'], ['I', 'am', 'hungry in the morning', 'Ben sabahleyin açım.'], ['We', 'have', 'breakfast at eight o’clock', 'Biz sekizde kahvaltı yaparız.'],
  ['You', 'read', 'a book every evening', 'Sen her akşam kitap okursun.'], ['I', 'go', 'to bed at eleven o’clock', 'Ben on birde yatarım.'], ['They', 'eat', 'lunch at one o’clock', 'Onlar birde öğle yemeği yer.'],
];

export const meta = {
  title: 'I Get Up at Seven',
  goals: ['Her gün yaptığım işleri söylerim.', `Saat ve zaman eklerim: ${en('at seven o’clock, in the morning, every day')}.`, '14 yeni kelime ve kalıpla günümü anlatırım.'],
  next: 'Geniş zamanda he, she, it: “O her gün futbol oynar.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('I get up at seven'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${S('I', 'get up', 'at seven o’clock', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${act('get up', 'Sabah yatağında gerinen bir adam')}`,
    note: 'Selamlaş: “Hello! Are you tired today?” Sonra resme bakıp günün nasıl başladığını Türkçe konuşun. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Onu tarif et', lead: `Son iki dersten. ${en('He is')}, ${en('he has')} ve ${en('his')} ile iki cümle söyle, sonra resme dokun.`,
    body: `<div class="pics">${[
      [oldMan('Gözlüklü, gri sakallı, yaşlı bir adam'), 'Halil', 'He is a grandfather.<br>His beard is grey.'], [c('can', 'happy', 'Kıvırcık kahverengi saçlı bir genç'), 'Can', 'He has curly hair.<br>His hair is brown.'],
      [c('ali', 'neutral', 'Bıyıklı bir aşçı'), 'Ali', 'He has a moustache.<br>His brother is Can.'], [c('murat', 'neutral', 'Gözlüklü bir öğretmen'), 'Murat', 'He has glasses.<br>His wife is Elif.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>`,
    note: 'Başka doğru cümleler de olur. Beklenen hata: “He is curly hair.” Sahip olduğu şey için has, kendisi için is. Her resimde bir his cümlesi iste.',
  }),
  slide({
    sec: 0, min: 1, title: 'Dört hareketle başla', lead: 'Dinle, tekrar et, anlamını tahmin et. Sonra karta dokun.',
    body: `<div class="cards tall" style="--n:4">${[['get up', 'get up', 'kalkmak'], ['go to work', 'go to work', 'işe gitmek'], ['eat', 'eat', 'yemek yemek'], ['sleep', 'sleep', 'uyumak']]
      .map(([k, word, tr]) => wordCard({ art: act(k), word, tr })).join('')}</div>`,
    note: 'Bunlar ilk hareket kelimeleridir; öbürleri kelime bölümünde gelecek. Get up iki parçadır, birlikte söylet. Work iş demektir; “go to work” kalıbını bütün olarak ver.',
  }),
  slide({
    sec: 0, min: 2, title: 'Türkçede fiil sonda, İngilizcede öznenin arkasında', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Biz uyu<span class="suf">ruz</span>.</span>${reveal('', S('We', 'sleep'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Ben işe gid<span class="suf">erim</span>.</span>${reveal('', S('I', 'go', 'to work'), { cls: 'solo' })}<span class="hint">Fiil hep aynı kalır. Kimin yaptığını özne söyler.</span>
      <span class="tr-s">Siz yedide kalk<span class="suf">arsınız</span>.</span>${reveal('', S('You', 'get up', 'at seven o’clock'), { cls: 'solo' })}<span class="hint">Önce kim, hemen arkasından fiil. Saat en sonda.</span>
      <span class="tr-s">Onlar okula gid<span class="suf">er</span>.</span>${reveal('', S('They', 'go', 'to school'), { cls: 'solo' })}<span class="hint"></span>
    </div>`,
    note: 'Dersin ana fikri. Beklenen hata Türkçe sırasıdır: “I at seven get up.” Kalemle Türkçede sondaki fiilden İngilizcede ikinci sıradaki fiile çizgi çek. Bu derste yalnızca I, you, we, they var; he/she/it sonraki derste.',
  }),
  slide({
    sec: 0, min: 2, title: 'Fiil varsa am ve are yok', lead: `Durum, meslek ve sıfatta ${en('am / are')} gerekir. Hareket varsa onun yerini fiil alır.`,
    body: `<div class="qs" style="--n:3">${[
      ['I', 'tired.', 'am', ['am', 'go', 'am go'], 'Ben yorgunum.'], ['I', 'to work.', 'go', ['am', 'am go', 'go'], 'Ben işe giderim.'], ['We', 'eggs.', 'eat', ['eat', 'are', 'are eat'], 'Biz yumurta yeriz.'],
      ['They', 'students.', 'are', ['go', 'are', 'are go'], 'Onlar öğrenci.'], ['You', 'at seven.', 'get up', ['are get up', 'get up'], 'Sen yedide kalkarsın.'], ['We', 'hungry.', 'are', ['are', 'eat', 'are eat'], 'Biz açız.'],
    ].map(([a, b, ok, opts, tr]) => choice({ before: a, after: b, ok, opts, tr })).join('')}</div>`,
    note: 'Beklenen hata: “I am go to work.” Yedi ders boyunca her cümlede am/is/are vardı, bu yüzden eklemek ister. Her soruda sor: Hareket var mı? Altıda beş doğruysa devam et.',
  }),
  slide({
    sec: 0, min: 2, title: 'Ne zaman?', lead: 'Zamanı İngilizce söyle, sonra resme dokun.',
    body: `<div class="pics">${[
      [clock(7, { label: 'Saat yedi' }), 'saat yedide', 'at seven o’clock'], [clock(8, { sky: 'rise', label: 'Güneş doğarken saat sekiz' }), 'sabah sekizde', 'at eight o’clock<br>in the morning'], [clock(9, { sky: 'moon', label: 'Gece saat dokuz' }), 'akşam dokuzda', 'at nine o’clock<br>in the evening'], [week([0, 1, 2, 3, 4, 5, 6], { label: 'Bütün günleri işaretli hafta' }), 'her gün', 'every day'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="tr">${q}</b>`, a)).join('')}</div>
      <div class="tip"><p>Saatten önce ${en('<b>at</b>')}, günün bölümünden önce ${en('<b>in the</b>')} gelir. ${en('<b>every</b>')} varsa ikisi de yok: ${en('<b>every morning</b>')}.</p></div>`,
    note: '“In the morning” kalıp olarak öğrenilir; the’yı ayrıca anlatma. Sonra her zamana bir cümle iste: “I get up at seven o’clock.” Beklenen hatalar: “in seven o’clock”, “in the every day”.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Günün işleri', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards tall" style="--n:5">${[['wash', 'wash', 'yıkanmak'], ['study', '<b>stu</b>dy', 'ders çalışmak'], ['cook', 'cook', 'yemek pişirmek'], ['come home', 'come home', 'eve gelmek'], ['read', 'read', 'okumak']]
      .map(([k, word, tr]) => wordCard({ art: act(k), word, tr })).join('')}</div>
      <div class="tip"><p>İşe ve okula giderken ${en('<b>to</b>')} var: ${en('<b>go to work, go to school</b>')}. Eve gelirken yok: ${en('<b>come home</b>')}.</p></div>`,
    note: 'Her kelimeyi iki kez söylet, sonra “I” ile kısa cümle iste: “I cook.” Beklenen hata: “come to home”. Study derse çalışmaktır, işte çalışmak değildir.',
  }),
  slide({
    sec: 1, min: 3, title: 'Yemekler ve akşam', lead: 'Dinle, tekrar et, anlamını tahmin et. Penceredeki gökyüzüne de bak.',
    body: `<div class="cards tall" style="--n:5">${[['have breakfast', 'have <b>break</b>fast', 'kahvaltı yapmak'], ['lunch', 'lunch', 'öğle yemeği'], ['dinner', '<b>din</b>ner', 'akşam yemeği'], ['watch TV', 'watch T<b>V</b>', 'televizyon izlemek'], ['go to bed', 'go to bed', 'yatmak']]
      .map(([k, word, tr]) => wordCard({ art: act(k), word, tr })).join('')}</div>
      <div class="tip"><p>Yemeklerde ${en('<b>eat</b>')} de ${en('<b>have</b>')} de olur: ${en('<b>eat lunch</b>')}, ${en('<b>have lunch</b>')}.</p></div>`,
    note: 'Go to bed yatağa gitmektir, sleep uyumaktır: “I go to bed at eleven o’clock.” Watch daha önce kol saati demekti; burada izlemek fiilidir. Beklenen hata: “make breakfast”.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resme uygun kelimeyi bul', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([['study', 'ders çalışan biri'], ['cook', 'yemek pişiren biri'], ['wash', 'yıkanan biri'], ['come home', 'eve gelen biri'], ['go to bed', 'yatağına giden biri'], ['read', 'kitap okuyan biri']].map(([w, tr]) => ({ word: w, art: act(w), tr })), [3, 0, 5, 2, 4, 1]),
    note: 'Study ile read karışabilir: study’de masada yazıyor, read’de koltukta okuyor. Eşleşen her kelimeyle “We …” cümlesi kurdur ve bir zaman ekletir.',
  }),
  slide({
    sec: 1, min: 2, title: 'Fiili sen söyle', lead: 'Eksik kelimeyi bul ve cümlenin tamamını söyle. Dikkat: Bazen fiil değil, am ya da are gerekir.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en" style="font-size:2.35em"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: 'Birden fazla doğru cevap olabilir: have/eat breakfast, cook/eat/have dinner, go/come home. Anlamlıysa kabul et. Tired ve hungry gelince am/are gerekir; en değerli sorular bunlardır.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Bu kimin günü?', lead: 'Metindeki kişi günde bunları yapıyor. Onun ağzından söyle, sonra dokun.',
    body: `<div class="pics">${[
      [clock(5, { sky: 'rise', label: 'Güneş doğarken saat beş' }), 'kalkmak', 'I get up<br>at five o’clock.'], [icon('breakfast', 'Kahvaltı masası'), 'kahvaltı', 'We have breakfast.'], [icon('tv', 'Televizyon'), 'televizyon', 'We watch TV<br>in the evening.'], [icon('bed', 'Bir yatak'), 'yatmak', 'We go to bed<br>at twelve o’clock.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="tr">${q}</b>`, a)).join('')}</div>`,
    note: 'Kim olduğunu söyleme; metnin son satırında ortaya çıkacak. Tahmin iste: Öğretmen mi, şoför mü, çocuk mu? Resimde saat yoksa öğrenci istediği saati söyleyebilir.',
  }),
  slide({
    sec: 2, min: 5, title: en('Hello! I am…'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku. Konuşan kim?',
    body: `<div class="read" style="font-size:.91em">${passage(text)}
    <div class="gloss">${icon('bed', 'Bir yatak')}<p><b lang="en">in bed</b> yatakta</p><p><b lang="en">every day</b> her gün</p></div></div>`,
    note: 'Her paragraftan sonra dur ve sor: Sence kim? İpuçları: small, green eyes, I sleep. İkinci okumada öğrenci okusun. “Kerem and I” = we. Beklenen okuma hatası: o’clock’ı atlamak.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Pamuk has blue eyes.', ok: false, fix: 'Pamuk has green eyes.' }, { s: 'The children go to school.', ok: true },
      { s: 'They have breakfast at five o’clock.', ok: false, fix: 'They have breakfast at seven o’clock.' }, { s: 'They watch TV in the evening.', ok: true },
    ].map(trueFalse).join('')}</div>`),
    note: 'They = Kerem ve Pamuk; bunu baştan söyle. Öğrenci cevabın geçtiği satırı kalemle çizsin. Sonra sor: Pamuk neden beşte aç? Beşte kalkıyor, ama kahvaltı yedide.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Kendi gününü anlat', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.45em">${[
        [['s', 'I'], ['v', 'get up'], ['c', 'at <span class="blank"></span> o’clock']], [['s', 'I'], ['v', 'have'], ['c', 'breakfast <span class="blank"></span>']],
        [['s', 'I'], ['v', 'go'], ['c', 'to <span class="blank"></span> every day']], [['s', 'I'], ['v', 'am'], ['c', '<span class="blank"></span> in the evening']], [['s', 'I'], ['v', 'go'], ['c', 'to bed at <span class="blank"></span> o’clock']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['six', 'seven', 'eight', 'ten', 'eleven', 'work', 'school', 'tired', 'happy', 'hungry'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendinle örnek ver. Yarım saatler henüz yok; en yakın tam saati söylesin. İşe ya da okula gitmiyorsa üçüncü satırı “I study every day” yapsın. Hataları turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Ali ve Marco’nun günü', lead: `Saate ve resme bak. Önce ${en('they')} ile anlat, sonra dokun.`,
    body: `<div class="pics">${[
      ['up', 6, 'İki aşçı yeni uyanmış, saat altı', 'They get up at six o’clock.<br>They are tired.'], ['walk', 9, 'İki aşçı işe gidiyor, saat dokuz', 'They go to work<br>at nine o’clock.'],
      ['cook', 11, 'İki aşçı ocağın başında, saat on bir', 'They cook lunch<br>at eleven o’clock.'],
    ].map(([k, h, label, a]) => reveal(pairAt({ ...cast.ali }, marco, k, h, label), a)).join('')}${reveal(clock(12, { sky: 'moon', label: 'Gece saat on iki' }) + '<b lang="tr">yatmak</b>', 'They go to bed<br>at twelve o’clock.')}</div>`,
    note: 'Marco, Ali’nin İtalyan iş arkadaşıdır. İkinci turda öğrenci Ali olsun ve “Marco and I” ya da “we” ile anlatsın: “We get up at six o’clock.” Beklenen hata: “They are get up.”',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Biz her akşam kitap okuruz.', words: [['c', 'every'], ['c', 'books'], ['s', 'We'], ['c', 'evening'], ['v', 'read']], accept: ['We read books every evening', 'every evening We read books'] },
      { tr: 'Onlar altıda eve gelir.', words: [['c', 'six'], ['v', 'come'], ['c', 'at'], ['s', 'They'], ['c', 'o’clock'], ['c', 'home']], accept: ['They come home at six o’clock', 'at six o’clock They come home'] },
      { tr: 'Biz sabahleyin mutluyuz.', words: [['c', 'happy'], ['s', 'We'], ['v', 'are'], ['c', 'morning'], ['c', 'in'], ['c', 'the']], accept: ['We are happy in the morning', 'in the morning We are happy'] },
      { tr: 'Annem ve babam işe gider.', words: [['c', 'work'], ['s', 'parents'], ['v', 'go'], ['s', 'My'], ['c', 'to']], accept: 'My parents go to work' },
    ].map(order).join('')}</div>`,
    note: 'Zaman ifadesi başa da gelebilir; program kabul eder. My parents = they, bu yüzden go. Üçüncü cümlede hareket yok, durum var: are.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I am go to work.', 'I <u>go</u> to work.'], ['We dinner eat.', 'We <u>eat dinner</u>.'], ['I get up in seven o’clock.', 'I get up <u>at</u> seven o’clock.'], ['They come to home.', 'They <u>come home</u>.'], ['I tired in the evening.', 'I <u>am</u> tired in the evening.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk ve son cümleyi yan yana koy: go varsa am yok, tired tek başınaysa am gerekir. İkinci hata Türkçe sırasından gelir.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Ben her gün ders çalışırım.', 'I study every day.'], ['Biz sekizde kahvaltı yaparız.', 'We have breakfast at eight o’clock.'], ['Onlar akşamleyin televizyon izler.', 'They watch TV in the evening.'], ['Ben on birde yatarım.', 'I go to bed at eleven o’clock.'], ['Biz akşamleyin yorgunuz.', 'We are tired in the evening.']]
      .map(([a, b]) => `<li style="grid-template-columns:14em 1fr auto"><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'O’clock yazılmazsa da doğrudur: “at eight”. TV büyük harfle yazılır. Son cümlede hareket yok; “We tired” yazarsa beşinci slayttaki soruyu yeniden sor.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
