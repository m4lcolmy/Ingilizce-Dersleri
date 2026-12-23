import { man, nameTag, svg } from '../../src/lib/art.mjs';
import * as A from '../../src/lib/art/etkinlikler.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['bikes', 'plays', 'swims', 'runs', 'dances', 'sings', 'draws', 'listens', 'rides', 'loves', 'washes', 'watches', 'goes', 'studies', 'gets', 'comes', 'cooks', 'eats', 'reads', 'sleeps', 'has', 'brothers', 'Saturdays', 'Sundays', 'friends'],
  vocabulary: ['play', 'football', 'guitar', 'chess', 'swim', 'run', 'dance', 'sing', 'draw', 'listen', 'music', 'ride', 'bike'],
  support: ['on', 'Saturday', 'Sunday', 'love', 'park', 'with'],
  names: ['Pamuk', 'Halil', 'Kenji', 'Marco'],
};

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = ['studys', 'watchs', 'gos', 'playes', 'plaies', 'haves', 'dancees', 'es', 'ies', 'stud']; // son üçü: altı çizili ek parçaları

const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const V = (s, v, o, opt) => sent([['s', s], ['v', v], ['c', o]], opt);

const text = [
  'Can loves <mark>Sundays</mark>. He gets up at nine o’clock and has breakfast. He rides his bike to the <mark>park</mark> and plays football <mark>with</mark> his friends.',
  'His grandfather Halil goes to the park, too. He plays chess with Ali. Halil is very good, and Ali is angry!',
  'His sister Zeynep has a pencil and a notebook. She draws the big green park.',
  'Murat plays the guitar. Kerem and Pamuk listen to the music. Pamuk loves music, but Kerem is tired. He sleeps in the park!',
];

const machine = [
  ['He', 'plays', 'chess', 'O (erkek) satranç oynar.'], ['She', 'listens', 'to music', 'O (kadın) müzik dinler.'], ['They', 'ride', 'their bikes', 'Onlar bisikletlerine biner.'],
  ['I', 'play', 'the guitar', 'Ben gitar çalarım.'], ['He', 'goes', 'to bed at ten', 'O (erkek) saat onda yatar.'], ['She', 'watches', 'TV', 'O (kadın) televizyon izler.'],
  ['We', 'play', 'football', 'Biz futbol oynarız.'], ['He', 'gets up', 'at six', 'O (erkek) saat altıda kalkar.'], ['It', 'sleeps', 'in the box', 'O (kedi) kutuda uyur.'],
  ['She', 'studies', 'English', 'O (kadın) İngilizce çalışır.'], ['He', 'rides', 'his bike', 'O (erkek) bisikletine biner.'], ['They', 'listen', 'to music', 'Onlar müzik dinler.'],
];

export const meta = {
  title: 'He plays, she sings',
  goals: [`${en('He, she, it')} ile fiile <b>-s</b> eklerim.`, `Yazımı bilirim: ${en('watches, studies, has')}.`, 'Hobileri anlatan 13 yeni kelime öğrenirim.'],
  next: 'Geniş zamanda olumsuz: “Kahve sevmem, o et yemez.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('He plays, she sings'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${V('He', 'plays', 'the guitar', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${A.playGuitar('murat', 'Gitar çalan Murat')}`,
    note: 'Selamlaş ve geçen dersten iki cümle iste: “I get up at…”, “I go to bed at…”. Resimdeki Murat için cümleyi oku, sondaki s sesini belirgin söyle. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Nasıl biri, ne yaparsın?', lead: `İlk iki kişiyi ${en('<b>He has</b>')} ile anlat. Son iki resimde işi yapan sensin: ${en('<b>I</b>')} ile söyle.`,
    body: `<div class="pics">${[
      [c('murat', 'neutral', 'Kısa siyah saçlı, gözlüklü Murat'), 'He has short black hair.<br>He has glasses.'], [c('can', 'neutral', 'Kıvırcık kahverengi saçlı Can'), 'He has curly brown hair.'],
      [A.read('plain', 'Kitap okuyan bir adam'), 'I read in the evening.'], [A.sleep('plain', 'Yatakta uyuyan bir adam'), 'I go to bed at eleven o’clock.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'İlk ikisi Ders 7, son ikisi Ders 8 tekrarıdır. Has kelimesini aklında tut: bu derste “have, he ile has olur” kuralı bütün fiillere yayılacak. Saat farklı olabilir.',
  }),
  slide({
    sec: 0, min: 2, title: 'Türkçede “o” eksiz, İngilizcede ekli', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Ben satranç oynar<span class="suf">ım</span>.</span>${reveal('', V('I', 'play', 'chess'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">O (Can) satranç oynar.</span>${reveal('', V('He', 'play<u>s</u>', 'chess'), { cls: 'solo' })}<span class="hint">Türkçede “o” için ek yok. İngilizcede tam burada <b lang="en">-s</b> gelir.</span>
      <span class="tr-s">O (Zeynep) her gün şarkı söyler.</span>${reveal('', V('She', 'sing<u>s</u>', 'every day'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Onlar her gün şarkı söyler.</span>${reveal('', V('They', 'sing', 'every day'), { cls: 'solo' })}<span class="hint"><b lang="en">I, you, we, they</b>: fiil yalın kalır.</span>
    </div>`,
    note: 'Dersin ana fikri: Türkçede herkes ek alır, “o” almaz. İngilizcede tam tersi. Öğrencinin en sık unuttuğu ek budur; ders boyunca s sesini duymadığın her cümleyi bir kez tekrarlat.',
  }),
  slide({
    sec: 0, min: 2, title: 'Kişiyi değiştir', lead: 'Cümleyi oku, parantezdeki kişiyle yeniden söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I swim every day.', 'Can', ['He', 'swims', 'every day']], ['We play football.', 'Kenji', ['He', 'plays', 'football']], ['I sing in the evening.', 'Zeynep', ['She', 'sings', 'in the evening']],
      ['They sleep in the morning.', 'Pamuk', ['It', 'sleeps', 'in the morning']], ['He runs in the park.', 'Can and Ali', ['They', 'run', 'in the park']],
    ].map(([a, who, b]) => reveal(`${en(a)} (${en(who)})`, V(...b))).join('')}</div>`,
    note: 'Beklenen hata “He swim” ya da “She sing”. Son satır ters yöndedir: özne they olunca s düşer. Beş cümlenin dördü doğruysa yazım kuralına geç.',
  }),
  slide({
    sec: 0, min: 2, title: 'Yazarken: -s, -es, -ies', lead: `${en('He')} ile nasıl yazılır? Söyle ya da yaz, sonra dokun.`,
    body: `<div class="short" style="font-size:.95em">${[['I play', 'He plays'], ['I ride', 'He rides'], ['I watch', 'He watch<u>es</u>'], ['I wash', 'He wash<u>es</u>'], ['I go', 'He go<u>es</u>'], ['I study', 'He stud<u>ies</u>'], ['I have', 'He <u>has</u>']].map(([a, b]) => reveal(en(a), b)).join('')}
      <div class="tip" style="grid-column:span 2"><p><b>-ch, -sh, -o</b> sonunda <b>-es</b> gelir. Ünsüz + y (${en('<b>study</b>')}) <b>-ies</b> olur. Ünlü + y (${en('<b>play</b>')}) değişmez.</p></div></div>`,
    note: 'Watches ve washes bir hece uzar, “iz” diye okunur. Goes “gouz” gibi okunur. Play ile study’yi yan yana yaz: y’den önceki harfe baktır.',
  }),
  slide({
    sec: 0, min: 1, title: 'Hangisi doğru?', lead: 'Özneye bak ve fiili seç.',
    body: `<div class="qs" style="--n:4">${[
      [A.playChess('halil', 'Satranç oynayan yaşlı Halil'), 'Halil', 'chess.', 'plays', ['play', 'plays']], [svg('0 0 340 200', `<g>${A.playFootball('can').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><g transform="translate(340 0) scale(-1 1)">${A.run('kenji').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, 'Futbol oynayan Can ve Kenji'), 'Can and Kenji', 'football.', 'play', ['play', 'plays']],
      [A.ride('can', 'Bisiklete binen Can'), 'He', 'a bike.', 'rides', ['ride', 'rides']], [nameTag('Zeynep'), 'She', 'English.', 'studies', ['study', 'studies']],
    ].map(([art, a, b, ok, opts]) => `<div class="pq">${art}${choice({ before: a, after: b, ok, opts })}</div>`).join('')}</div>`,
    note: 'Can and Kenji = they, bu yüzden play. Dörtte üç doğruysa kelime bölümüne geç; değilse 3. slayta dön.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Oyun, müzik ve bisiklet', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:6">${[
      [A.playFootball('can'), 'play', 'oynamak, çalmak'], [A.football(), '<b>foot</b>ball', 'futbol'], [A.chessSet(), 'chess', 'satranç'], [A.guitar(), 'gui<b>tar</b>', 'gitar'], [A.music(), '<b>mu</b>sic', 'müzik'], [A.bike(), 'bike', 'bisiklet'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>
      <div class="tip"><p>Oyun ve spor: ${en('<b>play football, play chess</b>')}. Müzik aleti: ${en('<b>play the guitar</b>')}.</p></div>`,
    note: 'Play hem “oynamak” hem “çalmak” demektir. Müzik aletinden önce the gelir, spordan önce gelmez. Her karttan sonra he ile cümle iste: “He plays chess.”',
  }),
  slide({
    sec: 1, min: 3, title: 'Yedi hareket', lead: `Dinle, tekrar et, anlamını tahmin et. Sonra ${en('<b>He</b>')} ile söyle.`,
    body: `<div class="cards" style="--n:4">${[
      [A.swim(), 'swim', 'yüzmek'], [A.run(), 'run', 'koşmak'], [A.dance(), 'dance', 'dans etmek'], [A.sing(), 'sing', 'şarkı söylemek'],
      [A.draw(), 'draw', 'resim çizmek'], [A.ride('can'), 'ride', '(bisiklete) binmek'], [A.listen('can'), '<b>lis</b>ten', 'dinlemek'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}<div class="tip"><p>${en('<b>listen to</b> music')}<br>${en('<b>ride</b> a bike')}</p></div></div>`,
    note: 'Listen’daki t okunmaz. Türkçede “müzik dinlemek” der, araya bir şey koymayız; İngilizcede to gerekir. Kartlardan sonra he ile dolaş: swims, runs, dances…',
  }),
  slide({
    sec: 1, min: 2, title: 'Hangi fiil, hangi kelimeyle?', lead: 'Önce kutuya, sonra devamına dokun.',
    body: match([['ride', 'a bike'], ['listen', 'to music'], ['play the', 'guitar'], ['watch', 'TV'], ['read', 'a book'], ['cook', 'dinner']].map(([a, b]) => ({ word: b, art: `<span class="big-w" lang="en">${a}</span>` })), [3, 5, 0, 4, 1, 2]),
    note: 'Watch, read ve cook geçen dersten. Eşleşen her çiftle iki cümle iste: “I watch TV. She watches TV.”',
  }),
  slide({
    sec: 1, min: 2, title: 'Cümle makinesi', lead: 'Fiili tahmin et, cümlenin tamamını söyle. Sonra cevabı gör.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: 'Önce özneye baktır: s gelecek mi? Sonra fiili buldur. Anlamlı başka bir fiil söylerse (He goes to school) ve eki doğruysa kabul et. Altı cümle yeter.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kim ne yapar?', lead: 'Bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [A.ride('can', 'Bisiklete binen Can'), 'Can', 'He rides his bike.'], [A.playChess('halil', 'Satranç oynayan Halil'), 'Halil', 'He plays chess.'], [nameTag('Zeynep'), 'Zeynep: draw', 'She draws.'], [A.playGuitar('murat', 'Gitar çalan Murat'), 'Murat', 'He plays the guitar.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>`,
    note: 'Halil, Can’ın dedesidir. Zeynep’in fiili yazıyla verildi. Sonra Türkçe sor: Sence parkta kim uyur? Cevabı metinde arayacaklar.',
  }),
  slide({
    sec: 2, min: 5, title: en('Sunday in the park'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read" style="font-size:.93em">${passage(text)}
    <div class="gloss">${A.playFootball('can', 'Futbol oynayan Can')}<p><b lang="en">on Sundays</b> pazar günleri</p><p><b lang="en">park</b> park</p><p><b lang="en">with</b> ile, birlikte</p><p><b lang="en">love</b> çok sevmek</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: öğrenci okusun, her fiilin sonundaki s’yi kalemle işaretle. “Kerem and Pamuk listen” cümlesinde s neden yok, sor: they.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Can plays football.', ok: true }, { s: 'Halil plays the guitar.', ok: false, fix: 'Halil plays chess.' }, { s: 'Zeynep draws the park.', ok: true },
      { s: 'Ali is happy.', ok: false, fix: 'Ali is angry.' }, { s: 'Pamuk loves music.', ok: true }, { s: 'Murat sleeps.', ok: false, fix: 'Kerem sleeps.' },
    ].map(trueFalse).join('')}</div>`),
    note: 'Metin ekranda kalır: amaç metinde bulmak. Her cevapta ilgili cümleyi okut. Son soruda yanlış olan fiil değil, kişidir. Can’ın sabahını da okutup saati buldurabilirsin.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Bir arkadaşını anlat', lead: `İki kez söyle: önce bakarak, sonra fiiller gizliyken. Kadınsa ${en('<b>She</b>')} ile başla.`,
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines">${[
        [['s', 'My friend'], ['v', 'is'], ['c', 'a <span class="blank"></span>']], [['s', 'He'], ['v', 'has'], ['c', '<span class="blank"></span> hair']], [['s', 'He'], ['v', 'gets up'], ['c', 'at <span class="blank"></span>']],
        [['s', 'He'], ['v', 'plays'], ['c', '<span class="blank"></span> on Sundays']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['student', 'teacher', 'driver', 'long', 'short', 'black', 'brown', 'seven o’clock', 'football', 'chess', 'the guitar'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce sen örnek ver: “My friend is a doctor. She has long black hair. She gets up at six o’clock.” Dördüncü satırda plays yerine rides ya da swims de söylenebilir. Konuşurken kesme; s eksiklerini turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Cumartesi mi, pazar mı?', lead: `Kişiyi günüyle anlat, sonra dokun. Örnek: ${en('<b>He swims on Saturdays.</b>')}`,
    body: `<div class="pics">${[
      [A.playFootball('kenji', 'Futbol oynayan Kenji'), 'Kenji: Saturday', 'He plays football on Saturdays.'], [A.cook('ali', 'Yemek pişiren Ali'), 'Ali: Saturday', 'He cooks on Saturdays.'],
      [A.run('marco', 'Koşan Marco'), 'Marco: Sunday', 'He runs on Sundays.'], [A.listen('can', 'Müzik dinleyen Can'), 'Can: Sunday', 'He listens to music on Sundays.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: '“Pazar günleri” = on Sundays; her hafta olduğu için sonunda s var. Sonra sıra öğrencide: “I … on Saturdays.” Sen aynı cümleyi he ya da she ile tekrar et: “He plays chess on Saturdays.” Ardından sen bir cümle söyle, öğrenci seni anlatsın.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'O (Murat) gitar çalar.', words: [['c', 'the'], ['v', 'plays'], ['c', 'guitar'], ['s', 'He']], accept: 'He plays the guitar' },
      { tr: 'O (Zeynep) müzik dinler.', words: [['c', 'music'], ['s', 'She'], ['c', 'to'], ['v', 'listens']], accept: 'She listens to music' },
      { tr: 'Kız kardeşim her gün yüzer.', words: [['v', 'swims'], ['c', 'day'], ['s', 'sister'], ['c', 'every'], ['s', 'My']], accept: ['My sister swims every day', 'every day My sister swims'] },
      { tr: 'Can ve Ali pazar günleri satranç oynar.', words: [['c', 'on'], ['s', 'Ali'], ['v', 'play'], ['s', 'and'], ['c', 'Sundays'], ['s', 'Can'], ['c', 'chess']], accept: ['Can and Ali play chess on Sundays', 'Ali and Can play chess on Sundays', 'on Sundays Can and Ali play chess', 'on Sundays Ali and Can play chess'] },
    ].map(order).join('')}</div>`,
    note: 'Her cümle bitince öğrenci sesli okusun. Son cümlede s yok: Can and Ali = they. Zaman sözü genellikle sonda durur; başa gelmesi de doğrudur.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['He play football.', 'He <u>plays</u> football.'], ['She studys English.', 'She <u>studies</u> English.'], ['They plays chess.', 'They <u>play</u> chess.'], ['She listens music.', 'She listens <u>to</u> music.'], ['Ali have a moustache.', 'Ali <u>has</u> a moustache.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk hata en sık olandır. Üçüncüde öğrenci s’yi her yere koymuştur: çoğul özne s istemez. Sonuncu Ders 7 tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['O (Can) bisiklete biner.', 'He rides a bike.'], ['O (Zeynep) her gün şarkı söyler.', 'She sings every day.'], ['Babam televizyon izler.', 'My father watches TV.'], ['Biz pazar günleri futbol oynarız.', 'We play football on Sundays.'], ['Onun (Halil) sakalı var.', 'He has a beard.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: '“He rides his bike” da doğrudur. My father = he, bu yüzden watches. Dördüncü cümlede s gelmez. Gün adları büyük harfle başlar. Son cümle Ders 7 tekrarıdır.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
