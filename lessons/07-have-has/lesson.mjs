import { man } from '../../src/lib/art.mjs';
import { people, look, longHaired, swatch, owns, pair, pamuk, greyCat, catInBag } from '../../src/lib/art/insanlar.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';

export const words = {
  grammar: ['have', 'has', 'eyes', 'brothers', 'sisters', 'friends', 'phones', 'books'],
  vocabulary: ['hair', 'eye', 'nose', 'beard', 'moustache', 'glasses', 'long', 'black', 'brown', 'blonde', 'blue', 'green', 'curly'],
  support: ['grey', 'white'],
  names: ['Hasan', 'Halil', 'Kenji', 'Orhan', 'Emir'],
};
export const distractors = [];

const c = (who, mood, label) => man({ ...people[who], mood }, label);
const H = (s, v, o, opt) => sent([['s', s], ['v', v], ['c', o]], opt);

const text = [
  'Kerem is tall. He has short black hair and brown eyes. He is sad today. His cat, Pamuk, is not here.',
  'Here is a man. His name is Hasan. He has a black <mark>beard</mark> and a big bag.',
  '“Hello! Is this your cat?”',
  '“No. This cat has blue eyes. My cat is small and young. It has <mark>green eyes</mark>.”',
  '“And is this your cat? It is in my bag!”',
  '“Yes, this is Pamuk! Hello, Pamuk!” Kerem is happy.',
];

const machine = [
  ['I', 'have', 'brown eyes', 'Kahverengi gözlerim var.'], ['He', 'has', 'a beard', 'Onun (erkek) sakalı var.'], ['She', 'has', 'long hair', 'Onun (kadın) uzun saçı var.'],
  ['Pamuk', 'has', 'green eyes', 'Pamuk’un yeşil gözleri var.'], ['We', 'have', 'black hair', 'Siyah saçımız var.'], ['They', 'have', 'blue eyes', 'Onların mavi gözleri var.'],
  ['My grandfather', 'has', 'a moustache', 'Dedemin bıyığı var.'], ['My parents', 'have', 'grey hair', 'Annemle babamın saçı gri.'], ['You', 'have', 'curly hair', 'Kıvırcık saçın var.'],
  ['Murat', 'has', 'glasses', 'Murat’ın gözlüğü var.'], ['Our baby', 'has', 'a small nose', 'Bebeğimizin küçük bir burnu var.'], ['My friends', 'have', 'a big cat', 'Arkadaşlarımın büyük bir kedisi var.'],
];

export const meta = {
  title: 'Have and Has',
  goals: [`“Var” anlamını kurarım: ${en('I have, he has')}.`, `${en('Is')} ile ${en('has')} arasında doğru seçim yaparım.`, 'Birinin saçını, gözünü ve yüzünü 13 yeni kelimeyle tarif ederim.'],
  next: 'Geniş zaman: “Saat yedide kalkarım.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('He has short black hair'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${H('He', 'has', 'short black hair', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${c('keremHair', 'happy', 'Kısa siyah saçlı Kerem')}`,
    note: 'Selamlaş ve geçen dersten bir soru sor: “Is your mother a teacher? What is her name?” Kapaktaki kişi şoför Kerem’dir. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 1, title: 'Isınma: Soldaki kişinin nesi?', lead: 'Geçen dersten. Sağdaki kişiyi his ya da her ile söyle, sonra dokun.',
    body: `<div class="pics">${[
      [pair('can', 'ali', 'Can ve Ali'), 'Can → Ali', 'Ali is his brother.'], [pair('elif', 'murat', 'Elif ve Murat'), 'Elif → Murat', 'Murat is her husband.'], [pair('murat', 'emir', 'Murat ve Emir'), 'Murat → Emir', 'Emir is his son.'], [pair('zeynep', 'can', 'Zeynep ve Can'), 'Zeynep → Can', 'Can is her brother.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n.replace(' → ', ', ')}</b>`, a)).join('')}</div>`,
    note: 'Seçim soldaki kişiye, yani sahibe göre yapılır. Ardından yanlış bir soru sor: “Is Murat her brother?” Beklenen: “No, he isn’t. He is her husband.” Bir dakikayı geçme.',
  }),
  slide({
    sec: 0, min: 2, title: '“Var” sonda, have ortada', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">(Benim) bir kedim <u>var</u>.</span>${reveal('', H('I', 'have', 'a cat'), { cls: 'solo' })}<span class="hint">Cümle <b lang="en">I</b> ile başlar, <b lang="en">my</b> ile değil.</span>
      <span class="tr-s">(Bizim) iki çocuğumuz <u>var</u>.</span>${reveal('', H('We', 'have', 'two children'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Kerem’in bir kedisi <u>var</u>.</span>${reveal('', H('Kerem', 'has', 'a cat'), { cls: 'solo' })}<span class="hint"><b lang="en">He, she, it</b> ile <b lang="en">has</b> olur.</span>
      <span class="tr-s">Elif’in bir oğlu <u>var</u>.</span>${reveal('', H('Elif', 'has', 'a son'), { cls: 'solo' })}<span class="hint"></span>
    </div>`,
    note: 'Have “sahip olmak” demektir; “var” kelimesinin çevirisi gibi sona konmaz. Beklenen hatalar: “My cat have” ve “I am a cat”. Kalemle “kedim” içindeki “-m” ekinden I’ya ok çiz.',
  }),
  slide({
    sec: 0, min: 2, title: 'Have mi, has mı?', lead: 'Bir kelimeye dokun, cümleyi yüksek sesle oku.',
    body: `<div class="builder" data-w="builder">${H('I', 'have', 'a new phone')}
      <div class="groups" lang="en" style="grid-template-columns:1fr 1fr"><div class="g"><strong>have</strong><div>${['I', 'You', 'We', 'They', 'My parents'].map((x, i) => `<button type="button" data-v="have" aria-pressed="${!i}">${x}</button>`).join('')}</div></div>
      <div class="g"><strong>has</strong><div>${['He', 'She', 'It', 'My brother', 'Zeynep'].map((x) => `<button type="button" data-v="has" aria-pressed="false">${x}</button>`).join('')}</div></div></div></div>`,
    note: 'Önce sırayla, sonra karışık sor: sen kişiyi söyle, öğrenci tam cümleyi kursun. “My brother” = he, “my parents” = they. Beş denemede dört doğruysa ilerle.',
  }),
  slide({
    sec: 0, min: 2, title: 'Kimin nesi var?', lead: 'Resme bak ve doğru kelimeyi seç.',
    body: `<div class="qs" style="--n:4">${[
      ['ali', 'bag', 'Ali ve çantası', 'He', 'a bag.', 'has'], ['they', 'computer', 'İki adam ve bilgisayarları', 'They', 'a computer.', 'have'], ['elif', 'phone', 'Elif ve telefonu', 'She', 'a phone.', 'has'], ['pamuk', 'umbrella', 'Kedi Pamuk ve şemsiyesi', 'It', 'an umbrella.', 'has'],
    ].map(([w, t, l, before, after, ok]) => `<div class="pq">${owns(w, t, l)}${choice({ before, after, ok, opts: ['have', 'has'] })}</div>`).join('')}</div>`,
    note: 'Her cevaptan sonra cümleyi öğrencinin kendisi için söylet: “I have a phone.” Has yalnızca he, she, it içindir.',
  }),
  slide({
    sec: 0, min: 2, title: 'Is mi, has mı?', lead: 'Kişinin kendisi nasıl ya da kim: is. Kişinin bir şeyi var: has.',
    body: `<div class="qs" style="--n:3">${[
      ['Kerem', 'tall.', 'is', ['is', 'has'], 'Kerem uzun boylu.'], ['Kerem', 'a cat.', 'has', ['is', 'has'], 'Kerem’in bir kedisi var.'], ['Murat', 'two children.', 'has', ['is', 'has'], 'Murat’ın iki çocuğu var.'],
      ['Elif', 'a doctor.', 'is', ['is', 'has'], 'Elif bir doktor.'], ['We', 'a big family.', 'have', ['are', 'have'], 'Büyük bir ailemiz var.'], ['They', 'hungry.', 'are', ['are', 'have'], 'Onlar aç.'],
    ].map(([before, after, ok, opts, tr]) => choice({ before, after, ok, opts, tr })).join('')}</div>`,
    note: 'Türkçe cümlede “var” varsa have / has. Bu ayrım birazdan “He is black hair” hatasını önler. Altıda beş doğruysa kelime bölümüne geç; değilse 3. slayta dön.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Yüzümüzde ne var?', lead: 'Dinle, tekrar et, anlamını tahmin et. Resimde renkli olan parçaya bak.',
    body: `<div class="cards" style="--n:3">${[
      ['hair', 'hair', 'saç'], ['eye', 'eye', 'göz'], ['nose', 'nose', 'burun'], ['beard', 'beard', 'sakal'], ['moustache', 'mous<b>tache</b>', 'bıyık'], ['glasses', '<b>glas</b>ses', 'gözlük'],
    ].map(([k, word, tr]) => wordCard({ art: look(k), word, tr })).join('')}</div>`,
    note: 'Söyleyiş: hair “her”, beard “bird” değil “bi-ırd”, moustache “mıstaş”. Her kartta kısa cümle kur: “He has a beard.” Glasses hep çoğuldur: “These are my glasses.”',
  }),
  slide({
    sec: 1, min: 3, title: 'Nasıl saç, ne renk göz?', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:4">${[
      [look('long'), 'long', 'uzun'], [look('curly'), '<b>cur</b>ly', 'kıvırcık'], [look('blonde'), 'blonde', 'sarı (saç)'], [swatch('#17131f'), 'black', 'siyah'],
      [swatch('#7a4522'), 'brown', 'kahverengi'], [swatch('#2f6bff'), 'blue', 'mavi'], [swatch('#19a05a'), 'green', 'yeşil'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}
      <div class="tip"><p>${en('<b>grey</b>')} gri</p><p>${en('<b>white</b>')} beyaz</p><p>Kısa saç: ${en('<b>short</b> hair')}</p></div></div>`,
    note: 'Uzun saç long, uzun boylu insan tall. Short ikisinin de zıddıdır. Blonde yalnızca saç için kullanılır. Sınıftaki ya da masadaki nesnelerle renk sor: “Is your phone black?”',
  }),
  slide({
    sec: 1, min: 1, title: 'Sıra: Önce uzunluk, sonra renk', lead: 'Sıra Türkçedeki gibidir. İngilizcesini söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['uzun siyah saç', '<u>long black</u> hair'], ['kısa kahverengi saç', '<u>short brown</u> hair'], ['büyük mavi gözler', '<u>big blue</u> eyes'],
    ].map(([a, b]) => reveal(a, b)).join('')}</div>
    <div class="tip" style="justify-self:start"><p>${en('<b>Hair</b>')} tekildir ve ${en('a')} almaz: ${en('He has <b>black hair</b>.')} Öbürleri: ${en('<b>a</b> beard, <b>a</b> big nose, blue eye<b>s</b>')}</p></div>`,
    note: 'Beklenen hatalar: “hair black”, “a black hair”, “hairs”. “A black hair” tek bir saç teli demektir. Eyes iki göz olduğu için çoğuldur.',
  }),
  slide({
    sec: 1, min: 1, title: 'Hangisi hangisi?', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([
      { word: 'a beard', tr: 'sakal', art: look('beard') }, { word: 'green eyes', tr: 'yeşil göz', art: look('greenEye') }, { word: 'long hair', tr: 'uzun saç', art: longHaired('') },
      { word: 'a moustache', tr: 'bıyık', art: look('moustache') }, { word: 'curly hair', tr: 'kıvırcık saç', art: look('curly') }, { word: 'blue eyes', tr: 'mavi göz', art: look('blueEye') },
    ], [4, 0, 5, 2, 3, 1]),
    note: 'Eşleşince cümle kurdur: “He has a beard. I have green eyes.” Öğrenci kendi göz rengini de söylesin.',
  }),
  slide({
    sec: 1, min: 2, title: 'Have ya da has: cümle makinesi', lead: 'Fiili söyle ve cümlenin tamamını oku. Sonra cevabı gör.',
    body: `<div class="machine" data-w="machine"><span class="sent" lang="en" style="font-size:2.9em"><span class="t s m-s"></span> <span class="t v m-v"></span> <span class="t c m-c"></span></span><p class="m-tr" aria-live="polite"></p>
      <div class="row"><button type="button" class="act m-show">Cevabı göster</button><button type="button" class="act m-next">Yeni cümle</button></div><script type="application/json">${JSON.stringify(machine)}</script></div>`,
    note: 'Bütün cevaplar have ya da has’tır. “My grandfather” yerine önce zamiri söylet: he, öyleyse has. Yedi sekiz cümle yeter.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Resimlerde kim var?', lead: 'Bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [c('kerem', 'sad', 'Üzgün bir şoför'), 'Kerem', 'He is a driver.'], [c('hasan', 'neutral', 'Doktor Hasan'), 'Hasan', 'He is a doctor.'], [greyCat('Mavi gözlü gri bir kedi'), '', 'It is a grey cat.'], [pamuk('Yeşil gözlü küçük kedi Pamuk'), 'Pamuk', 'It is a small cat.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="${n ? 'en' : 'tr'}">${n || 'Bir kedi'}</b>`, a)).join('')}</div>`,
    note: 'Sonra sor: “İki kedinin farkı ne? Kerem neden üzgün olabilir?” Tahminleri dinle, cevabı söyleme.',
  }),
  slide({
    sec: 2, min: 5, title: en('Is this your cat?'), titleLang: 'en', lead: 'Önce dinle. Sonra birlikte oku: biri Hasan, biri Kerem.',
    body: `<div class="read" style="font-size:.93em">${passage(text)}
    <div class="gloss">${catInBag('Çantanın içindeki Pamuk')}<p><b lang="en">beard</b> sakal</p><p><b lang="en">green eyes</b> yeşil gözler</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: konuşma satırlarını paylaşın. Pamuk için it, its kullanılır. Bitince sor: Kerem kendi kedisini nereden tanıyor?',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2;font-size:.84em;gap:.5em .7em">${[
      { s: 'Kerem has long hair.', ok: false, fix: 'Kerem has short hair.' }, { s: 'Kerem has brown eyes.', ok: true }, { s: 'Hasan has a beard.', ok: true },
      { s: 'Hasan has a small bag.', ok: false, fix: 'Hasan has a big bag.' }, { s: 'Pamuk is old.', ok: false, fix: 'Pamuk is young.' }, { s: 'Pamuk is in a bag.', ok: true },
    ].map(trueFalse).join('')}</div>`),
    note: 'Metin ekranda kalır: amaç hatırlamak değil, metinde bulmak. Yanlış cümleyi tam cümleyle düzelttir. Olumsuz “doesn’t have” Ders 10’dadır, burada isteme.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Kendini ve birini tarif et', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.3em">${[
        [['s', 'I'], ['v', 'am'], ['c', '<span class="blank"></span>']], [['s', 'I'], ['v', 'have'], ['c', '<span class="blank"></span> hair']], [['s', 'I'], ['v', 'have'], ['c', '<span class="blank"></span> eyes']],
        [['s', 'My <span class="blank"></span>'], ['v', 'is'], ['c', '<span class="blank"></span>']], [['s', 'He / She'], ['v', 'has'], ['c', '<span class="blank"></span>']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['tall', 'short', 'young', 'old', 'long', 'curly', 'black', 'brown', 'blonde', 'grey', 'blue', 'green', 'a beard', 'a moustache', 'glasses'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendini tarif et. İkinci satırda iki sıfat iste: “short brown hair”. Son iki satırda aileden birini seçer: “My brother is tall. He has a beard.” İki have cümlesi bitince bir has cümlesi gelmesi bilerektir.',
  }),
  slide({
    sec: 3, min: 5, title: 'Birini seç ve tarif et', lead: 'Adını söyleme, üç cümleyle tarif et. Öğretmen kim olduğunu bulsun. Sonra örneğe dokun.',
    body: `<div class="pics">${[
      [c('halil', 'neutral', 'Gri sakallı, gözlüklü yaşlı bir adam'), 'Halil', 'He is old. He has a grey beard. He has glasses.'], [c('ali', 'neutral', 'Bıyıklı bir aşçı'), 'Ali', 'He is a chef. He is not old. He has a moustache.'], [c('kenji', 'happy', 'Siyah saçlı bir genç'), 'Kenji', 'He is young. He has black hair. He is from Japan.'], [c('can', 'happy', 'Kıvırcık kahverengi saçlı bir öğrenci'), 'Can', 'He is a student. He is not old. He has curly brown hair.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>`,
    note: 'Öğrenci bir kişi seçer, sen “Is he Ali?” diye sorarak bulursun. Sonra sen tarif et, o bulsun. Ardından odadan ya da aileden birini tarif etsin. Her tarifte en az bir “is” ve bir “has” iste; “He is a beard” derse Türkçedeki “var”ı sor.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Onun (Zeynep) uzun siyah saçı var.', words: [['c', 'black'], ['v', 'has'], ['c', 'hair'], ['s', 'She'], ['c', 'long']], accept: 'She has long black hair' },
      { tr: 'Annemle babamın kahverengi gözleri var.', words: [['v', 'have'], ['c', 'eyes'], ['s', 'parents'], ['c', 'brown'], ['s', 'My']], accept: 'My parents have brown eyes' },
      { tr: 'Onun (Can) dedesinin büyük bir burnu var.', words: [['c', 'nose'], ['c', 'big'], ['s', 'grandfather'], ['v', 'has'], ['c', 'a'], ['s', 'His']], accept: 'His grandfather has a big nose' },
      { tr: 'Bunlar senin gözlüklerin mi?', words: [['c', 'glasses?'], ['s', 'these'], ['c', 'your'], ['v', 'Are']], accept: 'Are these your glasses?' },
    ].map(order).join('')}</div>`,
    note: 'Saç cümlesinde a yok, burun cümlesinde a var; nedenini öğrenci söylesin. Son cümle these ile soru tekrarıdır; tek gözlük için de çoğul kullanılır.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['He have a beard.', 'He <u>has</u> a beard.'], ['He is black hair.', 'He <u>has</u> black hair.'], ['She has a black hair.', 'She has <u>black hair</u>.'], ['I have eyes blue.', 'I have <u>blue eyes</u>.'], ['Elif has glasses. His glasses are new.', 'Elif has glasses. <u>Her</u> glasses are new.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk üç hata Türkçe konuşanlarda çok sıktır; üçünü de kendi saçıyla doğru cümleye çevirsin. Son cümle geçen dersin his / her tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Yeşil gözlerim var.', 'I have green eyes.'], ['Babamın bıyığı var.', 'My father has a moustache.'], ['Onun (Can) kıvırcık saçı var.', 'He has curly hair.'], ['Onların üç çocuğu var.', 'They have three children.'], ['Kız kardeşim uzun boylu.', 'My sister is tall.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Son cümlede “var” yoktur, bu yüzden is kullanılır. “My father” = he, öyleyse has. Curly hair için a yazarsa kuralı sor.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün. Son görevde öğrenci bir kişiyi tarif eder.',
  }),
];
