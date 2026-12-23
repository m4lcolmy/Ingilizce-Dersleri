import { cat, nameTag } from '../../src/lib/art.mjs';
import * as A from '../../src/lib/art/etkinlikler.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';

export const words = {
  grammar: ['playing', 'eating', 'running', 'waiting', 'raining', 'wearing', 'making', 'dancing', 'riding', 'smiling', 'sitting', 'swimming', 'sleeping', 'cooking', 'reading', 'drinking', 'standing', 'looking', 'crying', 'laughing', 'holding', 'singing', 'drawing', 'listening', 'doing', 'taking', 'closing', 'driving', 'watching', 'writing', 'studying', 'talking', 'opens', 'asks', 'answers', 'tomatoes', 'boxes'],
  vocabulary: ['now', 'wear', 'wait', 'sit', 'stand', 'look', 'smile', 'cry', 'laugh', 'rain', 'hold', 'coat', 'hat'],
  support: ['outside', 'moment', 'cake', 'make'],
  names: ['Emir', 'Pamuk', 'Kenji', 'Halil', 'Marco'],
};

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = ['runing', 'makeing', 'siting', 'wanting', 'rideing', 'swiming', 'danceing', 'makking', 'drinks',
  'ing', 'danc', 'mak', 'rid', 'ru', 'nn', 'swi', 'mm', 'si', 'tt']; // son satır: altı çizili ek parçaları

const V = (s, v, o, opt) => sent([['s', s], ['v', v], ...(o ? [['c', o]] : [])], opt);

const text = [
  'It is Saturday afternoon. It is raining, and it is cold <mark>outside</mark>. Murat and his family are at home. Elif is playing the piano. Murat is making a <mark>cake</mark> in the kitchen.',
  'His son Emir is standing near the window. “Look! A man is waiting in front of the door. He is wearing a long coat and a black hat. He is holding a big box.”',
  'Murat opens the door. It is Kerem! He is smiling, but his box is crying.',
  '“Why is your box crying?” asks Emir. Kerem is laughing now. “It is Pamuk! It is crying because it is hungry.”',
  'At the <mark>moment</mark> Kerem is drinking tea, and Pamuk is eating fish. Emir is looking at the cake. He is hungry, too!',
];

const machine = [
  ['I', 'am drinking', 'tea', 'Ben çay içiyorum.'], ['She', 'is reading', 'a book', 'O (kadın) kitap okuyor.'], ['They', 'are waiting', 'for the bus', 'Onlar otobüs bekliyor.'],
  ['He', 'is wearing', 'a black hat', 'O (erkek) siyah bir şapka takıyor.'], ['We', 'are listening', 'to music', 'Biz müzik dinliyoruz.'], ['She', 'is riding', 'a bike', 'O (kadın) bisiklete biniyor.'],
  ['He', 'is making', 'a cake', 'O (erkek) kek yapıyor.'], ['I', 'am looking', 'at the picture', 'Ben resme bakıyorum.'], ['They', 'are playing', 'football', 'Onlar futbol oynuyor.'],
  ['He', 'is sitting', 'on a chair', 'O (erkek) sandalyede oturuyor.'], ['She', 'is watching', 'TV', 'O (kadın) televizyon izliyor.'], ['We', 'are eating', 'soup', 'Biz çorba içiyoruz.'],
];

export const meta = {
  title: 'What are you doing?',
  goals: [`Şu anda olanı anlatırım: ${en('I am eating, it is raining')}.`, `Olumsuz ve soru kurarım: ${en('He isn’t sleeping. Are you waiting?')}`, 'Bir sahneyi anlatmak için 13 yeni kelime öğrenirim.'],
  next: 'İki zaman yan yana: “Genellikle çay içerim ama bugün kahve içiyorum.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('What are you doing?'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${V('He', 'is making', 'a cake now', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${A.makingCake('murat', 'Kek yapan Murat')}`,
    note: 'Bir şey yaparak başla: kitabı aç, “I am reading.” Kalem al, “I am writing.” Öğrenci “-yor” anlamını kendisi bulsun. Cake = kek ve pasta. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Yapabilir mi, var mı?', lead: `İlk iki resimde ${en('<b>can, can’t</b>')}; son iki resimde ${en('<b>some, any</b>')} kullan.`,
    body: `<div class="pics">${[
      [A.playPiano('kenji', 'Piyano çalan Kenji'), 'He can play the piano.'], [cat('Bir kedi'), 'It can’t fly.'],
      [A.tomatoes('Üç domates'), 'There are some tomatoes.'], [A.emptyBottle('Boş bir şişe'), 'There isn’t any water.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'Ders 16 ve 17 tekrarıdır. Kedi için “It can’t drive” gibi her doğru cümleyi kabul et. Boş şişede any yerine some gelirse sor: cümle olumlu mu, olumsuz mu?',
  }),
  slide({
    sec: 0, min: 2, title: '“-yor” iki parçadır', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Ben yemek yi<span class="suf">yor</span>um.</span>${reveal('', V('I', 'am eating'), { cls: 'solo' })}<span class="hint">Birinci parça <b lang="en">am, is, are</b>. İkinci parça <b lang="en">-ing</b>.</span>
      <span class="tr-s">O (Can) uyu<span class="suf">yor</span>.</span>${reveal('', V('He', 'is sleeping'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Onlar müzik dinli<span class="suf">yor</span>.</span>${reveal('', V('They', 'are listening', 'to music'), { cls: 'solo' })}<span class="hint">İki parça da gerekir. Biri eksikse cümle bozulur.</span>
      <span class="tr-s">Yağmur yağı<span class="suf">yor</span>.</span>${reveal('', V('It', 'is raining'), { cls: 'solo' })}<span class="hint">Hava için özne yine <b lang="en">it</b>.</span>
    </div>`,
    note: 'En sık iki hata: “I eating” (am yok) ve “He is sleep” (ing yok). Kalemle iki parçayı ayrı ayrı daire içine al. Rain yeni kelimedir, Türkçesi yanında. Geniş zamanla karşılaştırmaya girme; o Ders 19’da.',
  }),
  slide({
    sec: 0, min: 2, title: 'Yazarken: -ing nasıl eklenir?', lead: `${en('<b>-ing</b>')} hâlini söyle ya da yaz, sonra dokun.`,
    body: `<div class="short">${[['play', 'playing'], ['wait', 'waiting'], ['dance', 'danc<u>ing</u>'], ['make', 'mak<u>ing</u>'], ['ride', 'rid<u>ing</u>'], ['run', 'ru<u>nn</u>ing'], ['swim', 'swi<u>mm</u>ing'], ['sit', 'si<u>tt</u>ing']].map(([a, b]) => reveal(en(a), b)).join('')}</div>
      <div class="qs" style="--n:2"><div class="tip"><p>Sondaki okunmayan ${en('<b>e</b>')} düşer: ${en('<b>make, making</b>')}.</p></div><div class="tip"><p>Kısa fiilde tek ünlü + tek ünsüz: son harf çiftlenir. ${en('<b>sit, sitting</b>')}.</p></div></div>`,
    note: 'Üç grup var: doğrudan ekle, e’yi at, son harfi çiftle. Wait çiftlenmez, çünkü iki ünlü vardır (ai). Öğrenci smile, take ve close için kuralı kendisi uygulasın.',
  }),
  slide({
    sec: 0, min: 2, title: 'Olumsuz ve soru', lead: `Tanıdık kural: ${en('<b>not</b>')} araya girer, soruda ${en('<b>am, is, are</b>')} başa geçer.`,
    body: `<div class="stack" style="font-size:1.05em">${[
      ['He is sleeping.', 'olumsuz', sent([['s', 'He'], ['v', 'is'], ['n', 'not'], ['v', 'sleeping']])], ['I am watching TV.', 'olumsuz', sent([['s', 'I'], ['v', 'am'], ['n', 'not'], ['v', 'watching'], ['c', 'TV']])],
      ['You are listening.', 'soru', sent([['v', 'Are'], ['s', 'you'], ['v', 'listening']], { end: '?' })], ['It is raining.', 'soru', sent([['v', 'Is'], ['s', 'it'], ['v', 'raining']], { end: '?' })],
    ].map(([a, k, b]) => reveal(`${en(a)} (${k})`, b)).join('')}</div>
      <div class="qs" style="--n:2;font-size:1.05em">${reveal(en('Is it raining?') + ' Evet', 'Yes, it is.')}${reveal(en('Are you listening?') + ' Hayır', 'No, I’m not.')}</div>`,
    note: 'Ders 2 ve 3’ün kuralı aynen geçerlidir, yeni bir şey yok. Kısa hâller (isn’t, I’m not) doğrudur. “Do you listening?” derse do’yu sil: bu cümlede am/is/are var. Sonra gerçek soru sor: “Is it raining now?”',
  }),
  slide({
    sec: 0, min: 1, title: 'Şu anda ne yapıyor?', lead: 'Resme bak ve doğru olanı seç.',
    body: `<div class="qs" style="--n:4">${[
      [A.read('plain', 'Kitap okuyan bir adam'), 'He', 'a book.', 'is reading', ['is read', 'is reading']], [A.run('can', 'Koşan bir adam'), 'He', '', 'is running', ['is running', 'running']],
      [A.sleep('kerem', 'Uyuyan bir adam'), 'He', 'TV.', 'isn’t watching', ['is watching', 'isn’t watching']], [A.drinking('murat', 'Çay içen bir adam'), 'He', 'tea.', 'is drinking', ['is drinking', 'drinking']],
    ].map(([art, a, b, ok, opts]) => `<div class="pq">${art}${choice({ before: a, after: b, ok, opts })}</div>`).join('')}</div>`,
    note: 'Drink = içmek, resimden ver. Üçüncü resimde ikinci cümleyi iste: “He is sleeping.” Dörtte üç doğruysa kelime bölümüne geç; değilse 3. slayta dön.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Altı hareket', lead: `Dinle, tekrar et, anlamını tahmin et. Sonra ${en('<b>He is …ing</b>')} ile söyle.`,
    body: `<div class="cards" style="--n:6">${[
      [A.sitting(), 'sit', 'oturmak'], [A.standing(), 'stand', 'ayakta durmak'], [A.waiting('kerem'), 'wait', 'beklemek'], [A.looking(), 'look', 'bakmak'], [A.holding(), 'hold', '(elinde) tutmak'], [A.wearing(), 'wear', 'giymek, takmak'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>
      <div class="tip"><p>${en('<b>wait for</b> the bus')} (otobüsü beklemek) &nbsp; ${en('<b>look at</b> the picture')} (resme bakmak)</p></div>`,
    note: 'Wear giysi, şapka ve gözlük için kullanılır: “I am wearing glasses.” Türkçede “giymek, takmak” ayrıdır, İngilizcede tek kelime. Üzerinde olanı anlatmak için de wear + -ing kullanılır.',
  }),
  slide({
    sec: 1, min: 3, title: 'Yüz, hava ve giysi', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:4">${[
      [A.smiling(), 'smile', 'gülümsemek'], [A.laughing('can'), 'laugh', '(sesli) gülmek'], [A.crying('marco'), 'cry', 'ağlamak'], [A.rain(), 'rain', 'yağmur (yağmak)'],
      [A.coat(), 'coat', 'palto, kaban'], [A.hat(), 'hat', 'şapka'], [A.nowClock(), 'now', 'şimdi, şu anda'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}<div class="tip"><p>${en('<b>Like, love, want</b>')} -ing almaz:<br>${en('<b>I want tea now.</b>')}</p></div></div>`,
    note: 'Laugh “laf” gibi okunur, gh = f. Cry ile y değişmez: crying. Türkçede “çay istiyorum” deriz ama want -ing almaz; öğrenci “I am wanting” derse ipucu kutusunu göster.',
  }),
  slide({
    sec: 1, min: 2, title: 'Ne yapıyor?', lead: 'Önce resme, sonra kelimeye dokun. Ardından cümlenin tamamını söyle.',
    body: match([[A.crying('plain'), 'crying', 'ağlayan adam'], [A.waiting('kenji'), 'waiting', 'durakta bekleyen adam'], [A.laughing('marco'), 'laughing', 'gülen adam'], [A.sitting('murat'), 'sitting', 'sandalyede oturan adam'], [A.holding(), 'holding', 'şemsiye tutan adam'], [A.looking('kenji'), 'looking', 'kuşa bakan adam']].map(([art, word, tr]) => ({ art, word, tr })), [3, 5, 1, 0, 4, 2]),
    note: 'Kelimeyi bulmak yetmez, cümleyi iste: “He is crying. He is waiting for the bus. He is holding an umbrella. He is looking at a bird.” “He crying” derse is parçasını sor.',
  }),
  slide({
    sec: 1, min: 2, title: 'Cümle makinesi', lead: 'Fiili iki parçasıyla tahmin et, cümlenin tamamını söyle. Sonra cevabı gör.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: 'Soru işaretinin yerine iki kelime gelir: am/is/are ve -ing. Anlamlı başka bir fiil söylerse (She is writing a book) kabul et. Altı cümle yeter.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Neler oluyor?', lead: 'Bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [A.rain('Yağmur yağıyor'), 'Hava', 'It is raining.'], [nameTag('Elif'), en('Elif: the piano'), 'She is playing the piano.'], [A.makingCake('murat', 'Kek yapan Murat'), en('Murat: a cake'), 'He is making a cake.'], [A.rainWait('kerem', 'Yağmurda paltolu, şapkalı ve elinde kutu olan bir adam'), en('a man: a coat'), 'He is wearing a coat.'],
    ].map(([art, n, a]) => reveal(`${art}<b>${n}</b>`, a)).join('')}</div>`,
    note: 'Son resim için ek cümle iste: “He is holding a box.” Sonra Türkçe sor: Bu adam kim, kutuda ne var? Tahminleri al, cevabı metinde arasınlar.',
  }),
  slide({
    sec: 2, min: 5, title: en('A man with a box'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read" style="font-size:.82em">${passage(text)}
    <div class="gloss">${A.cake('Kek')}<p><b lang="en">cake</b> kek, pasta</p><p><b lang="en">outside</b> dışarıda</p><p><b lang="en">at the moment</b> şu anda</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: öğrenci okusun ve am/is/are + -ing çiftlerini kalemle işaretlesin. “It is cold” ile “It is raining” farkını sor: birinde sıfat, öbüründe fiil var. Emir, Murat’ın sekiz yaşındaki oğludur.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: `<div style="font-size:.86em">${withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Elif is making a cake.', ok: false, fix: 'Murat is making a cake.' }, { s: 'Kerem is wearing a hat.', ok: true },
      { s: 'Kerem is crying.', ok: false, fix: 'Pamuk is crying.' }, { s: 'Pamuk is eating fish.', ok: true },
    ].map(trueFalse).join('')}</div>`)}</div>`,
    note: 'Metin ekranda kalır: amaç metinde bulmak. Yanlış cümleyi önce olumsuz söylet, sonra düzelttir: “Elif isn’t making a cake. She is playing the piano.”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Parkta kim ne yapıyor?', lead: 'Soruyu sesli sor, resme bakıp cevapla, sonra dokun.',
    body: `<div style="height:11.4em">${A.parkScene('Parkta beş kişi: Can bisiklete biniyor, Kerem bankta kitap okuyor, Murat gitar çalıyor, Kenji dans ediyor, Halil çay içiyor')}</div>
      <div class="qs" style="--n:2;font-size:.92em;gap:.4em .8em">${[
        ['What is Can doing?', 'He is riding a bike.'], ['What is Murat doing?', 'He is playing the guitar.'], ['What is Kerem doing?', 'He is reading a book.'], ['Is Halil eating?', 'No, he isn’t.'], ['Is Kenji sitting?', 'No, he isn’t.'], ['Is it raining?', 'No, it isn’t.'],
      ].map(([q, a]) => reveal(en(q), a)).join('')}</div>`,
    note: '“What is he doing?” kalıbını bir kez birlikte söyleyin. Önce sen sor, öğrenci cevaplasın; ikinci turda öğrenci sorsun. “No, he isn’t” cevabından sonra doğrusunu da iste: “He is drinking tea.” Ek sorular: “Who is sitting? Who is smiling? What is Kerem wearing?”',
  }),
  slide({
    sec: 3, min: 5, title: 'Şu anı anlat', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines">${[
        [['s', 'I'], ['v', 'am sitting'], ['c', 'in my <span class="blank"></span>']], [['s', 'I'], ['v', 'am wearing'], ['c', '<span class="blank"></span>']],
        [['s', 'I'], ['v', 'am'], ['n', 'not'], ['v', 'drinking'], ['c', '<span class="blank"></span>']], [['s', 'My teacher'], ['v', 'is'], ['c', '<span class="blank"></span> now']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['living room', 'bedroom', 'kitchen', 'glasses', 'a watch', 'a hat', 'a coat', 'coffee', 'water', 'smiling', 'talking'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Gerçek şeyler söylensin: nerede oturuyor, üzerinde ne var, ne yapmıyor? Giysi adı bilmiyorsa glasses, a watch, a hat, a coat yeter. Son satırda öğrenci seni anlatır; bir şey yaparak yardım et. Konuşurken kesme.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'O (Kerem) siyah bir şapka takıyor.', words: [['c', 'hat'], ['v', 'is'], ['c', 'black'], ['s', 'He'], ['c', 'a'], ['v', 'wearing']], accept: 'He is wearing a black hat' },
      { tr: 'Sen otobüs mü bekliyorsun?', words: [['c', 'the'], ['s', 'you'], ['v', 'waiting'], ['c', 'bus'], ['v', 'Are'], ['c', 'for']], accept: 'Are you waiting for the bus' },
      { tr: 'Ben şu anda çalışmıyorum. (ders)', words: [['v', 'studying'], ['n', 'not'], ['c', 'now'], ['s', 'I'], ['v', 'am']], accept: ['I am not studying now', 'now I am not studying'] },
      { tr: 'Çocuklar parkta futbol oynuyor.', words: [['v', 'are'], ['c', 'in'], ['s', 'children'], ['c', 'football'], ['c', 'park'], ['v', 'playing'], ['s', 'The'], ['c', 'the']], accept: ['The children are playing football in the park', 'in the park The children are playing football'] },
    ].map(order).join('')}</div>`,
    note: 'Her cümle bitince öğrenci sesli okusun. Wait for tek parça gibi çalışır. The children = they, bu yüzden are.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I drinking tea.', 'I <u>am</u> drinking tea.'], ['He is drink water.', 'He is <u>drinking</u> water.'], ['She is runing.', 'She is <u>running</u>.'], ['I am wanting coffee.', 'I <u>want</u> coffee.'], ['He can sings.', 'He can <u>sing</u>.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk ikisi aynı kuralın iki yarısıdır: am/is/are ve -ing birlikte gelir. Dördüncü Türkçedeki “istiyorum”dan gelir. Son cümle Ders 16 tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Yağmur yağıyor.', 'It is raining.'], ['Ben bir palto giyiyorum.', 'I am wearing a coat.'], ['O (Elif) ağlamıyor.', 'She is not crying.'], ['Sen ne yapıyorsun?', 'What are you doing?'], ['Biraz süte ihtiyacım var.', 'I need some milk.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Kısa hâller doğrudur: “It’s raining”, “She isn’t crying”. Son cümle Ders 17 tekrarıdır; need de want gibi -ing almaz.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
