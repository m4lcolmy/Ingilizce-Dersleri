import { man, nameTag } from '../../src/lib/art.mjs';
import { icon, national } from '../../src/lib/art/yerler.mjs';
import { en, sent, wordCard, choice as pick, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast as base } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['what', 'where', 'who', 'when', 'why', 'how', 'because', 'time', 'likes', 'gets', 'goes', 'has', 'calls', 'asks', 'lives', 'talks', 'starts', 'finishes', 'loves', 'friends'],
  vocabulary: ['ask', 'answer', 'question', 'speak', 'talk', 'live', 'job', 'number', 'address', 'start', 'finish', 'write', 'understand'],
  support: ['sorry', 'please', 'thank', 'thanks', 'repeat', 'again', 'fine'],
  names: ['Ankara', 'Kenji', 'Marco', 'Anna'],
};

/* Boşluktan sonra yalnız noktalama varsa araya boşluk girmesin */
const choice = (o) => pick(o).replace(/<\/span> ([.?])(?=<)/, '</span>$1');

/* Test ve hata bulma sorularında bilerek kullanılan yanlış yazımlar */
export const distractors = [];

const cast = { ...base, kenji: { skin: 'a', hair: 'quiff', hairColor: '#17131f', shirt: '#d61f5c' } };
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
/** WH + do/does + özne + fiil (+ kalan) */
const D = (wh, d, s, v, o = '', opt = {}) => sent([['c', wh], ['v', d], ['s', s], ['v', v], ...(o ? [['c', o]] : [])], { end: '?', ...opt });
/** WH + am/is/are + özne (+ kalan) */
const B = (wh, v, s, o = '', opt = {}) => sent([['c', wh], ['v', v], ['s', s], ...(o ? [['c', o]] : [])], { end: '?', ...opt });
const hl = (s) => `<span style="background:var(--c);padding:0 .2em .06em;border-radius:.2em">${s}</span>`;

const text = [
  'Kerem is a bus driver. Today he has a small brown wallet, but it isn’t his wallet. It has a name and a phone number in it. He calls the number.',
  '“Hello! I am Kerem, a bus driver. Are you Kenji?”',
  '“Yes, I am. Sorry, why do you ask?”',
  '“<mark>Because</mark> I have a question. Where is your wallet?”',
  '“It is in my bag. No, it isn’t! Where is it?”',
  '“I have it. What is your address?”',
  '“<mark>Thank you!</mark> But I am at school. What time do you finish work?”',
  '“At seven o’clock.” “I finish at seven, too!”',
];

export const meta = {
  title: 'What, Where, Who, When, Why, How',
  goals: ['Soru kelimesini cümlenin başına koyarım.', `${en('Do/does')} ile ${en('am/is/are')} arasında doğru olanı seçerim.`, 'Birinin adını, işini, adresini ve programını sorarım.'],
  next: 'Sıklık zarfları: “her zaman, genellikle, bazen, hiç”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Where? Why? How?'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${D('Where', 'do', 'you', 'live', '', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${icon('ask', 'Soru soran bir adam')}`,
    note: 'Öğrenciye bildiği türden üç soru sor: “Are you hungry? Do you like tea? Do you walk to school?” Hepsinin cevabı yes ya da no idi. Bugün cevabı bilgi olan soruları kuracağız.',
  }),
  slide({
    sec: 0, min: 1, title: 'Isınma: Soruya çevir', lead: 'Cümleyi oku, sorusunu söyle, sonra dokun.',
    body: `<div class="pics">${[
      [c('ali', 'happy', 'Bir aşçı'), 'Ali likes coffee.', 'Does Ali like coffee?'], [icon('bus', 'Bir otobüs'), 'They take the bus.', 'Do they take the bus?'],
      [nameTag('Zeynep'), 'Zeynep loves music.', 'Does Zeynep love music?'], [c('murat', 'neutral', 'Gözlüklü bir öğretmen'), 'Murat doesn’t like coffee.', 'Does Murat like coffee?'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Ders 10 ve 11’in tekrarıdır. Beklenen hata does’tan sonra -s bırakmaktır: “Does Ali likes …?” Kısa cevap da iste: “Yes, he does.”',
  }),
  slide({
    sec: 0, min: 2, title: 'Soru kelimeleri', lead: 'Resme bak, anlamını tahmin et, sonra dokun.',
    body: `<div class="cards" style="--n:4">${[['what', 'what', 'ne'], ['where', 'where', 'nerede, nereye'], ['who', 'who', 'kim'], ['when', 'when', 'ne zaman'], ['why', 'why', 'neden'], ['because', 'be<b>cause</b>', 'çünkü'], ['how', 'how', 'nasıl'], ['what time', 'what time', 'saat kaçta']]
      .map(([k, word, tr]) => wordCard({ art: icon(k), word, tr })).join('')}</div>`,
    note: 'Who “hu” diye okunur, öbürleri “v” ile değil dudak yuvarlanarak başlar. Why ve because birlikte çalışılsın: soru ve cevabı. When gün ya da genel zaman, what time saat sorar.',
  }),
  slide({
    sec: 0, min: 2, title: 'Soru kelimesi başa gelir', lead: 'Türkçede yerinde kalır, İngilizcede başa geçer. Tahmin et, sonra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Sen ${hl('nerede')} yaşıyorsun?</span>${reveal('', D('Where', 'do', 'you', 'live'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Ali saat ${hl('kaçta')} kalkar?</span>${reveal('', D('What time', 'does', 'Ali', 'get up'), { cls: 'solo' })}<span class="hint"><b lang="en">Does</b> var, fiil yalın: <b lang="en">get</b>.</span>
      <span class="tr-s">O (Elif) ${hl('kim')}?</span>${reveal('', B('Who', 'is', 'she'), { cls: 'solo' })}<span class="hint">Cümlede başka fiil yok: <b lang="en">is</b>.</span>
      <span class="tr-s">Onlar ${hl('neden')} yorgun?</span>${reveal('', B('Why', 'are', 'they', 'tired'), { cls: 'solo' })}<span class="hint"></span>
    </div>`,
    note: 'Dersin ana fikri: yes/no sorusunu kur, başına soru kelimesini ekle. “Do you live …?” → “Where do you live?” Beklenen hatalar: “You live where?” ve “Where you live?”',
  }),
  slide({
    sec: 0, min: 2, title: 'Do/does mu, am/is/are mı?', lead: 'Eylem varsa do/does, yoksa am/is/are. Doğru kelimeyi seç.',
    body: `<div class="row" style="gap:1.2em">${D('Where', 'does', 'he', 'work')}${B('Where', 'is', 'he')}</div>
      <div class="qs" style="--n:3">${[
        ['What time', 'you go to bed?', 'do', ['do', 'are', 'does']], ['What', 'your job?', 'is', ['does', 'is', 'do']], ['How', 'she go to work?', 'does', ['is', 'do', 'does']],
        ['Why', 'they sad?', 'are', ['do', 'are', 'does']], ['Who', 'your teacher?', 'is', ['is', 'do', 'does']], ['When', 'Zeynep sing?', 'does', ['do', 'is', 'does']],
      ].map(([a, b, ok, opts]) => choice({ before: a, after: b, ok, opts })).join('')}</div>`,
    note: 'Her soruda önce şunu sor: “Cümlede başka fiil var mı?” Go ve sing varsa do/does gerekir. Zeynep = she, bu yüzden does. Altıda beş doğruysa devam et.',
  }),
  slide({
    sec: 0, min: 2, title: 'Cevap bu. Soru ne?', lead: 'Altı çizili bilgiyi soran soruyu kur, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I live <u>in Ankara</u>.', D('Where', 'do', 'you', 'live')], ['He gets up <u>at six o’clock</u>.', D('What time', 'does', 'he', 'get up')], ['She is <u>my sister</u>.', B('Who', 'is', 'she')],
      ['They go to school <u>by bus</u>.', D('How', 'do', 'they', 'go', 'to school')], ['I am happy <u>because it is Sunday</u>.', B('Why', 'are', 'you', 'happy')],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Önce altı çizili kısma uygun soru kelimesini söylet, sonra sorunun kalanını. İkinci cümlede gets → get olur. “I” ile verilen cevabın sorusunda “you” vardır.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Sormak ve konuşmak', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:4">${[
      ['ask', 'ask', 'sormak'], ['answer', '<b>an</b>swer', 'cevap, cevaplamak'], ['question', '<b>ques</b>tion', 'soru'], ['understand', 'under<b>stand</b>', 'anlamak'], ['speak', 'speak', 'konuşmak (dil)'], ['talk', 'talk', 'konuşmak, sohbet etmek'], ['write', 'write', 'yazmak'],
    ].map(([k, word, tr]) => wordCard({ art: icon(k), word, tr })).join('')}
      <div class="tip" lang="en"><p><b>speak</b> English</p><p><b>talk</b> to a friend</p><p><b>ask</b> a question</p></div></div>`,
    note: 'Okunmayan harfler: answer’da w, write’ta w, talk’ta l. Speak dil ile, talk kişi ile kullanılır. Hemen sor: “Do you speak English? Do you understand the question?”',
  }),
  slide({
    sec: 1, min: 3, title: 'Kişisel bilgiler ve program', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:6">${[
      ['live', 'live', 'yaşamak, oturmak'], ['job', 'job', 'iş, meslek'], ['number', '<b>num</b>ber', 'numara'], ['address', 'ad<b>dress</b>', 'adres'], ['start', 'start', 'başlamak'], ['finish', '<b>fin</b>ish', 'bitirmek, bitmek'],
    ].map(([k, word, tr]) => wordCard({ art: icon(k), word, tr })).join('')}</div>
      <div class="stack" style="font-size:1.05em">${[['What is your job?', 'I am a teacher.'], ['What is your phone number?', 'It is 0532 …'], ['Where do you live?', 'I live in İstanbul.']].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Alttaki üç soruyu öğrenciye gerçekten sor; cevap verince satıra dokun. Adresini ve gerçek numarasını söylemesi gerekmez, uydurabilir. “Live in” kalıptır; yer edatları Ders 15’tedir.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resme uygun kelimeyi bul', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([['write', 'kâğıt ve kalem'], ['address', 'üzerinde konum işareti olan zarf'], ['finish', 'damalı bayrak'], ['job', 'aşçı, doktor ve şoför'], ['understand', 'başının yanında ampul yanan adam'], ['number', 'telefon tuşları']].map(([k, tr]) => ({ word: k, tr, art: icon(k) })), [3, 5, 0, 4, 1, 2]),
    note: 'Her eşleşmeden sonra kelimeyle bir soru kurdur: “What is your job?” “When do you finish work?” Zorlanırsa soru kelimesini sen ver.',
  }),
  slide({
    sec: 1, min: 2, title: 'Boşluğa hangisi uyar?', lead: 'Cümleyi sesli oku ve seç.',
    body: `<div class="qs" style="--n:3">${[
      ['Sorry, I don’t', 'the question.', 'understand', ['understand', 'live']], ['Does Marco', 'Italian?', 'speak', ['talk', 'speak']], ['He', 'to his friends after work.', 'talks', ['talks', 'asks']],
      ['Please', 'your name here.', 'write', ['answer', 'write']], ['What time do you', 'work?', 'start', ['start', 'speak']], ['Ali is a chef. He likes his', '.', 'job', ['address', 'job']],
    ].map(([a, b, ok, opts]) => choice({ before: a, after: b, ok, opts })).join('')}</div>`,
    note: 'Speak + dil, talk to + kişi. Son iki cümleyi öğrenci kendisi için de söylesin: “I start work at nine. I like my job.” Derste anlamadığı yerde ilk cümleyi kullansın.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Resimleri sorgula', lead: 'Soruyu oku, tahminini söyle, sonra dokun.',
    body: `<div class="pics">${[
      [c('kerem', 'neutral', 'Direksiyon tutan bir şoför'), 'What is his job?', 'He is a bus driver.'], [icon('wallet', 'Kahverengi bir cüzdan'), 'What is it?', 'It is a brown wallet.'],
      [national(cast.kenji, 'Japan', 'Kenji ve Japonya bayrağı'), 'Where is Kenji from?', 'He is from Japan.'], [icon('number', 'Telefon tuşları'), 'Why does Kerem call Kenji?', '<span lang="tr">Metinde bul!</span>'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Son soru okuma için merak bırakır. Öğrenci tahminini “Because …” ile söylemeye çalışsın; cümleyi Türkçe tamamlaması da olur.',
  }),
  slide({
    sec: 2, min: 5, title: en('Where is your wallet?'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read">${passage(text).replace('class="text"', 'class="text" style="font-size:1.04em;line-height:1.5;gap:.35em"')}
    <div class="gloss">${icon('wallet', 'Kenji’nin cüzdanı')}<p><b lang="en">because</b> çünkü</p><p><b lang="en">Thank you!</b> Teşekkür ederim!</p><p><b lang="en">Sorry</b> affedersiniz</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: sen Kerem ol, öğrenci Kenji. Son satırda iki kişi konuşur: önce Kerem, sonra Kenji. “It has a name in it” içinde it cüzdandır.',
  }),
  slide({
    sec: 2, min: 3, title: 'Metne göre cevapla', lead: 'Cevabı metinde bul, cümleyi göster, sonra seç.',
    body: withText(text, `<div class="qs" style="--n:1;font-size:.82em">${[
      ['Who is Kerem?', 'He is a bus driver.', ['He is a chef.', 'He is a bus driver.']], ['Why does Kerem call Kenji?', 'Because he has the wallet.', ['Because he has the wallet.', 'Because he is tired.']],
      ['Where is Kenji?', 'He is at school.', ['He is at work.', 'He is at school.']], ['What time does Kerem finish work?', 'At seven o’clock.', ['At seven o’clock.', 'At eleven o’clock.']],
    ].map(([a, ok, opts]) => choice({ before: a, ok, opts })).join('')}</div>`).replace('class="text"', 'class="text" style="font-size:.86em;line-height:1.42;gap:.4em"'),
    note: 'Metin ekranda kalır: amaç hatırlamak değil, bulmak. Why sorusunun cevabı because ile başlar. Bitince öğrenci metinden kendisi bir soru sorsun: “What is in the wallet?”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Röportaj yap', lead: 'Öğretmenine sor, sonra sen cevapla. İkinci turda pembe kelimeler gizli.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.25em">${[
        B('What', 'is', 'your job'), D('Where', 'do', 'you', 'live'), D('What time', 'do', 'you', 'get up'), D('How', 'do', 'you', 'go', 'to work'), D('What', 'do', 'you', 'eat', 'in the morning'), D('Why', 'do', 'you', 'study', 'English'),
      ].join('')}</div>
      <div class="bank" lang="en">${['I am a …', 'I live in …', 'at seven o’clock', 'by bus', 'bread and cheese', 'Because I …'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Öğrenci çalışmıyorsa work yerine school desin. Cevaplar tam cümle olsun; “Because” ile başlayan cevap yeter. “Where you live?” duyarsan parmağınla do’nun yerini göster, cümleyi sen kurma.',
  }),
  slide({
    sec: 3, min: 5, title: 'Eksik bilgiyi sor', lead: `Boşluğu soran soruyu söyle. Örnek: ${en('He lives in ___. <b>Where does he live?</b>')}`,
    body: `<div class="pics">${[
      [c('ali', 'tired', 'Yorgun bir aşçı'), 'Ali gets up at ___.', 'What time does he get up?<br><i>At six o’clock.</i>'], [nameTag('Anna'), 'Anna is from ___.', 'Where is she from?<br><i>Germany.</i>'],
      [c('can', 'happy', 'Sırt çantalı bir öğrenci'), 'Can goes to school by ___.', 'How does he go to school?<br><i>By bike.</i>'], [c('murat', 'happy', 'Gözlüklü bir öğretmen'), 'Murat likes ___.', 'What does he like?<br><i>Tea.</i>'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Öğrenci soruyu sorar, cevabı sen söylersin, sonra kart açılır. Anna’da eylem fiili yoktur, bu yüzden is. Ardından aynı soruları öğrenciye çevir: “What time do you get up?”',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Soruyu sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Zeynep nerede yaşıyor?', words: [['v', 'live'], ['s', 'Zeynep'], ['c', 'Where'], ['v', 'does']], accept: 'Where does Zeynep live' },
      { tr: 'Onlar işe ne zaman başlar?', words: [['v', 'start'], ['v', 'do'], ['c', 'work'], ['c', 'When'], ['s', 'they']], accept: 'When do they start work' },
      { tr: 'Senin telefon numaran ne?', words: [['s', 'number'], ['v', 'is'], ['s', 'phone'], ['c', 'What'], ['s', 'your']], accept: 'What is your phone number' },
      { tr: 'Kerem neden geç uyur?', words: [['v', 'sleep'], ['c', 'Why'], ['c', 'late'], ['s', 'Kerem'], ['v', 'does']], accept: 'Why does Kerem sleep late' },
    ].map(order).join('')}</div>`,
    note: 'Sıra: soru kelimesi, yardımcı, özne, fiil. Üçüncü soruda eylem yoktur; is, öznenin önüne geçer. Her soru bitince sesli okunsun.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['Where you live?', 'Where <u>do</u> you live?'], ['What time does he gets up?', 'What time does he <u>get</u> up?'], ['You work where?', '<u>Where do you</u> work?'], ['Why you are sad?', 'Why <u>are you</u> sad?'], ['When do she finish work?', 'When <u>does</u> she finish work?'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk hata en sık olandır: Türkçede do/does’un karşılığı yoktur, unutulur. Öğrenci her düzeltmenin nedenini Türkçe söylesin.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Nerede yaşıyorsun?', 'Where do you live?'], ['O (Elif) işe nasıl gider?', 'How does she go to work?'], ['Neden kızgınsın?', 'Why are you angry?'], ['Çünkü açım.', 'Because I am hungry.'], ['Soruyu anlamıyorum.', 'I don’t understand the question.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Üçüncü cümlede angry sıfattır, do kullanılmaz. Son cümle Ders 10’un don’t kalıbını tekrar eder. “Because I’m hungry.” da doğrudur.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün. Vedalaşırken bir soru sor: “What do you do in the evening?”',
  }),
];
