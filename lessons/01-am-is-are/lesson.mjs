import { man, twoMen, nameTag, pawns, boxPawn } from '../../src/lib/art.mjs';
import { en, sent, sayBtn, wordCard, choice, trueFalse, order, match, reveal, slide } from '../../src/lib/html.mjs';

/* Bu derste tanıtılan her şey. Kelime kontrolü bu listeyi sonraki derslerde de "bilinen" sayar. */
export const words = {
  grammar: ['I', 'you', 'we', 'he', 'she', 'it', 'they', 'am', 'is', 'are', "I'm", "you're", "he's", "she's", "it's", "we're", "they're", 'a'],
  vocabulary: ['man', 'woman', 'friend', 'teacher', 'student', 'doctor', 'driver', 'chef', 'happy', 'sad', 'tired', 'hungry', 'angry'],
  support: ['hello', 'today', 'and', 'too', 'yes', 'no', 'true', 'false'],
  names: ['Murat', 'Can', 'Elif', 'Ali', 'Kerem', 'Zeynep', 'Ayşe', 'İstanbul'],
};

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = ['your', "youre'", 'youre'];

/* Dizi boyunca tekrar karşılaşılacak kişiler */
export const cast = {
  murat: { skin: 'a', hair: 'short', outfit: 'teacher', glasses: true, shirt: '#2f5bea' },
  can: { skin: 'b', hair: 'curly', outfit: 'student', shirt: '#0a7a50', hairColor: '#3a2417' },
  ali: { skin: 'a', hair: null, outfit: 'chef', moustache: true, hairColor: '#4a2d1c' },
  kerem: { skin: 'c', hair: 'buzz', outfit: 'driver', shirt: '#ffc527', beard: false, hairColor: '#17131f' },
  hasan: { skin: 'c', hair: 'buzz', outfit: 'doctor', beard: true, hairColor: '#17131f' },
  plain: { skin: 'a', hair: 'quiff', shirt: '#2f5bea', hairColor: '#5a3320' },
};
const c = (who, mood, label) => man({ ...cast[who], mood }, label);

const pr = [
  ['I', 'ben', pawns([{ x: 124, on: 1, speak: 1 }])],
  ['you', 'sen / siz', pawns([{ x: 60, speak: 1 }, { x: 190, on: 1 }])],
  ['he', 'o (erkek)', pawns([{ x: 60, speak: 1 }, { x: 190, on: 1, tag: 'Ali' }])],
  ['she', 'o (kadın)', pawns([{ x: 60, speak: 1 }, { x: 190, on: 1, tag: 'Elif' }])],
  ['it', 'o (eşya, hayvan)', boxPawn()],
  ['we', 'biz', pawns([{ x: 60, on: 1, speak: 1 }, { x: 146, on: 1 }, { x: 204, on: 1 }])],
  ['they', 'onlar', pawns([{ x: 40, speak: 1 }, { x: 160, on: 1 }, { x: 218, on: 1 }])],
];

const machine = [
  ['I', 'am', 'hungry', 'Ben açım.'], ['You', 'are', 'a student', 'Sen bir öğrencisin.'], ['He', 'is', 'a chef', 'O (erkek) bir aşçı.'],
  ['She', 'is', 'a doctor', 'O (kadın) bir doktor.'], ['We', 'are', 'tired', 'Biz yorgunuz.'], ['They', 'are', 'angry', 'Onlar kızgın.'],
  ['It', 'is', 'hungry', 'O (kedi) aç.'], ['I', 'am', 'a driver', 'Ben bir şoförüm.'], ['She', 'is', 'sad', 'O (kadın) üzgün.'],
  ['We', 'are', 'happy', 'Biz mutluyuz.'], ['He', 'is', 'angry', 'O (erkek) kızgın.'], ['You', 'are', 'tired', 'Sen yorgunsun.'],
];

const S = (s, v, o, opt) => sent([['s', s], ['v', v], ['c', o]], opt);

export const meta = {
  title: 'Am, Is, Are',
  goals: ['Kendimi tanıtırım: adım, mesleğim, duygum.', `${en('He, she, it, they')} ile başkasını anlatırım.`, '13 yeni kelimeyi cümle içinde kullanırım.'],
  next: 'Am/Is/Are ile olumsuz cümle: “Ben yorgun değilim.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Am, is, are'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${sent([['s', 'I'], ['v', 'am'], ['c', 'a teacher']], { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${c('murat', 'happy', 'Öğretmen Murat')}`,
    note: 'Selamlaş: “Hello! I am … .” Öğrenciden aynı kalıpla adını söylemesini iste. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Kim? Mavi taşa bak.', lead: 'Zamiri söyle, sonra karta dokun. Konuşan kişinin üstünde sarı balon var.',
    body: `<div class="cards pawns" style="--n:4">${pr.map(([w, tr, art]) => wordCard({ art, word: w, tr, cls: w === 'they' ? 'new' : '' })).join('')}
      <div class="tip"><p><strong>${en('They')}</strong> bugünün yeni zamiri: birden fazla kişi ya da şey.</p></div></div>`,
    note: 'Öğrenci I, you, we, he, she, it zamirlerini biliyor: hızlıca söylet. “They” yenidir; Ali + Elif = they diyerek ver. “You” hem sen hem siz demektir.',
  }),
  slide({
    sec: 0, min: 2, title: 'Türkçede ek, İngilizcede ayrı kelime', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Ben mutlu<span class="suf">yum</span>.</span>${reveal('', S('I', 'am', 'happy'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Biz yorgun<span class="suf">uz</span>.</span>${reveal('', S('We', 'are', 'tired'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">O (Hasan) bir doktor.</span>${reveal('', S('He', 'is', 'a doctor'), { cls: 'solo' })}<span class="hint">Türkçede ek yok. İngilizcede <b lang="en">is</b> yine de gerekli.</span>
      <span class="tr-s">Onlar aç.</span>${reveal('', S('They', 'are', 'hungry'), { cls: 'solo' })}<span class="hint">Burada da ek yok, ama <b lang="en">are</b> gerekli.</span>
    </div>`,
    note: 'Dersin ana fikri. Türk öğrencilerin en sık hatası “He doctor” demektir; çünkü Türkçede “O doktor” cümlesinde ek görünmez. Pembe parçayı çıkarınca cümlenin bozulduğunu kalemle göster.',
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
    sec: 0, min: 1, title: `Türkçede tek “o”, İngilizcede üç kelime`,
    body: `<div class="trio" lang="en">
        <div><span class="t s">he</span><p>Ali, Can, a man</p></div><div><span class="t s">she</span><p>Elif, Zeynep, a woman</p></div><div><span class="t s">it</span><p lang="tr">telefon, kedi, İstanbul</p></div></div>
      <div class="qs" style="--n:3">${[['Murat', 'He'], ['Elif', 'She'], ['İstanbul', 'It'], ['a chef, Ali', 'He'], ['a doctor, Zeynep', 'She'], ['kedi', 'It']]
        .map(([a, ok]) => choice({ before: a === 'kedi' ? '<span lang="tr">kedi</span>' : a, ok, opts: ['He', 'She', 'It'] })).join('')}</div>`,
    note: 'He/She ayrımı Türkçede yoktur, bu yüzden konuşurken sık karışır. İsim söyleyip hızlı cevap iste: Ali? He. Elif? She.',
  }),
  slide({
    sec: 0, min: 1, title: 'Konuşurken kısalt', lead: 'Kesme işareti (’) düşen harfin yerini tutar. Kısa hâlini söyle, sonra dokun.',
    body: `<div class="short">${[['I am', 'I’m'], ['You are', 'You’re'], ['We are', 'We’re'], ['He is', 'He’s'], ['She is', 'She’s'], ['They are', 'They’re'], ['It is', 'It’s']].map(([a, b]) => reveal(en(a), b)).join('')}</div>
      <div class="row" style="gap:1em">${sent([['s', 'I'], ['v', '’m'], ['c', 'hungry']], { size: 'big', say: false })}${sayBtn("I'm hungry.")}</div>`,
    note: 'Anlam aynıdır. Öğrenci uzun hâlini kullanırsa düzeltme; kısa hâlini tanıması yeterli.',
  }),
  slide({
    sec: 0, min: 1, title: 'Am mı, is mi, are mı?', lead: 'Doğru kelimeyi seç.',
    body: `<div class="qs" style="--n:3">${[
      ['I', 'hungry.', 'am'], ['They', 'happy.', 'are'], ['He', 'a teacher.', 'is'], ['We', 'tired.', 'are'], ['Elif', 'a doctor.', 'is'], ['You', 'a student.', 'are'],
    ].map(([a, b, ok]) => choice({ before: a, after: b, ok, opts: ['am', 'is', 'are'] })).join('')}</div>`,
    note: 'Elif = she, bu yüzden “is”. Altıda beş doğruysa kelime bölümüne geç; değilse 4. slayta dön.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'İnsanlar ve meslekler', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:4">${[
      [c('murat', 'neutral'), '<b>teach</b>er', 'öğretmen'], [c('can', 'neutral'), '<b>stu</b>dent', 'öğrenci'], [c('hasan', 'neutral'), '<b>doc</b>tor', 'doktor'], [c('kerem', 'neutral'), '<b>dri</b>ver', 'şoför'],
      [c('ali', 'neutral'), 'chef', 'aşçı'], [c('plain', 'neutral'), 'man', 'adam'], [nameTag('Elif'), '<b>wo</b>man', 'kadın'], [twoMen({ ...cast.plain, mood: 'happy' }, { ...cast.can, outfit: '', mood: 'happy' }), 'friend', 'arkadaş'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>`,
    note: 'Her kelimeyi 2 kez söylet. Meslekte “a” birlikte öğrenilsin: a teacher, a chef. Kuralı 4. derste gelecek. “Chef” sözcüğü “şef” gibi başlar.',
  }),
  slide({
    sec: 1, min: 2, title: 'Duygular', lead: 'Yüz ifadesini yap ve söyle: <span lang="en"><b>I am happy.</b></span>',
    body: `<div class="cards tall" style="--n:5">${[['happy', '<b>hap</b>py', 'mutlu'], ['sad', 'sad', 'üzgün'], ['tired', '<b>ti</b>red', 'yorgun'], ['hungry', '<b>hun</b>gry', 'aç'], ['angry', '<b>an</b>gry', 'kızgın']]
      .map(([m, word, tr]) => wordCard({ art: c('plain', m), word, tr })).join('')}</div>`,
    note: 'Hungry ve angry çok karışır: hungry “h” ile ve “ha” gibi, angry geniş “e/a” ile başlar. İkisini art arda söylet.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resme uygun kelimeyi bul', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([
      { word: 'hungry', tr: 'aç bir adam', art: c('plain', 'hungry') }, { word: 'driver', tr: 'direksiyon tutan şoför', art: c('kerem', 'neutral') }, { word: 'sad', tr: 'üzgün bir adam', art: c('plain', 'sad') },
      { word: 'chef', tr: 'aşçı', art: c('ali', 'neutral') }, { word: 'angry', tr: 'kızgın bir adam', art: c('plain', 'angry') }, { word: 'student', tr: 'öğrenci', art: c('can', 'neutral') },
    ], [4, 3, 0, 5, 2, 1]),
    note: 'Eşleştirdikten sonra her resim için tam cümle iste: He is hungry. He is a driver.',
  }),
  slide({
    sec: 1, min: 3, title: 'Cümle makinesi', lead: 'Eksik kelimeyi bul ve cümlenin tamamını söyle. Sonra cevabı gör.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: '12 cümle karışık gelir. İlk 4 cümlede süre ver, sonra hızlan. Son turda öğrenci Türkçesini de söylesin.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kim, ne iş yapıyor?', lead: 'Resimlere bak ve tahmin et. Sonra dokun.',
    body: `<div class="pics">${[[c('murat', 'happy'), 'Murat', 'a teacher'], [c('can', 'tired'), 'Can', 'a student'], [nameTag('Elif'), 'Elif', '?'], [c('ali', 'happy'), 'Ali', 'a chef']]
      .map(([art, n, j]) => reveal(`${art}<b lang="en">${n}</b>`, j === '?' ? '<span lang="tr">Metinde bul!</span>' : `${n} is ${j}.`)).join('')}</div>`,
    note: 'Tam cümle iste: “Murat is a teacher.” Elif’in mesleği resimden anlaşılmaz; okuma için merak bırak.',
  }),
  slide({
    sec: 2, min: 4, title: en('We are hungry!'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku. Son turda her cümlede özneyi ve fiili kalemle işaretle.',
    body: `<div class="read"><div class="text" lang="en">${[
      'Hello! I am Murat. I am a teacher. I am happy <mark>today</mark>.',
      'Can is a student. He is tired. Elif is a doctor. She is tired, <mark>too</mark>. They are hungry.',
      'Ali is a chef. He is happy <mark>and</mark> he is a friend.',
      '“Hello, Ali! We are hungry!”',
      '“Hello! You are hungry <mark>and</mark> I am a chef!”',
    ].map((p) => `<p>${p} ${sayBtn(p)}</p>`).join('')}</div>
    <div class="gloss">${c('ali', 'happy', 'Aşçı Ali')}<p><b lang="en">today</b> bugün</p><p><b lang="en">too</b> de / da</p><p><b lang="en">and</b> ve</p></div></div>`,
    note: 'Birinci okuma: sen oku, öğrenci takip etsin. İkinci: öğrenci okusun. Üçüncü: özneyi maviyle, am/is/are’ı kırmızıyla işaretlesin. Can isimdir, “can” fiiliyle karıştırma.',
  }),
  slide({
    sec: 2, min: 2, title: 'Doğru mu, yanlış mı?', lead: 'Cevabını metinden göster. Yanlış cümleyi düzelt.',
    body: `<div class="qs" style="--n:3">${[
      { s: 'Murat is a teacher.', ok: true }, { s: 'Can is a doctor.', ok: false, fix: 'Can is a student.' }, { s: 'Elif is tired.', ok: true },
      { s: 'Elif is a student.', ok: false, fix: 'Elif is a doctor.' }, { s: 'Ali is sad.', ok: false, fix: 'Ali is happy.' }, { s: 'Can and Elif are hungry.', ok: true },
    ].map(trueFalse).join('')}</div>`,
    note: 'Yalnızca “true/false” yetmez: öğrenci yanlış cümlenin doğrusunu tam cümleyle söylesin.',
  }),
  slide({
    sec: 2, min: 2, title: 'Metinden tabloyu doldur', lead: 'Hatırla ve söyle, sonra kutuya dokun. Ardından tabloya bakıp herkesi anlat.',
    body: `<table class="org"><thead><tr><th></th><th>Meslek</th><th>Bugün nasıl?</th></tr></thead><tbody>${[
      ['Murat', 'a teacher', 'happy, hungry'], ['Can', 'a student', 'tired, hungry'], ['Elif', 'a doctor', 'tired, hungry'], ['Ali', 'a chef', 'happy'],
    ].map(([n, j, f]) => `<tr><th lang="en" scope="row">${n}</th><td>${reveal('<span class="vh">Göster</span>', j)}</td><td>${reveal('<span class="vh">Göster</span>', f)}</td></tr>`).join('')}</tbody></table>`,
    note: 'Murat da aç: “We are hungry!” cümlesindeki we Murat, Can ve Elif’tir. Tablodan cümle kurdur: “Elif is a doctor. She is tired.”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 4, title: 'Kendini tanıt', lead: 'Üç kez söyle. Her turda ekranda daha az yardım kalır.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button><button type="button" data-l="3" aria-pressed="false">3. Ezberden</button></div>
      <div class="lines">${sent([['x', 'Hello']], { end: '!' })}${['adın', 'a + meslek', 'duygun'].map((b, i) => sent([['s', 'I'], ['v', 'am'], ['c', `<span class="blank"></span><span class="vh" lang="tr">${b}</span>`]], { end: i === 2 ? ' today.' : '.' })).join('')}</div>
      <div class="bank" lang="en">${['a teacher', 'a student', 'a doctor', 'a driver', 'a chef', 'happy', 'sad', 'tired', 'hungry', 'angry'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendini tanıtarak örnek ver. Öğrencinin mesleği listede yoksa kelimeyi sen söyle ve boşluğa yaz. Konuşurken kesme; hataları not al, turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 3, title: 'Resimdekini iki cümleyle anlat', lead: `Örnek: ${en('<b>He is a chef. He is angry.</b>')} Söyledikten sonra dokun.`,
    body: `<div class="pics">${[
      [c('kerem', 'tired', 'Yorgun bir şoför'), 'He is a driver.<br>He is tired.'], [c('hasan', 'happy', 'Mutlu bir doktor'), 'He is a doctor.<br>He is happy.'],
      [c('can', 'hungry', 'Aç bir öğrenci'), 'He is a student.<br>He is hungry.'], [twoMen({ ...cast.plain, mood: 'sad' }, { ...cast.can, outfit: '', mood: 'sad' }, 'İki üzgün adam'), 'They are sad.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'Son resimde iki kişi var: “They are …”. Hızlı bitirirse öğrenciden resimdeki kişinin yerine geçmesini iste: “I am a driver. I am tired.”',
  }),
  slide({
    sec: 3, min: 3, title: 'Sessiz sinema', lead: 'Biri bir kelimeyi gizlice seçip canlandırır. Diğeri tahmin eder. Sonra yer değiştirin.',
    body: `<div class="two"><div class="stack" style="justify-items:start;font-size:1.25em">${sent([['s', 'You'], ['v', 'are'], ['c', 'a driver']], { end: '!' })}${sent([['x', 'No']], { end: '!' })}${sent([['s', 'You'], ['v', 'are'], ['c', 'tired']], { end: '!' })}${sent([['x', 'Yes!']], { end: '' })}${sent([['s', 'I'], ['v', 'am'], ['c', 'tired']])}</div>
      <div class="bank" lang="en" style="font-size:1.2em">${['a teacher', 'a student', 'a doctor', 'a driver', 'a chef', 'happy', 'sad', 'tired', 'hungry', 'angry'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'İlk canlandırmayı sen yap. Tek kelimelik tahmini kabul etme; “You are …” ile tam cümle iste. En az üçer tur oynayın.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'O (Elif) bir doktor.', words: [['c', 'doctor'], ['v', 'is'], ['c', 'a'], ['s', 'She']], accept: 'She is a doctor' },
      { tr: 'Biz bugün yorgunuz.', words: [['c', 'tired'], ['s', 'We'], ['c', 'today'], ['v', 'are']], accept: ['We are tired today', 'today We are tired'] },
      { tr: 'O (Kerem) bugün kızgın.', words: [['v', 'is'], ['c', 'angry'], ['s', 'He'], ['c', 'today']], accept: ['He is angry today', 'today He is angry'] },
      { tr: 'Ali ve Can aç.', words: [['v', 'are'], ['s', 'and'], ['c', 'hungry'], ['s', 'Can'], ['s', 'Ali']], accept: ['Ali and Can are hungry', 'Can and Ali are hungry'] },
    ].map(order).join('')}</div>`,
    note: 'Her cümle bitince öğrenci sesli okusun. “Today” cümlenin sonunda da başında da olabilir; ikisi de doğru sayılır.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['She a teacher.', 'She <u>is</u> a teacher.'], ['They is happy.', 'They <u>are</u> happy.'], ['I hungry.', 'I <u>am</u> hungry.'], ['Elif is a doctor. He is tired.', 'Elif is a doctor. <u>She</u> is tired.'], ['I am teacher.', 'I am <u>a</u> teacher.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Öğrenci hatanın nedenini Türkçe söyleyebilir. Son cümlede “a” eksik: meslekler “a” ile söylenir. Ayrıntısı 4. derstedir.',
  }),
  slide({
    sec: 4, min: 3, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Ben yorgunum.', 'I am tired.'], ['O (Kerem) bir şoför.', 'He is a driver.'], ['O (Elif) üzgün.', 'She is sad.'], ['Biz bugün mutluyuz.', 'We are happy today.'], ['Onlar kızgın.', 'They are angry.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: '“I’m tired” gibi kısa hâller de doğrudur. Büyük harf ve noktaya dikkat çek: I her zaman büyük yazılır.',
  }),
  slide({
    sec: 4, min: 2, title: 'Bugün ne öğrendin?', lead: 'Yapabildiklerini işaretle. Her biri için bir örnek cümle söyle.',
    body: `<div class="two"><ul class="check">${['Adımı, mesleğimi ve duygumu söylerim.', `${en('Am, is, are')} arasında doğru seçim yaparım.`, `${en('He, she, it')} farkını bilirim.`, '13 yeni kelimeyi tanırım.']
      .map((g) => `<li><label><input type="checkbox"><span>${g}</span></label></li>`).join('')}</ul>
      <div class="stack" style="justify-items:start;gap:.8em"><p><b>Ödev:</b> 10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div></div>`,
    note: 'İşaretlenmeyen madde sonraki dersin ısınmasına girsin. Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
