import { man, twoMen, cat, adj, oldMan, nameTag } from '../../src/lib/art.mjs';
import { flag, national, country } from '../../src/lib/art/yerler.mjs';
import { en, sent, wordCard, choice as pick, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast as base } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['from'],
  vocabulary: ['Turkey', 'Turkish', 'Germany', 'German', 'Japan', 'Japanese', 'Spain', 'Spanish', 'Italy', 'Italian', 'England', 'country', 'name'],
  support: ['what', 'my', 'your', 'nice', 'to', 'meet'],
  names: ['Kenji', 'Marco', 'Anna'],
};

/* Boşluktan sonra yalnız noktalama varsa araya boşluk girmesin */
const choice = (o) => pick(o).replace(/<\/span> ([.?])(?=<)/, '</span>$1');

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = [];

export const cast = {
  ...base,
  kenji: { skin: 'a', hair: 'quiff', hairColor: '#17131f', shirt: '#d61f5c' },
  marco: { skin: 'a', hair: 'curly', hairColor: '#a8672c', shirt: '#0a7a50', outfit: 'chef' },
};
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const two = (mood, label) => twoMen({ ...cast.plain, mood }, { ...cast.can, outfit: '', mood }, label);
const Q = (v, s, o, opt = {}) => sent([['v', v], ['s', s], ['c', o]], { end: '?', ...opt });
const S = (s, v, o, opt) => sent([['s', s], ['v', v], ['c', o]], opt);
const blank = '<span class="blank"></span>';

const text = [
  'Kenji is a student. “Hello! I am Can and he is Ali. <mark>What is your name?</mark>”',
  '“<mark>My name is</mark> Kenji. <mark>Nice to meet you.</mark>”',
  '“Nice to meet you, too. Are you from Japan?”',
  '“Yes, I am. Are you from Spain?”',
  '“No, we aren’t! We are from Turkey.”',
  '“Is Ali a chef?”',
  '“Yes, he is. Are you hungry?”',
];

export const meta = {
  title: 'Am I? Is He? Are You?',
  goals: ['“Mi” sorusunu İngilizcede doğru sırayla sorarım.', `Kısa cevap veririm: ${en('Yes, I am. No, I’m not.')}`, 'Tanışırım, ülkemi ve milliyetimi söylerim.'],
  next: 'A/an ve çoğul isimler: “bir elma, iki kitap”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Are you from Turkey?'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${Q('Are', 'you', 'a student', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${c('kenji', 'happy', 'Yeni öğrenci Kenji')}`,
    note: 'Selamlaş: “Hello! I am happy today. It is cold.” Öğrenci de kendi duygusunu ve havayı söylesin. Kapaktaki kişi bugün tanışacağımız Kenji. Kuralı henüz anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Düzelt', lead: 'Cümle resme uymuyor. Önce olumsuzunu, sonra doğrusunu söyle ve dokun.',
    body: `<div class="pics">${[
      [oldMan('Yaşlı bir adam'), 'He is young.', 'He isn’t young.<br>He is old.'], [c('hasan', 'neutral', 'Bir doktor'), 'He is a driver.', 'He isn’t a driver.<br>He is a doctor.'],
      [adj('hot', 'Sıcak hava'), 'It is cold.', 'It isn’t cold.<br>It is hot.'], [two('angry', 'İki kızgın adam'), 'They are happy.', 'They aren’t happy.<br>They are angry.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Son iki dersin tekrarıdır: am/is/are, not ve zıt sıfatlar. Öğrenci “He no young” derse not’ın yerini sor. Dört cümle de akıcıysa iki dakikayı doldurmadan geç.',
  }),
  slide({
    sec: 0, min: 2, title: '“Mi” sonda, am/is/are başta', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Sen öğrenci <span class="suf">misin</span>?</span>${reveal('', Q('Are', 'you', 'a student'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">O (Ali) aç <span class="suf">mı</span>?</span>${reveal('', Q('Is', 'he', 'hungry'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Onlar yorgun <span class="suf">mu</span>?</span>${reveal('', Q('Are', 'they', 'tired'), { cls: 'solo' })}<span class="hint">“Mi” için yeni kelime yok. <b lang="en">Are</b> başa geçer, o kadar.</span>
      <span class="tr-s">Pamuk küçük <span class="suf">mü</span>?</span>${reveal('', Q('Is', 'Pamuk', 'small'), { cls: 'solo' })}<span class="hint">İsim de zamir gibi: önce <b lang="en">is</b>, sonra isim.</span>
    </div>`,
    note: 'Dersin ana fikri: pembe parça ile mavi parça yer değiştirir. Önce “You are a student.” yaz, sonra kalemle are’ı başa taşı. Beklenen hata sırayı değiştirmeden yalnızca sesi yükseltmektir: “You are student?”',
  }),
  slide({
    sec: 0, min: 2, title: 'Cümleyi soruya çevir', lead: 'Cümleyi oku, sorusunu söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['You are happy.', ['Are', 'you', 'happy']], ['She is a doctor.', ['Is', 'she', 'a doctor']], ['They are angry.', ['Are', 'they', 'angry']], ['It is cold today.', ['Is', 'it', 'cold today']], ['Kerem is tall.', ['Is', 'Kerem', 'tall']],
    ].map(([a, b]) => reveal(en(a), Q(...b))).join('')}</div>`,
    note: 'Yalnızca iki parça yer değiştirir, başka hiçbir şey eklenmez. Hızlı giderse öğrenci bildiği cümlelerle kendisi soru üretsin: “Am I tall?” “Are we hungry?”',
  }),
  slide({
    sec: 0, min: 2, title: 'Kısa cevap ver', lead: 'Soruya önce “evet”, sonra “hayır” diye cevap ver. Sonra dokun.',
    body: `<div class="stack" style="font-size:1.05em">${[
      ['Are you tired?', 'Yes, I am.', 'No, I’m not.'], ['Is he a chef?', 'Yes, he is.', 'No, he isn’t.'], ['Is she young?', 'Yes, she is.', 'No, she isn’t.'], ['Is it hot today?', 'Yes, it is.', 'No, it isn’t.'], ['Are they happy?', 'Yes, they are.', 'No, they aren’t.'],
    ].map(([a, y, n]) => reveal(en(a), `<span class="two" style="gap:.4em"><span>${y}</span><span>${n}</span></span>`)).join('')}</div>
      <div class="tip"><p>Olumlu kısa cevap kısaltılmaz: ${en('<b>Yes, I am.</b>')} doğru, ${en('<s>Yes, I’m.</s>')} yanlış. Olumsuzda kısaltılır: ${en('<b>No, I’m not.</b>')}</p></div>`,
    note: '“Are you …?” sorusuna “I” ile cevap verilir; öğrenci “Yes, you are” diyebilir. Uzun cevap isteme: “Yes, I am” yeter. Soruları öğrenciye gerçekten sor: “Are you tired?”',
  }),
  slide({
    sec: 0, min: 1, title: 'Resme bak ve cevapla', lead: 'Soruyu sesli oku, doğru kısa cevabı seç.',
    body: `<div class="qs" style="--n:4">${[
      [c('ali', 'happy', 'Mutlu bir aşçı'), 'Is he happy?', 'Yes, he is.', ['Yes, he’s.', 'Yes, he is.']], [two('sad', 'İki üzgün adam'), 'Are they angry?', 'No, they aren’t.', ['No, they aren’t.', 'No, he isn’t.']],
      [cat('Bir kedi'), 'Is it a cat?', 'Yes, it is.', ['Yes, he is.', 'Yes, it is.']], [c('kerem', 'neutral', 'Direksiyon tutan bir şoför'), 'Is he a teacher?', 'No, he isn’t.', ['No, he isn’t.', 'No, she isn’t.']],
    ].map(([art, a, ok, opts]) => `<div class="pq">${art}${choice({ before: `${a}<br>`, ok, opts })}</div>`).join('')}</div>`,
    note: 'Cevaptaki zamir sorudakiyle aynıdır. “Yes, he’s.” neden yanlış, öğrenci söylesin. Dörtte üç doğruysa kelime bölümüne geç; değilse 5. slayta dön.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Ülkeler', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:4">${[
      [flag('Turkey'), '<b>Tur</b>key', 'Türkiye'], [flag('Germany'), '<b>Ger</b>many', 'Almanya'], [flag('Japan'), 'Ja<b>pan</b>', 'Japonya'], [flag('Spain'), 'Spain', 'İspanya'],
      [flag('Italy'), '<b>It</b>aly', 'İtalya'], [flag('England'), '<b>Eng</b>land', 'İngiltere'], [country(), '<b>coun</b>try', 'ülke'], [nameTag('Can'), 'name', 'isim, ad'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>`,
    note: 'Turkey, Italy ve Germany başta vurgulanır. Spain’in başına “i” eklenmez: “İspeyn” değil. Her ülke için sor: “Is it a country?” “Yes, it is.”',
  }),
  slide({
    sec: 1, min: 3, title: 'Milliyetler', lead: `Kartı aç ve kişiyi anlat. Örnek: ${en('<b>He is Turkish.</b>')}`,
    body: `<div class="cards" style="--n:6">${[
      [national(cast.murat, 'Turkey'), '<b>Tur</b>kish', 'Türk'], [national('Anna', 'Germany'), '<b>Ger</b>man', 'Alman'], [national(cast.kenji, 'Japan'), 'Japa<b>nese</b>', 'Japon'],
      [national({ skin: 'b', hair: 'short', shirt: '#c78300', moustache: true }, 'Spain'), '<b>Spa</b>nish', 'İspanyol'], [national(cast.marco, 'Italy'), 'I<b>tal</b>ian', 'İtalyan'], [national({ skin: 'c', hair: 'curly', shirt: '#2f5bea' }, 'England'), '<b>Eng</b>lish', 'İngiliz'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>
      <div class="row" style="gap:.9em">${S('I', 'am', 'from Turkey')}<b>=</b>${S('I', 'am', 'Turkish')}</div>
      <div class="tip"><p>${en('<b>From</b>')} arkasından ülke gelir. Milliyetten önce ${en('from')} da ${en('a')} da kullanılmaz. Ülke, milliyet ve dil adları hep büyük harfle başlar.</p></div>`,
    note: 'Anna isim etiketiyle gösterilir: “She is German.” Her kişi için iki cümle iste: “He is from Japan. He is Japanese.” Beklenen hatalar: “I am from Turkish” ve “I am a Turkish”.',
  }),
  slide({
    sec: 1, min: 2, title: 'Ülkeyi milliyetle eşleştir', lead: 'Önce ülkeye, sonra milliyete dokun.',
    body: match([['Turkey', 'Turkish'], ['Germany', 'German'], ['Japan', 'Japanese'], ['Spain', 'Spanish'], ['Italy', 'Italian'], ['England', 'English']].map(([a, b]) => ({ word: b, art: `${flag(a)}<b lang="en">${a}</b>` })), [2, 4, 0, 5, 1, 3]),
    note: 'Her eşleşmeden sonra soru kurdur: “Are you from Spain?” “Are you Spanish?” Öğrenci kendisi için kısa cevap versin.',
  }),
  slide({
    sec: 1, min: 2, title: 'Ülke mi, milliyet mi?', lead: 'Doğru kelimeyi seç, sonra cümleyi sesli oku.',
    body: `<div class="qs" style="--n:3">${[
      ['I am from', '.', 'Turkey', ['Turkish', 'Turkey']], ['Anna is', '.', 'German', ['German', 'Germany']], ['Is Kenji from', '?', 'Japan', ['Japanese', 'Japan']],
      ['Marco isn’t', '.', 'Spanish', ['Spain', 'Spanish']], ['Are they from', '?', 'Italy', ['Italy', 'Italian']], ['Are you', '?', 'English', ['England', 'English']],
    ].map(([a, b, ok, opts]) => choice({ before: a, after: b, ok, opts })).join('')}</div>`,
    note: 'İpucu tek kelimedir: from varsa ülke, yoksa milliyet. Soru cümlelerini öğrenciye sor, kısa cevap al. Altıda beş doğruysa okumaya geç.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kim bunlar?', lead: 'Soruyu oku, cevabı tahmin et, sonra dokun.',
    body: `<div class="pics">${[
      [c('can', 'happy', 'Sırt çantalı genç bir adam'), 'Is Can a student?', 'Yes, he is.'], [c('ali', 'happy', 'Bir aşçı'), 'Is Ali a doctor?', 'No, he isn’t.<br>He is a chef.'],
      [national(cast.kenji, 'Japan', 'Kenji ve Japonya bayrağı'), 'Is Kenji German?', 'No, he isn’t.<br>He is Japanese.'], [flag('Spain', 'İspanya bayrağı'), 'Are Can and Ali from Spain?', '<span lang="tr">Metinde bul!</span>'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'İlk üç cevap resimden bulunur. Son soru okuma için merak bırakır; cevabını şimdi söyleme.',
  }),
  slide({
    sec: 2, min: 5, title: en('What is your name?'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read">${passage(text)}
    <div class="gloss">${c('kenji', 'happy', 'Öğrenci Kenji')}<p><b lang="en">What is your name?</b><br>Adın ne?</p><p><b lang="en">My name is …</b><br>Benim adım …</p><p><b lang="en">Nice to meet you.</b><br>Tanıştığıma memnun oldum.</p></div></div>`,
    note: 'Birinci okuma: sen oku, öğrenci takip etsin. İkinci: sen Can ol, öğrenci Kenji; sonra değişin. Sarı kısımlar kalıptır, parçalamadan öğrenilsin. My ve your Ders 6’da, what Ders 12’de açıklanır.',
  }),
  slide({
    sec: 2, min: 3, title: 'Metne göre cevapla', lead: 'Cevabı metinde bul, cümleyi göster, sonra seç.',
    body: withText(text, `<div class="qs" style="--n:1">${[
      ['Is Can Spanish?', 'No, he isn’t.', ['Yes, he is.', 'No, he isn’t.']], ['Is Ali Turkish?', 'Yes, he is.', ['Yes, he is.', 'No, he isn’t.']],
      ['Are Can and Ali from Turkey?', 'Yes, they are.', ['Yes, they are.', 'No, they aren’t.']], ['Is Ali a teacher?', 'No, he isn’t.', ['Yes, he is.', 'No, he isn’t.']],
    ].map(([a, ok, opts]) => choice({ before: a, ok, opts })).join('')}</div>`),
    note: 'Metin ekranda kalır: amaç hatırlamak değil, bulmak. İkinci soruda ülkeden milliyete geçmesi gerekir: from Turkey = Turkish. “No” cevaplarına doğru cümleyi de eklet: “He is a chef.”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Tanışalım', lead: 'A sensin, B öğretmenin. Sonra değişin. İkinci turda fiiller gizli.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.12em;gap:.42em">${[
        ['A', S('My name', 'is', blank), sent([['c', 'What'], ['v', 'is'], ['s', 'your name']], { end: '?' })],
        ['B', S('My name', 'is', blank), sent([['x', 'Nice to meet you']])],
        ['A', sent([['x', 'Nice to meet you, too']]), Q('Are', 'you', `from ${blank}`)],
        ['B', sent([['x', 'Yes,'], ['s', 'I'], ['v', 'am']]), '<span lang="tr">ya da</span>', sent([['x', 'No,'], ['s', 'I'], ['v', '’m'], ['n', 'not']]), S('I', 'am', `from ${blank}`)],
        ['A', Q('Are', 'you', `a ${blank}`)],
        ['B', sent([['x', 'Yes,'], ['s', 'I'], ['v', 'am']]), '<span lang="tr">ya da</span>', sent([['x', 'No,'], ['s', 'I'], ['v', '’m'], ['n', 'not']]), S('I', 'am', `a ${blank}`)],
      ].map(([w, ...x]) => `<div class="row" style="gap:.45em"><b style="min-width:1em">${w}</b>${x.join('')}</div>`).join('')}</div>
      <div class="bank" lang="en">${['Turkey', 'Germany', 'Japan', 'Spain', 'Italy', 'England', 'student', 'teacher', 'doctor'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'İlk turda herkes kendi bilgisini söyler. İkinci turda sen Marco ya da Anna ol ki öğrenci “No, I’m not” cevabını da duysun. Konuşurken kesme; “I from Turkey” hatasını turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Soru sor, kim olduğumu bul', lead: `Öğretmen bir kişi seçer, söylemez. ${en('<b>Are you …?</b>')} diye sor. Bulunca kartı aç.`,
    body: `<div class="pics">${[
      [national(cast.kenji, 'Japan', 'Kenji ve Japonya bayrağı'), 'Kenji', 'I am from Japan.<br>I am a student.'], [national(cast.marco, 'Italy', 'Marco ve İtalya bayrağı'), 'Marco', 'I am from Italy.<br>I am a chef.'],
      [national('Anna', 'Germany', 'Anna isim etiketi ve Almanya bayrağı'), 'Anna', 'I am from Germany.<br>I am a doctor.'], [national(cast.murat, 'Turkey', 'Murat ve Türkiye bayrağı'), 'Murat', 'I am from Turkey.<br>I am a teacher.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>
      <div class="bank" lang="en">${['Are you from …?', 'Are you Italian?', 'Are you a …?', 'Yes, I am.', 'No, I’m not.'].map((w) => `<span>${w}</span>`).join('')}</div>`,
    note: 'Öğrenci en az iki soru sormadan isim söylemesin: biri ülke ya da milliyet, biri meslek. Sonra rolleri değiştir; sen sor, öğrenci kısa cevap versin. Kartı açınca kişiyi “he/she” ile anlattır.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Soruyu sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Sen Almanya’dan mısın?', words: [['s', 'you'], ['c', 'Germany'], ['v', 'Are'], ['c', 'from']], accept: 'Are you from Germany' },
      { tr: 'Onlar bugün yorgun mu?', words: [['c', 'tired'], ['s', 'they'], ['c', 'today'], ['v', 'Are']], accept: 'Are they tired today' },
      { tr: 'Elif bir doktor mu?', words: [['c', 'a'], ['s', 'Elif'], ['c', 'doctor'], ['v', 'Is']], accept: 'Is Elif a doctor' },
      { tr: 'Senin adın ne?', words: [['s', 'name'], ['v', 'is'], ['s', 'your'], ['c', 'What']], accept: 'What is your name' },
    ].map(order).join('')}</div>`,
    note: 'Her soru bitince öğrenci sana sorsun, sen kısa cevap ver. Pembe kelime her zaman mavi kelimeden önce gelir; son soruda what en baştadır.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['Is they hungry?', '<u>Are</u> they hungry?'], ['Are you a student? Yes, I’m.', 'Are you a student? Yes, <u>I am</u>.'], ['I am from Turkish.', 'I am from <u>Turkey</u>.'], ['Is from Italy he?', 'Is <u>he from Italy</u>?'], ['Are you teacher?', 'Are you <u>a</u> teacher?'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Öğrenci hatanın nedenini Türkçe söylesin. Üçüncü cümlenin iki doğrusu vardır: “I am from Turkey” ya da “I am Turkish”. Son cümle Ders 1’in tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Sen aç mısın?', 'Are you hungry?'], ['Hayır, değilim.', 'No, I’m not.'], ['O (Kenji) Japon mu?', 'Is he Japanese?'], ['Ben Türkiye’denim.', 'I am from Turkey.'], ['Bugün hava sıcak mı?', 'Is it hot today?']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Soru işaretini ve büyük harfleri kontrol et: Japanese, Turkey. Hava için özne “it” olur. “No, I am not.” da doğrudur.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün. Vedalaşırken bir soru sor: “Are you tired?”',
  }),
];
