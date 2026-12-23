import { cat, nameTag } from '../../src/lib/art.mjs';
import * as A from '../../src/lib/art/etkinlikler.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';

export const words = {
  grammar: ['can', "can't", 'cannot', 'opens', 'asks', 'answers', 'calls', 'plays', 'swims', 'speaks', 'drives', 'climbs', 'runs', 'sings', 'boxes', 'birds', 'friends', 'cats', 'bags', 'bedrooms'],
  vocabulary: ['drive', 'fly', 'jump', 'climb', 'fix', 'carry', 'open', 'close', 'strong', 'heavy', 'fast', 'well', 'piano'],
  support: ['bird', 'high', 'little', 'car'],
  names: ['Pamuk', 'Marco', 'Kenji', 'Halil'],
};

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = ['cans', "don't", "doesn't", 'flys'];

const V = (s, v, o, opt) => sent([['s', s], ['v', v], ...(o ? [['c', o]] : [])], opt);
const NO = (s, v, o, opt) => sent([['s', s], ['n', 'can’t'], ['v', v], ...(o ? [['c', o]] : [])], opt);
const Q = (s, v, o, opt) => sent([['v', 'Can'], ['s', s], ['v', v], ...(o ? [['c', o]] : [])], { end: '?', ...opt });

const text = [
  'Murat has a new piano for his wife, Elif. She can play the piano very <mark>well</mark>. But the piano is <mark>heavy</mark>, and Murat can’t carry it.',
  'He calls his friends. Ali is very <mark>strong</mark>. He can carry heavy boxes. Kerem is strong, too. He can drive a bus, but he can’t drive a piano!',
  'The three men carry the piano to the house, and Can opens the door. But the door is small! The piano can’t go in.',
  '“Can you fix the door, Ali?” asks Murat. “No, I can’t. I am a chef!” answers Ali. “But your garden is big.”',
  'Today the piano is in the garden. Elif plays it every evening, and the birds sing with the piano.',
];

export const meta = {
  title: 'I can, I can’t',
  goals: [`Ne yapabildiğimi ve yapamadığımı söylerim: ${en('I can swim, I can’t drive')}.`, `Sorar ve kısa cevap veririm: ${en('Can you …? Yes, I can.')}`, 'Yetenekleri anlatan 13 yeni kelime öğrenirim.'],
  next: 'Some ve any ile alışveriş: “Biraz süt ve iki domates lazım.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('I can, I can’t'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em"><div class="stack">${V('I', 'can swim', '', { size: 'big' })}${NO('I', 'drive', '', { size: 'big' })}</div>
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${A.climb('kenji', 'Kayaya tırmanan Kenji')}`,
    note: 'Kendinle örnek ver: “I can swim. I can’t drive.” Öğrenci anlamı kendisi çıkarsın. Bizim öğrencimiz Can’ın adı da aynı yazılır ama Türkçe okunur; fiil olan can “ken” gibi okunur. Bir kez söyle, geç.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Nerede?', lead: 'Resme bak, bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [A.catUnderTable('Masanın altında bir kedi'), 'The cat is under the table.'], [A.catBetweenBoxes('İki kutunun arasında bir kedi'), 'The cat is between the boxes.'],
      [A.guitarOnChair('Sandalyenin üstünde bir gitar'), 'There is a guitar on the chair.'], [A.catAtDoor('Kapının önünde bir kedi'), 'There is a cat in front of the door.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'İlk ikisinde “The cat is…”, son ikisinde “There is…” iste. Öğrenci iki kalıbı da kullanabilir; doğruysa kabul et. “In front the door” derse of parçasını sor.',
  }),
  slide({
    sec: 0, min: 2, title: '“-ebil” ayrı bir kelime: can', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Ben yüz<span class="suf">ebil</span>irim.</span>${reveal('', V('I', 'can swim'), { cls: 'solo' })}<span class="hint"><b lang="en">Can</b> fiilden önce, ayrı durur.</span>
      <span class="tr-s">O (Zeynep) dans ed<span class="suf">ebil</span>ir.</span>${reveal('', V('She', 'can dance'), { cls: 'solo' })}<span class="hint">Fiil yalın: <b lang="en">dance</b>, sonunda s yok.</span>
      <span class="tr-s">O (Can) araba kullan<span class="suf">ama</span>z.</span>${reveal('', NO('He', 'drive'), { cls: 'solo' })}<span class="hint">Uzun hâli tek kelimedir: <b lang="en">cannot</b>.</span>
      <span class="tr-s">Onlar uç<span class="suf">ama</span>z.</span>${reveal('', NO('They', 'fly'), { cls: 'solo' })}<span class="hint"></span>
    </div>`,
    note: 'Drive ve fly yeni kelimedir, Türkçesi yanında durur. Türkçede ek fiilin içine girer, İngilizcede can fiilin önünde bekler. Can’t’ı uzun ve güçlü söyle; olumlu can kısa ve zayıf okunur.',
  }),
  slide({
    sec: 0, min: 2, title: 'Bütün kişilerde aynı', lead: `Cümleyi ${en('<b>can</b>')} ile yeniden söyle, sonra dokun.`,
    body: `<div class="stack" style="font-size:1.1em">${[
      ['He swims.', V('He', 'can swim')], ['She plays the guitar.', V('She', 'can play', 'the guitar')], ['I speak English.', V('I', 'can speak', 'English')], ['It runs.', V('It', 'can run')], ['They sing.', V('They', 'can sing')],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Beklenen hata “He can swims.” İlk iki satırda s’nin düştüğünü kalemle göster: s gider, can gelir. Hızlı bitirirse aynı cümleleri can’t ile söylet.',
  }),
  slide({
    sec: 0, min: 2, title: 'Soru: Can başa geçer', lead: `Cümleyi soruya çevir, sonra dokun. ${en('<b>Do</b>')} kullanılmaz.`,
    body: `<div class="stack" style="font-size:1.05em">${[
      ['You can swim.', Q('you', 'swim')], ['He can play chess.', Q('he', 'play', 'chess')], ['She can speak Turkish.', Q('she', 'speak', 'Turkish')], ['They can cook.', Q('they', 'cook')],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>
      <div class="row" style="gap:1.2em;font-size:1.05em">${reveal('Kısa cevap: Evet', 'Yes, I can.')}${reveal('Kısa cevap: Hayır', 'No, I can’t.')}</div>`,
    note: 'Türkçedeki “mi” sonda durur, can ise başa geçer. Öğrenci Ders 11’den “Do you can swim?” diye sorabilir: can varsa do yoktur. Sonra dört soruyu öğrenciye sor, kısa cevap versin.',
  }),
  slide({
    sec: 0, min: 1, title: 'Yapabilir mi?', lead: 'Resme bak ve doğru kelimeyi seç.',
    body: `<div class="qs" style="--n:4">${[
      [A.bird('Uçan bir kuş'), 'It', 'fly.', 'can'], [cat('Bir kedi'), 'It', 'speak.', 'can’t'],
      [A.cantCarry('plain', 'Kutuyu kaldıramayan bir adam'), 'He', 'carry it.', 'can’t'], [A.playPiano('kenji', 'Piyano çalan Kenji'), 'He', 'play the piano.', 'can'],
    ].map(([art, a, b, ok]) => `<div class="pq">${art}${choice({ before: a, after: b, ok, opts: ['can', 'can’t'] })}</div>`).join('')}</div>`,
    note: 'Carry = taşımak, resimden ver. Kedi için ikinci cümle iste: “It can run.” Dörtte üç doğruysa kelime bölümüne geç; değilse 3. slayta dön.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Sekiz fiil', lead: `Dinle, tekrar et, anlamını tahmin et. Sonra ${en('<b>I can</b>')} ya da ${en('<b>I can’t</b>')} ile söyle.`,
    body: `<div class="cards" style="--n:4">${[
      [A.drive('murat'), 'drive', 'araba kullanmak'], [A.bird(), 'fly', 'uçmak'], [A.jump(), 'jump', 'zıplamak'], [A.climb(), 'climb', 'tırmanmak'],
      [A.fix('can'), 'fix', 'tamir etmek'], [A.carry(), '<b>car</b>ry', 'taşımak'], [A.openDoor(), '<b>o</b>pen', 'açmak'], [A.closeDoor(), 'close', 'kapatmak'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>`,
    note: 'Climb’ın sonundaki b okunmaz. Close burada “klouz” diye okunur. Open kapı, pencere ve kitap içindir. Türkçede “ışığı aç” da deriz; onu şimdi açma.',
  }),
  slide({
    sec: 1, min: 3, title: 'Güçlü, ağır, hızlı, iyi', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:5">${[
      [A.strong(), 'strong', 'güçlü'], [A.heavy(), '<b>hea</b>vy', 'ağır'], [A.fast('can'), 'fast', 'hızlı'], [A.playWell('murat'), 'well', 'iyi (bir biçimde)'], [A.piano(), 'pi<b>a</b>no', 'piyano'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>
      <div class="qs" style="--n:2"><div class="tip"><p><b lang="en">good</b> kişiyi, <b lang="en">well</b> işi anlatır:<br>${en('He is a <b>good</b> driver. He can drive <b>well</b>.')}</p></div><div class="tip"><p>Ne kadar iyi?<br>${en('I can swim <b>very well</b>. I can swim <b>a little</b>.')}</p></div></div>`,
    note: 'Well ve fast cümlenin sonuna gelir. A little = biraz; kalıp olarak ver. Öğrenciye sor: “Can you speak English?” Beklenen cevap: “Yes, a little.”',
  }),
  slide({
    sec: 1, min: 2, title: 'Hangi hareket?', lead: `Önce resme, sonra kelimeye dokun. Ardından ${en('<b>can</b>')} ile cümle kur.`,
    body: match([[A.jump('kenji'), 'jump', 'zıplayan adam'], [A.drive('kerem'), 'drive', 'araba kullanan adam'], [A.climb('marco'), 'climb', 'kayaya tırmanan adam'], [A.fix('murat'), 'fix', 'bisiklet tamir eden adam'], [A.carry('kerem'), 'carry', 'kutu taşıyan adam'], [A.bird(), 'fly', 'uçan kuş']].map(([art, word, tr]) => ({ art, word, tr })), [4, 2, 5, 0, 3, 1]),
    note: 'Her eşleşmeden sonra bir cümle iste: “He can jump. It can fly.” Fiilin yalın kaldığını dinle.',
  }),
  slide({
    sec: 1, min: 2, title: 'Can mı, can’t mı?', lead: 'İlk cümleyi oku. Sonra doğru kelimeyi seç.',
    body: `<div class="qs" style="--n:2;font-size:.93em">${[
      { before: 'The box is very heavy. I', after: 'carry it.', ok: 'can’t' }, { before: 'He is a bus driver. He', after: 'drive a bus.', ok: 'can' },
      { before: 'The window is high. The baby', after: 'open it.', ok: 'can’t' }, { before: 'Pamuk is a cat. It', after: 'climb and jump.', ok: 'can' },
      { before: 'He is strong. He', after: 'carry heavy bags.', ok: 'can' }, { before: 'The door is small. The sofa', after: 'go in.', ok: 'can’t' },
    ].map((q) => choice({ ...q, opts: ['can', 'can’t'] })).join('')}</div>`,
    note: 'Yalnızca kelimeyi değil, tüm cümleyi söylet. High = yüksek, destek kelimesidir. Her soruda ilk cümledeki ipucunun hangisi olduğunu göstersin: heavy, driver, high, cat, strong, small.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kim ne yapabilir?', lead: 'Bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [nameTag('Elif'), 'Elif: play the piano', 'She can play the piano.'], [A.strong('aliSade', 'Ağırlık kaldıran Ali'), 'Ali: strong', 'He can carry heavy boxes.'],
      [A.drive('kerem', 'Araba kullanan Kerem'), 'Kerem', 'He can drive.'], [A.cantCarry('murat', 'Kutuyu kaldıramayan Murat'), 'Murat', 'He can’t carry it.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>`,
    note: 'Sonra Türkçe sor: Murat’ın evine çok ağır bir piyano geliyor. Kapı küçük. Sizce piyano nereye gider? Tahminleri al, cevabı metinde arasınlar.',
  }),
  slide({
    sec: 2, min: 5, title: en('The heavy piano'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read" style="font-size:.85em">${passage(text)}
    <div class="gloss">${A.piano('Piyano')}<p><b lang="en">heavy</b> ağır</p><p><b lang="en">strong</b> güçlü</p><p><b lang="en">well</b> iyi (bir biçimde)</p><p><b lang="en">bird</b> kuş</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: öğrenci okusun, can ve can’t’ların altını çizsin. Üçüncü paragraftaki Can kişinin adıdır, büyük harfle başlar ve Türkçe okunur. “He can’t drive a piano” küçük bir şakadır.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: `<div style="font-size:.88em">${withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Murat can carry the piano.', ok: false, fix: 'Murat can’t carry the piano.' }, { s: 'Kerem can drive a bus.', ok: true },
      { s: 'Ali can fix the door.', ok: false, fix: 'Ali can’t fix the door.' }, { s: 'The piano is in the garden.', ok: true },
    ].map(trueFalse).join('')}</div>`)}</div>`,
    note: 'Metin ekranda kalır: amaç metinde bulmak. Yanlış cümlelerde nedeni de sor: “Why? Because the piano is heavy. Because he is a chef.” Neden sorusu Ders 12 tekrarıdır.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Kendini anlat: Neler yapabilirsin?', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines">${[
        [['s', 'I'], ['v', 'can'], ['c', '<span class="blank"></span> very well']], [['s', 'I'], ['v', 'can'], ['c', '<span class="blank"></span> a little']], [['s', 'I'], ['n', 'can’t'], ['c', '<span class="blank"></span>']],
        [['s', 'My friend'], ['v', 'can'], ['c', '<span class="blank"></span>, but'], ['s', 'I'], ['n', 'can’t']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['swim', 'drive', 'cook', 'dance', 'sing', 'draw', 'run fast', 'climb', 'speak English', 'play chess', 'play the piano', 'fix a computer'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendinle örnek ver: “I can cook very well. I can swim a little. I can’t sing. My friend can fly, but I can’t!” Konuşurken kesme; “can swims” ve “can to swim” hatalarını turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Sor ve cevapla', lead: `Resme göre soruyu sen sor: ${en('<b>Can you …?</b>')} Sonra dokun.`,
    body: `<div class="pics">${[
      [A.ride('can', 'Bisiklete binen bir adam'), 'Can you ride a bike?'], [A.playGuitar('murat', 'Gitar çalan bir adam'), 'Can you play the guitar?'],
      [A.swim('plain', 'Yüzen bir adam'), 'Can you swim?'], [A.cook('ali', 'Yemek pişiren bir aşçı'), 'Can you cook?'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div><p>${en('<b>Yes, I can. I can … very well.</b>')} &nbsp; ${en('<b>No, I can’t. But I can …</b>')}</p>`,
    note: 'Soruyu öğrenci sorar, sen cevap ver; ikinci turda yer değiştirin. Kısa cevapla yetinme, alttaki ikinci cümleyi de iste. Sonunda öğrenci seni anlatsın: “My teacher can swim and cook, but … can’t sing.” (he ya da she)',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Ben çok hızlı koşabilirim.', words: [['c', 'fast'], ['v', 'run'], ['s', 'I'], ['c', 'very'], ['v', 'can']], accept: 'I can run very fast' },
      { tr: 'O (Zeynep) otobüs kullanamaz.', words: [['c', 'bus'], ['n', 'can’t'], ['c', 'a'], ['s', 'She'], ['v', 'drive']], accept: 'She can’t drive a bus' },
      { tr: 'Sen İngilizce konuşabilir misin?', words: [['v', 'speak'], ['s', 'you'], ['c', 'English'], ['v', 'Can']], accept: 'Can you speak English' },
      { tr: 'O (Elif) çok iyi piyano çalabilir.', words: [['c', 'piano'], ['c', 'very'], ['v', 'can'], ['c', 'the'], ['s', 'She'], ['c', 'well'], ['v', 'play']], accept: 'She can play the piano very well' },
    ].map(order).join('')}</div>`,
    note: 'Her cümle bitince öğrenci sesli okusun. Very well ve very fast cümlenin sonundadır; Türkçedeki gibi fiilden önce gelmez.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['He can swims.', 'He can <u>swim</u>.'], ['I can to swim.', 'I can <u>swim</u>.'], ['Do you can drive?', '<u>Can you</u> drive?'], ['She can sing very good.', 'She can sing very <u>well</u>.'], ['The cat is in front the door.', 'The cat is in front <u>of</u> the door.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk üç hata bu dersin en sık hatalarıdır; ortak kural: can’dan sonra yalın fiil, can varken do yok. Son cümle Ders 15 tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Ben yüzebilirim.', 'I can swim.'], ['O (Can) araba kullanamaz.', 'He can’t drive.'], ['Bu kutuyu taşıyabilir misin?', 'Can you carry this box?'], ['Kuşlar uçabilir.', 'Birds can fly.'], ['Bahçede bir kedi var.', 'There is a cat in the garden.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Cannot da doğrudur. “He can’t drive a car” da olur. Kuşlar cümlesinde the gerekmez: bütün kuşlardan söz ediyoruz. Son cümle Ders 14 tekrarıdır.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
