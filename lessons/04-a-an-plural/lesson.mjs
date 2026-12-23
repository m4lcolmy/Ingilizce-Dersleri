import { man, twoMen, adj } from '../../src/lib/art.mjs';
import { thing, things, pic } from '../../src/lib/art/esyalar.mjs';
import { en, sent, sayBtn, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast as base } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['an', 'men', 'women', 'books', 'pens', 'bags', 'keys', 'phones', 'wallets', 'tickets', 'watches', 'boxes', 'umbrellas', 'apples', 'oranges', 'eggs', 'students', 'teachers', 'doctors', 'drivers', 'chefs', 'friends'],
  vocabulary: ['book', 'pen', 'bag', 'key', 'phone', 'wallet', 'ticket', 'watch', 'box', 'umbrella', 'apple', 'orange', 'egg'],
  support: ['one', 'two', 'three', 'four', 'five', 'in'],
  names: [],
};

/* Hata bulma sorularında ve ödevde bilerek kullanılan yanlış yazımlar */
export const distractors = ['mans', 'womans', 'boxs', 'watchs', 'watchies'];

const cast = { ...base, kenji: { skin: 'a', hair: 'quiff', hairColor: '#17131f', shirt: '#d61f5c' } };
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const two = (mood, label) => twoMen({ ...cast.plain, mood }, { ...cast.can, outfit: '', mood }, label);
const it = (o, opt) => sent([['s', 'It'], ['v', 'is'], ['c', o]], opt);
const they = (o, opt) => sent([['s', 'They'], ['v', 'are'], ['c', o]], opt);

const text = [
  '“Hello! My name is Kenji. I am a student from Japan. <mark>In my bag</mark>: two books, three pens, a phone and an apple.”',
  '“But today … It is an old bag. One egg, two watches and four tickets? It is not my bag! I am not a driver!”',
  'Kerem is a driver. He is angry. “Two books and three pens? Kenji! I am not a student!”',
];

export const meta = {
  title: 'A Bag, Two Bags',
  goals: [`Bir eşyayı doğru söylerim: ${en('a bag, an umbrella')}.`, `Birden çok eşyayı söylerim: ${en('two bags, three boxes')}.`, `Sıfatı isimden önce koyarım: ${en('an old phone')}.`],
  next: 'Bu, şu, bunlar, şunlar: ev ve sınıf eşyaları',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('A bag, two bags'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${it('an umbrella', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${thing('umbrella', 'Bir şemsiye')}`,
    note: 'Selamlaş ve geçen dersin sorularını sor: “What is your name? Are you tired today?” Sonra masandan bir eşya göster ve adını söyle: “It is a phone.” Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Evet mi, hayır mı?', lead: 'Soruya cevap ver. Cevap hayırsa doğrusunu da söyle. Sonra dokun.',
    body: `<div class="pics">${[
      [c('kenji', 'happy', 'Japon öğrenci Kenji'), 'Is Kenji from Spain?', 'No, he isn’t.<br>He is from Japan.'], [c('kerem', 'tired', 'Yorgun bir şoför'), 'Is he a doctor?', 'No, he isn’t.<br>He is a driver.'],
      [adj('cold', 'Soğuk hava'), 'Is it hot today?', 'No, it isn’t.<br>It is cold.'], [two('happy', 'İki mutlu adam'), 'Are they happy?', 'Yes, they are.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Son iki dersin tekrarı: soru, kısa cevap ve olumsuz. “Yes, they’re” derse düzelt: kısa olumlu cevapta kısaltma yapılmaz.',
  }),
  slide({
    sec: 0, min: 2, title: 'Türkçede tek “bir”, İngilizcede iki', lead: 'İngilizcesini tahmin et, sonra satıra dokun. Neden bazen a, bazen an?',
    body: `<div class="contrast">
      <span class="tr-s">O <span class="suf">bir</span> çanta.</span>${reveal('', it('<u>a</u> bag'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">O <span class="suf">bir</span> elma.</span>${reveal('', it('<u>an</u> apple'), { cls: 'solo' })}<span class="hint"><b lang="en">apple</b> ünlü sesle başlar.</span>
      <span class="tr-s">O <span class="suf">bir</span> yumurta.</span>${reveal('', it('<u>an</u> egg'), { cls: 'solo' })}<span class="hint"><b lang="en">an egg</b>: iki kelime tek nefeste okunur.</span>
      <span class="tr-s">O <span class="suf">bir</span> anahtar.</span>${reveal('', it('<u>a</u> key'), { cls: 'solo' })}<span class="hint">Türkçesi ünlüyle başlar, ama İngilizce kelime <b lang="en">k</b> sesiyle başlar.</span>
    </div>`,
    note: 'Kuralı öğrenciye buldur: kelimenin ilk sesi ünlüyse an, değilse a. “A apple” deneyin, ağız takılır; an bu yüzden vardır. Meslekler de aynıdır: Ders 1’deki “a teacher” buradan gelir. Beklenen hata: “It is apple.”',
  }),
  slide({
    sec: 0, min: 1, title: 'A mı, an mı?', lead: 'Kelimenin ilk sesini dinle ve seç.',
    body: `<div class="qs" style="--n:4">${[
      ['orange', 'Bir portakal', 'an'], ['ticket', 'Bir bilet', 'a'], ['umbrella', 'Bir şemsiye', 'an'], ['watch', 'Bir kol saati', 'a'],
    ].map(([w, l, ok]) => `<div class="pq">${thing(w, l)}${choice({ before: 'It is', after: `${w}.`, ok, opts: ['a', 'an'] })}</div>`).join('')}</div>`,
    note: 'Kelimeyi önce sen söyle, öğrenci sesi duysun. Dörtte üç doğruysa devam et.',
  }),
  slide({
    sec: 0, min: 2, title: 'İki kitap: two books', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">bir kitap</span>${reveal('', '<span class="sent"><span class="t c">a book</span></span>', { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">iki <span class="suf">kitap</span></span>${reveal('', '<span class="sent"><span class="t c">two book<u>s</u></span></span>', { cls: 'solo' })}<span class="hint">Türkçede sayıdan sonra -lar gelmez. İngilizcede <b lang="en">-s</b> her zaman gelir.</span>
      <span class="tr-s">kitaplar</span>${reveal('', '<span class="sent"><span class="t c">book<u>s</u></span></span>', { cls: 'solo' })}<span class="hint">Çoğulda <b lang="en">a</b> ve <b lang="en">an</b> yoktur.</span>
      <span class="tr-s">üç kol saati</span>${reveal('', '<span class="sent"><span class="t c">three <u>watches</u></span></span>', { cls: 'solo' })}<span class="hint">Sonu <b>ch</b> ya da <b>x</b> ise <b>-es</b> gelir ve bir hece eklenir.</span>
      <span class="tr-s">iki erkek, iki kadın</span>${reveal('', '<span class="sent"><span class="t c">two <u>men</u>, two <u>women</u></span></span>', { cls: 'solo' })}<span class="hint">Bu iki kelime -s almaz, içi değişir.</span>
    </div>`,
    note: 'En sık hata “two book” olur, çünkü Türkçede sayı çoğulu zaten gösterir. Women “wimin” gibi okunur; dinlet ve tekrar ettir. -es kuralını iki kelimeyle sınırlı tut: watches, boxes.',
  }),
  slide({
    sec: 0, min: 1, title: 'Kaç tane?', lead: `${en('one, two, three, four, five')} ${sayBtn('one, two, three, four, five')} Say ve söyle, sonra dokun.`,
    body: `<div class="pics">${[
      [things('key', 3, 'Üç anahtar'), 'three keys'], [things('box', 2, 'İki kutu'), 'two boxes'], [things('egg', 5, 'Beş yumurta'), 'five eggs'], [things('umbrella', 4, 'Dört şemsiye'), 'four umbrellas'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'Sondaki -s duyulana kadar bekle. Tam cümle de iste: “They are keys.” Boxes iki hecedir: box-iz.',
  }),
  slide({
    sec: 0, min: 1, title: 'Sıfat isimden önce gelir', lead: 'İki cümleyi tek cümle yap, söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['It is a bag. It is big.', it('a <u>big</u> bag')], ['It is a phone. It is old.', it('<u>an</u> old phone')], ['It is an apple. It is small.', it('<u>a</u> small apple')], ['They are boxes. They are new.', they('<u>new</u> boxes')],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Sıra Türkçeyle aynıdır: büyük çanta = big bag. İkinci ve üçüncü satırda a/an hemen arkasındaki kelimeye göre değişir. Sıfat çoğul eki almaz: “news boxes” olmaz.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Çantadaki eşyalar', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:3">${[['bag', 'bag', 'çanta'], ['book', 'book', 'kitap'], ['pen', 'pen', 'tükenmez kalem'], ['key', 'key', 'anahtar'], ['phone', 'phone', 'telefon'], ['wallet', '<b>wal</b>let', 'cüzdan']]
      .map(([k, word, tr]) => wordCard({ art: thing(k), word, tr })).join('')}</div>`,
    note: 'Her kelimeyi a ile söylet: a bag, a book. Hepsi ünsüz sesle başlar. Sonra kendi masasından bir eşya gösterip cümle kursun: “It is a phone.”',
  }),
  slide({
    sec: 1, min: 3, title: 'Yedi eşya daha', lead: 'Dinle, tekrar et. Bu kelimelerin hangileri an ister?',
    body: `<div class="cards" style="--n:4">${[['ticket', '<b>tick</b>et', 'bilet'], ['watch', 'watch', 'kol saati'], ['box', 'box', 'kutu'], ['umbrella', 'um<b>brel</b>la', 'şemsiye'], ['apple', '<b>ap</b>ple', 'elma'], ['orange', '<b>or</b>ange', 'portakal'], ['egg', 'egg', 'yumurta']]
      .map(([k, word, tr]) => wordCard({ art: thing(k), word, tr })).join('')}
      <div class="tip"><p><b lang="en">an</b> isteyenler:</p>${reveal('', 'an umbrella<br>an apple<br>an orange<br>an egg', { cls: 'solo' })}</div></div>`,
    note: 'Watch yalnızca kol saatidir; duvar saati sonraki derstedir. Orange “orinc” gibi iki hecedir. Son kutuyu, öğrenci dört kelimeyi kendisi bulduktan sonra aç.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resim ve kelimeyi eşleştir', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([['wallet', 'a wallet', 'cüzdan'], ['orange', 'an orange', 'portakal'], ['key', 'a key', 'anahtar'], ['umbrella', 'an umbrella', 'şemsiye'], ['ticket', 'a ticket', 'bilet'], ['watch', 'a watch', 'kol saati']].map(([k, word, tr]) => ({ word, art: thing(k), tr })), [3, 0, 5, 1, 2, 4]),
    note: 'Eşleşen her kelimenin çoğulunu iste: wallets, oranges, watches. Çoğulda a/an düştüğünü dinle.',
  }),
  slide({
    sec: 1, min: 2, title: 'Bir taneden çok taneye', lead: 'Cümleyi çoğul yap, söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['It is a watch.', they('watches')], ['It is an umbrella.', they('umbrellas')], ['It is a small box.', they('small boxes')], ['He is a doctor.', they('doctors')], ['It is an old book.', they('old books')],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Üç şey birlikte değişir: it/he yerine they, is yerine are, a/an yerine -s. “They are a watches” derse hangi parçanın fazla olduğunu sor.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kimin eşyası?', lead: 'Kenji bir öğrenci, Kerem bir şoför. Eşyaları söyle: Bunlar kimin olabilir?',
    body: `<div class="pics">${[
      [things('book', 2, 'İki kitap'), 'two books'], [things('ticket', 4, 'Dört bilet'), 'four tickets'], [things('pen', 3, 'Üç kalem'), 'three pens'], [thing('egg', 'Bir yumurta'), 'an egg'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'Önce İngilizcesini söylesin, sonra “Kenji” ya da “Kerem” diye tahmin etsin. Tahminleri düzeltme; cevap metinde.',
  }),
  slide({
    sec: 2, min: 5, title: en('It is not my bag!'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read">${passage(text)}
    <div class="gloss">${thing('bag', 'Çanta')}<p><b lang="en">in my bag</b> çantamda</p><p><b lang="en">one, two, three, four</b> bir, iki, üç, dört</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: öğrenci okusun. Olay: Kenji ile Kerem’in çantaları karışmış. “In my bag” burada kalıptır; my ve your Ders 6’da açıklanır. Sor: Kenji eski çantayı nereden anlıyor?',
  }),
  slide({
    sec: 2, min: 3, title: 'Cevabı metinde bul', lead: 'Metne bak ve seç. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      trueFalse({ s: 'Kenji is a driver.', ok: false, fix: 'He is a student.' }),
      choice({ before: 'Kenji: a phone and an', ok: 'apple', opts: ['egg', 'apple', 'orange'] }), choice({ before: 'Kerem: four', ok: 'tickets', opts: ['watches', 'pens', 'tickets'] }), trueFalse({ s: 'Kerem is happy.', ok: false, fix: 'He is angry.' }),
    ].join('')}</div>`),
    note: 'Metin ekranda kalır; öğrenci cevabın geçtiği yeri göstersin. İkinci paragraftaki eşyalar Kerem’indir. “A phone and an …” sorusunda üç seçenek de an alır; cevap yalnızca metindedir.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Çantandan eşyalar göster', lead: 'Eşyayı göster ve söyle. İki kez: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines">${[
        [['s', 'It'], ['v', 'is'], ['c', 'a <span class="blank"></span>']], [['s', 'It'], ['v', 'is'], ['c', 'an old <span class="blank"></span>']],
        [['s', 'They'], ['v', 'are'], ['c', 'two <span class="blank"></span>']], [['s', 'They'], ['v', 'are'], ['n', 'not'], ['c', '<span class="blank"></span>']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['book', 'pen', 'bag', 'key', 'phone', 'wallet', 'ticket', 'watch', 'box', 'umbrella', 'big', 'small', 'new', 'old'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendi eşyanla örnek ver: “It is a wallet. It is an old wallet. They are two keys. They are not pens.” Bankadaki kelimeler tekildir; çoğul ekini öğrenci koyar. Konuşurken kesme, turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Sor ve cevap ver', lead: 'Soruyu oku, resme bakıp cevap ver. Sonra dokun.',
    body: `<div class="pics">${[
      [thing('oldPhone', 'Eski bir telefon'), 'Is it a new phone?', 'No, it isn’t.<br>It is an old phone.'], [things('orange', 3, 'Üç portakal'), 'Are they apples?', 'No, they aren’t.<br>They are oranges.'],
      [thing('wallet', 'Bir cüzdan'), 'Is it a wallet?', 'Yes, it is.'], [two('neutral', 'İki erkek'), 'Are they women?', 'No, they aren’t.<br>They are men.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Dört sorudan sonra tahmin çalışması yap: öğretmen bir eşya düşünür, öğrenci soruyla bulur: “Is it big? Is it an umbrella?” Sonra yer değiştirin; öğretmen sorar, öğrenci kısa cevap verir.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'O eski bir şemsiye.', words: [['c', 'umbrella'], ['v', 'is'], ['c', 'old'], ['s', 'It'], ['c', 'an']], accept: 'It is an old umbrella' },
      { tr: 'Onlar küçük kutular.', words: [['c', 'boxes'], ['s', 'They'], ['c', 'small'], ['v', 'are']], accept: 'They are small boxes' },
      { tr: 'O yeni bir telefon mu?', words: [['c', 'new'], ['s', 'it'], ['c', 'phone'], ['v', 'Is'], ['c', 'a']], accept: 'Is it a new phone' },
      { tr: 'Ali ve Murat öğrenci değil.', words: [['n', 'not'], ['s', 'Murat'], ['c', 'students'], ['s', 'and'], ['v', 'are'], ['s', 'Ali']], accept: ['Ali and Murat are not students', 'Murat and Ali are not students'] },
    ].map(order).join('')}</div>`,
    note: 'Son cümlede Türkçe “öğrenci” tekil kalır, İngilizce students çoğuldur: iki kişi var. Biten her cümleyi sesli okut.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['It is a apple.', 'It is <u>an</u> apple.'], ['two book and three pen', 'two <u>books</u> and three <u>pens</u>'], ['They are a boxes.', 'They are <u>boxes</u>.'], ['It is a bag big.', 'It is a <u>big bag</u>.'], ['Ali and Can are two mans.', 'Ali and Can are two <u>men</u>.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Her hatanın nedenini Türkçe sor: ses mi, sayı mı, sıra mı? İkinci satır en sık yapılan hatadır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['O bir portakal.', 'It is an orange.'], ['O büyük bir kitap.', 'It is a big book.'], ['Onlar eski telefonlar.', 'They are old phones.'], ['üç kol saati ve iki anahtar', 'three watches and two keys'], ['Biz doktor değiliz.', 'We are not doctors.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Kısa hâller de doğrudur: “It’s an orange.” Son cümlede “We are not doctor” beklenen hatadır; biz birden çok kişiyiz.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
