import { nameTag, pawns, boxPawn } from '../../src/lib/art.mjs';
import { toon, toons, robot, newRobot, amazingRobot, kindBoy, train, toys } from '../../src/lib/art/cizgifilm.mjs';
import { familyPicture } from '../../src/lib/art/insanlar.mjs';
import { en, sent, sayBtn, wordCard, choice, trueFalse, order, match, reveal, passage, withText, watch, slide } from '../../src/lib/html.mjs';

/* Kaynak: KidsFreeQuranEducation, "Assalamualaikum Iman" 6. bölüm. Derse yalnızca bağlantı ve tek kısa cümle girer; okuma metni bize aittir. */
export const EP = 'PcmQkTKVRXE';

/* Bu derste tanıtılan her şey. Kelime kontrolü bu listeyi sonraki derslerde de "bilinen" sayar. */
export const words = {
  grammar: ['I', 'you', 'we', 'he', 'she', 'it', 'they', 'am', 'is', 'are', "I'm", "you're", "he's", "she's", "it's", "we're", "they're", 'a', 'friends'],
  vocabulary: ['boy', 'friend', 'family', 'toy', 'robot', 'train', 'new', 'kind', 'happy', 'sad', 'excited', 'amazing'],
  support: ['hello', 'today', 'and', 'too', 'very', 'the', 'true', 'false'],
  names: ['Iman', "Iman's", 'Popon', 'Bucing', 'Wudu', 'Elif', 'Zeynep'],
};
/* Yenilenmemiş dersler 1. dersin eski kelimelerine dayanır (bkz. scripts/test.mjs). */
export const legacy = ['man', 'woman', 'teacher', 'student', 'doctor', 'driver', 'chef', 'tired', 'hungry', 'angry', 'yes', 'no', 'Murat', 'Can', 'Ali', 'Kerem', 'Ayşe', 'İstanbul'];

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = ['your', "youre'", 'youre', 're']; // re: “You + ’re” iki ayrı parçada gösterilir

/* Eski dersler kişileri buradan alır; bu derste kullanılmaz. */
export { cast } from '../../src/lib/art/kisiler.mjs';

const pr = [
  ['I', 'ben', pawns([{ x: 124, on: 1, speak: 1 }])],
  ['you', 'sen / siz', pawns([{ x: 60, speak: 1 }, { x: 190, on: 1 }])],
  ['he', 'o (erkek)', pawns([{ x: 60, speak: 1 }, { x: 190, on: 1, tag: 'Iman' }])],
  ['she', 'o (kadın)', pawns([{ x: 60, speak: 1 }, { x: 190, on: 1, tag: 'Elif' }])],
  ['it', 'o (eşya, hayvan)', boxPawn()],
  ['we', 'biz', pawns([{ x: 60, on: 1, speak: 1 }, { x: 146, on: 1 }, { x: 204, on: 1 }])],
  ['they', 'onlar', pawns([{ x: 40, speak: 1 }, { x: 160, on: 1 }, { x: 218, on: 1 }])],
];

const machine = [
  ['I', 'am', 'happy', 'Ben mutluyum.'], ['You', 'are', 'kind', 'Sen iyi kalplisin.'], ['He', 'is', 'a boy', 'O (Iman) bir erkek çocuk.'],
  ['She', 'is', 'sad', 'O (Elif) üzgün.'], ['It', 'is', 'a toy', 'O bir oyuncak.'], ['We', 'are', 'friends', 'Biz arkadaşız.'],
  ['They', 'are', 'excited', 'Onlar heyecanlı.'], ['The train', 'is', 'amazing', 'Tren harika.'], ['I', 'am', 'excited', 'Ben heyecanlıyım.'],
  ['We', 'are', 'a family', 'Biz bir aileyiz.'], ['The robot', 'is', 'new', 'Robot yeni.'], ['You', 'are', 'a friend', 'Sen bir arkadaşsın.'],
];

export const text = [
  'Hello! He is Iman. He is a boy. Popon, Bucing <mark>and</mark> Wudu are friends.',
  '<mark>The</mark> toy is new. It is a robot! The robot is amazing.',
  'Iman is happy <mark>today</mark>. The friends are <mark>very</mark> excited.',
  'Popon is sad. Iman is kind. “We are friends, Popon!”',
  'Popon is happy, <mark>too</mark>. They are a family.',
];

const S = (s, v, o, opt) => sent([['s', s], ['v', v], ['c', o]], opt);

export const meta = {
  title: 'Am, Is, Are',
  goals: ['Kendimi ve duygumu söylerim.', `${en('He, she, it, they')} ile kişileri ve oyuncakları anlatırım.`, 'Çizgi filmden bir dakikalık sahneyi izler, ne olduğunu İngilizce söylerim.'],
  next: 'Am/Is/Are ile olumsuz cümle: “Ben üzgün değilim.”',
};

/* 6. bölümün iki sahnesi; kelime tekrarı dersi (03b) de bunları kullanır. */
export const sceneToy = slide({
    sec: 2, min: 4, title: 'İzle: yeni oyuncak', lead: 'Önce soruları oku. İzledikten sonra cevabı İngilizce söyle ve dokun.',
    body: `<div class="scene">${watch({ id: EP, from: 15, to: 60, steps: ['Altyazısız izle ve cevapları bul.', 'Altyazıyı aç (C tuşu) ve yeniden izle.', 'Hangi kelimeleri duydun? Önce söyle, sonra dokun.'] })}
      <div><div class="pics">${[[robot(), 'Yeni oyuncak ne?', 'It is a robot.'], [toon('iman'), 'Iman nasıl?', 'He is happy.'], [toons([['tablet'], ['bird']]), 'Arkadaşlar nasıl?', 'They are excited.']]
        .map(([art, q, a]) => reveal(`${art}<b>${q}</b>`, a)).join('')}</div>
      <div class="short">${[['new', 1], ['sad', 0], ['family', 1], ['kind', 0], ['robot', 1], ['amazing', 1]].map(([w, y]) => reveal(en(w), y ? 'Duyulur' : 'Duyulmaz', { lang: 'tr' })).join('')}</div></div></div>`,
    note: 'Dersten önce videoyu bir kez aç: başta reklam çıkabilir. 1.00’de durdur. İkinci izleyişte new ve toy 0.23, family 0.28, robot 0.32, amazing 0.46 civarında duyulur. Sahnede bilinmeyen kelime çoktur; hedef hepsini değil, bu altı kelimeyi ve olayı yakalamaktır. İnternet yoksa resimlerle tahmin ettirip okumaya geç.',
  });
export const sceneReturn = slide({
    sec: 3, min: 4, title: 'İzle ve anlat: Popon ve Iman', lead: 'Popon robotu geri veriyor. Her resim için bir cümle söyle, sonra dokun.',
    body: `<div class="scene">${watch({ id: EP, from: 151, to: 213, steps: ['Altyazısız izle: Popon nasıl?', 'Altyazıyla yeniden izle.', 'Videoyu kapat ve dört resmi anlat.'] })}
      <div class="pics" style="--n:2">${[[toon('tablet', 'sad'), 'Önce', 'Popon is sad.'], [toon('tablet', 'happy'), 'Sonra', 'Popon is happy.'], [kindBoy(), 'Iman nasıl?', 'He is kind.'], [train(), 'Bucing’e verilen oyuncak', 'It is a train.']]
        .map(([art, q, a]) => reveal(`${art}<b>${q}</b>`, a)).join('')}</div></div>`,
    note: '3.33’te durdur. Türkçe özet: Popon izinsiz aldığı robotu geri verir; Iman ona da Bucing’e de oyuncak ödünç verir. 3.28 civarında anlatıcı Iman’a çok iyi kalpli olduğunu söyler: kind kelimesini yakalat. İzin isteme kalıpları ileriki derslerde gelecek.',
  });

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Am, is, are'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${S('The robot', 'is', 'amazing', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${robot('Oyuncak robot')}`,
    note: 'Selamlaş: “Hello! I am … .” Öğrenciden aynı kalıpla adını söylemesini iste. Dersin hedefi 6. bölümden iki kısa sahneyi anlamak; bunu Türkçe söyle. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Kim? Mavi taşa bak.', lead: 'Zamiri söyle, sonra karta dokun. Konuşan kişinin üstünde sarı balon var.',
    body: `<div class="cards pawns" style="--n:4">${pr.map(([w, tr, art]) => wordCard({ art, word: w, tr, cls: w === 'they' ? 'new' : '' })).join('')}
      <div class="tip"><p><strong>${en('They')}</strong> bugünün yeni zamiri: birden fazla kişi ya da şey.</p></div></div>`,
    note: 'Öğrenci I, you, we, he, she, it zamirlerini biliyor: hızlıca söylet. “They” yenidir; Iman + Elif = they diyerek ver. “You” hem sen hem siz demektir.',
  }),
  slide({
    sec: 0, min: 2, title: 'Türkçede ek, İngilizcede ayrı kelime', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Ben mutlu<span class="suf">yum</span>.</span>${reveal('', S('I', 'am', 'happy'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Biz arkadaş<span class="suf">ız</span>.</span>${reveal('', S('We', 'are', 'friends'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">O (robot) yeni.</span>${reveal('', S('It', 'is', 'new'), { cls: 'solo' })}<span class="hint">Türkçede ek yok. İngilizcede <b lang="en">is</b> yine de gerekli.</span>
      <span class="tr-s">Onlar üzgün.</span>${reveal('', S('They', 'are', 'sad'), { cls: 'solo' })}<span class="hint">Burada da ek yok, ama <b lang="en">are</b> gerekli.</span>
    </div>`,
    note: 'Dersin ana fikri. Türk öğrencilerin en sık hatası “It new” demektir; çünkü Türkçede “O yeni” cümlesinde ek görünmez. Pembe parçayı çıkarınca cümlenin bozulduğunu kalemle göster. Kelimeler yeni: happy mutlu, friends arkadaşlar, new yeni, sad üzgün. “Friends” sonundaki -s çoğuldur, kuralı sonra gelecek.',
  }),
  slide({
    sec: 0, min: 2, title: 'Hangi zamir, hangi fiil?', lead: 'Bir zamire dokun, cümleyi yüksek sesle oku.',
    body: `<div class="builder" data-w="builder">${sent([['s', 'I'], ['v', 'am'], ['c', 'happy']])}
      <div class="groups" lang="en"><div class="g"><strong>am</strong><div><button type="button" data-v="am" aria-pressed="true">I</button></div></div>
      <div class="g"><strong>is</strong><div>${['He', 'She', 'It'].map((x) => `<button type="button" data-v="is" aria-pressed="false">${x}</button>`).join('')}</div></div>
      <div class="g"><strong>are</strong><div>${['You', 'We', 'They'].map((x) => `<button type="button" data-v="are" aria-pressed="false">${x}</button>`).join('')}</div></div></div></div>`,
    note: 'Önce sırayla, sonra karışık sor. Sen zamiri söyle, öğrenci fiili söylesin. Sonra tam cümle.',
  }),
  slide({
    sec: 0, min: 1, title: 'Türkçede tek “o”, İngilizcede üç kelime',
    body: `<div class="trio" lang="en">
        <div><span class="t s">he</span><p>Iman, a boy</p></div><div><span class="t s">she</span><p>Elif, Zeynep</p></div><div><span class="t s">it</span><p>a robot, a toy, a train</p></div></div>
      <div class="qs" style="--n:3">${[['Iman', 'He'], ['Elif', 'She'], ['a robot', 'It'], ['a boy', 'He'], ['a train', 'It'], ['Zeynep', 'She']]
        .map(([a, ok]) => choice({ before: a, ok, opts: ['He', 'She', 'It'] })).join('')}</div>`,
    note: 'He/She ayrımı Türkçede yoktur, bu yüzden konuşurken sık karışır. Boy erkek çocuk, toy oyuncak, train tren demektir. İsim söyleyip hızlı cevap iste: Iman? He. Elif? She. Robot? It.',
  }),
  slide({
    sec: 0, min: 1, title: 'Konuşurken kısalt', lead: 'Kesme işareti (’) düşen harfin yerini tutar. Kısa hâlini söyle, sonra dokun.',
    body: `<div class="short">${[['I am', 'I’m'], ['You are', 'You’re'], ['We are', 'We’re'], ['He is', 'He’s'], ['She is', 'She’s'], ['They are', 'They’re'], ['It is', 'It’s']].map(([a, b]) => reveal(en(a), b)).join('')}</div>
      <div class="stack" style="gap:.4em"><p>Çizgi filmde bugün duyacağın cümle:</p><div class="row" style="gap:1em">${sent([['s', 'You'], ['v', '’re'], ['c', 'Iman’s new toy']], { size: 'big', say: false })}${sayBtn("You're Iman's new toy.")}</div>
      <p>${en('<b>Iman’s</b>')} “Iman’ın” demektir. Buradaki ${en('<b>’s</b>')}, ${en('<b>is</b>')} değildir.</p></div>`,
    note: 'Çizgi filmde hep kısa hâl duyulur, bu yüzden tanıması şart; kendisi uzun hâlini kullanabilir. Cümle: “Sen Iman’ın yeni oyuncağısın.” (6. bölüm, 0.23 civarı). İyelik ’s bugün yalnızca kalıptır.',
  }),
  slide({
    sec: 0, min: 1, title: 'Am mı, is mi, are mı?', lead: 'Doğru kelimeyi seç.',
    body: `<div class="qs" style="--n:3">${[
      ['I', 'happy.', 'am'], ['They', 'friends.', 'are'], ['Iman', 'a boy.', 'is'], ['We', 'sad.', 'are'], ['The toy', 'new.', 'is'], ['You', 'a friend.', 'are'],
    ].map(([a, b, ok]) => choice({ before: a, after: b, ok, opts: ['am', 'is', 'are'] })).join('')}</div>`,
    note: 'Iman = he, the toy = it; ikisinde de “is”. Altıda beş doğruysa kelime bölümüne geç; değilse 4. slayta dön.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 2, title: 'Kişiler ve oyuncaklar', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:3">${[
      [toon('iman'), 'boy', 'erkek çocuk'], [toons([['iman', 'happy'], ['bird', 'happy']]), 'friend', 'arkadaş'], [familyPicture(), '<b>fam</b>ily', 'aile'],
      [toys(), 'toy', 'oyuncak'], [robot(), '<b>ro</b>bot', 'robot'], [train(), 'train', 'tren'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>`,
    note: 'Her kelimeyi 2 kez söylet. “A” birlikte öğrenilsin: a boy, a toy, a robot. “Robot” Türkçeyle aynı yazılır ama ilk hecesi vurguludur ve “rou” gibi okunur.',
  }),
  slide({
    sec: 1, min: 3, title: 'Nasıl? Altı sıfat', lead: 'Dinle ve cümleyle söyle: <span lang="en"><b>He is happy. It is new.</b></span>',
    body: `<div class="cards" style="--n:3">${[
      [toon('iman', 'happy'), '<b>hap</b>py', 'mutlu'], [toon('iman', 'sad'), 'sad', 'üzgün'], [toon('iman', 'excited'), 'ex<b>ci</b>ted', 'heyecanlı'],
      [kindBoy(), 'kind', 'iyi kalpli, nazik'], [newRobot(), 'new', 'yeni'], [amazingRobot(), 'a<b>ma</b>zing', 'harika'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>`,
    note: 'Kişi için he, eşya için it kullandır: He is kind. It is amazing. Çizgi filmde “exciting” de geçer: excited heyecanlı (kişi), exciting heyecan verici (şey). Öğrenci sormazsa girme.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resme uygun kelimeyi bul', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([
      { word: 'excited', tr: 'heyecanlı bir tablet', art: toon('tablet', 'excited') }, { word: 'train', tr: 'oyuncak tren', art: train() }, { word: 'sad', tr: 'üzgün bir kuş', art: toon('bird', 'sad') },
      { word: 'new', tr: 'kutusundan yeni çıkan robot', art: newRobot() }, { word: 'kind', tr: 'robotunu arkadaşına veren çocuk', art: kindBoy() }, { word: 'boy', tr: 'erkek çocuk', art: toon('iman') },
    ], [4, 3, 0, 5, 2, 1]),
    note: 'Eşleştirdikten sonra her resim için tam cümle iste: It is a train. It is new. He is a boy. He is kind. Tablet Popon’dur: Popon is excited.',
  }),
  slide({
    sec: 1, min: 3, title: 'Cümle makinesi', lead: 'Eksik kelimeyi bul ve cümlenin tamamını söyle. Sonra cevabı gör.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: '12 cümle karışık gelir. İlk 4 cümlede süre ver, sonra hızlan. Son turda öğrenci Türkçesini de söylesin.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  sceneToy,
  slide({
    sec: 2, min: 3, title: en('A new robot'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read">${passage(text)}
    <div class="gloss">${toons([['iman', 'happy'], ['tablet', 'happy']], 'Iman ve Popon')}<p><b lang="en">and</b> ve</p><p><b lang="en">the</b> (bilinen şey)</p><p><b lang="en">today</b> bugün</p><p><b lang="en">very</b> çok</p><p><b lang="en">too</b> de / da</p></div></div>`,
    note: 'Metin iki sahnenin sade özetidir; ikinci yarısını birazdan izleyecek. Birinci okuma: sen oku, öğrenci takip etsin. İkinci: öğrenci okusun. “The toy” bildiğimiz oyuncak demektir; the ayrıntısına girme.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Iman is a boy.', ok: true }, { s: 'The toy is a train.', ok: false, fix: 'The toy is a robot.' }, { s: 'The friends are sad.', ok: false, fix: 'The friends are excited.' },
      { s: 'The robot is new.', ok: true }, { s: 'Wudu is a toy.', ok: false, fix: 'Wudu is a friend.' }, { s: 'Iman is kind.', ok: true },
    ].map(trueFalse).join('')}</div>`),
    note: 'Metin ekranda kalır: amaç hatırlamak değil, metinde bulmak. Öğrenci ilgili cümleyi göstersin, yanlış cümlenin doğrusunu tam cümleyle söylesin.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  sceneReturn,
  slide({
    sec: 3, min: 3, title: 'Resimdekini iki cümleyle anlat', lead: `Örnek: ${en('<b>He is a boy. He is happy.</b>')} Söyledikten sonra dokun.`,
    body: `<div class="pics">${[
      [newRobot('Kutusundan yeni çıkan robot'), '', 'It is a robot.<br>It is new.'], [toons([['iman', 'excited'], ['bird', 'excited']], 'Heyecanlı iki arkadaş'), '', 'They are friends.<br>They are excited.'],
      [toon('iman', 'sad', 'Üzgün bir çocuk'), '', 'He is a boy.<br>He is sad.'], [nameTag('Elif'), 'iyi kalpli, mutlu', 'She is kind.<br>She is happy.'],
    ].map(([art, q, a]) => reveal(`${art}${q ? `<b>${q}</b>` : ''}`, a)).join('')}</div>`,
    note: 'Elif için ipucu Türkçe verilmiştir; amaç she kullandırmak. Birden fazla öğrenci varsa her resmi başka biri anlatsın.',
  }),
  slide({
    sec: 3, min: 3, title: 'Kendini tanıt', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines">${sent([['x', 'Hello']], { end: '!' })}${[['I', 'am', 'adın', '.'], ['I', 'am', 'duygun', ' today.'], ['We', 'are', 'biz neyiz', '.']].map(([s, v, b, end]) => sent([['s', s], ['v', v], ['c', `<span class="blank"></span><span class="vh" lang="tr">${b}</span>`]], { end })).join('')}</div>
      <div class="bank" lang="en">${['happy', 'sad', 'excited', 'very happy', 'very excited', 'friends', 'a family'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendini tanıtarak örnek ver: “Hello! I am … . I am excited today. We are friends.” Konuşurken kesme; hataları not al, turun sonunda düzelt.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'O (robot) bir oyuncak.', words: [['c', 'toy'], ['v', 'is'], ['c', 'a'], ['s', 'It']], accept: 'It is a toy' },
      { tr: 'Biz bugün heyecanlıyız.', words: [['c', 'excited'], ['s', 'We'], ['c', 'today'], ['v', 'are']], accept: ['We are excited today', 'today We are excited'] },
      { tr: 'O (Iman) çok iyi kalpli.', words: [['v', 'is'], ['c', 'kind'], ['s', 'He'], ['c', 'very']], accept: 'He is very kind' },
      { tr: 'Popon ve Iman arkadaş.', words: [['v', 'are'], ['s', 'and'], ['c', 'friends'], ['s', 'Iman'], ['s', 'Popon']], accept: ['Popon and Iman are friends', 'Iman and Popon are friends'] },
    ].map(order).join('')}</div>`,
    note: 'Her cümle bitince öğrenci sesli okusun. “Today” cümlenin sonunda da başında da olabilir; ikisi de doğru sayılır.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['She kind.', 'She <u>is</u> kind.'], ['They is excited.', 'They <u>are</u> excited.'], ['I happy.', 'I <u>am</u> happy.'], ['Elif is sad. He is a friend.', 'Elif is sad. <u>She</u> is a friend.'], ['It is robot.', 'It is <u>a</u> robot.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Öğrenci hatanın nedenini Türkçe söyleyebilir. Son cümlede “a” eksik: tek bir eşya ya da kişi “a” ile söylenir. Kuralı sonra gelecek.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Ben heyecanlıyım.', 'I am excited.'], ['O (Iman) iyi kalpli.', 'He is kind.'], ['O (Elif) mutlu.', 'She is happy.'], ['Robot harika.', 'The robot is amazing.'], ['Biz bugün üzgünüz.', 'We are sad today.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: '“I’m excited” gibi kısa hâller de doğrudur. Büyük harf ve noktaya dikkat çek: I her zaman büyük yazılır.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika. Son görev için ilk sahneyi yeniden izle.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
