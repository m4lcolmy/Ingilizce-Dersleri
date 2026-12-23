import { man } from '../../src/lib/art.mjs';
import { clock, gauge, week, weekOf, timeArt, icon } from '../../src/lib/art/rutinler.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['always', 'usually', 'often', 'sometimes', 'never', 'starts', 'takes', 'asks', 'plays', 'gets', 'drinks', 'walks', 'works', 'goes', 'has', 'friends', 'books', 'calls', 'studies', 'days'],
  vocabulary: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'week', 'weekend', 'month', 'year', 'afternoon', 'free', 'time'],
  support: ['once', 'twice'],
  names: [],
};
export const distractors = [];

const c = (who, mood, label) => man({ ...cast[who], mood }, label);
/* Sıklık kelimesi cümlenin geri kalanı rengindedir; fiilden önce ama am/is/are'dan sonra gelir. */
const F = (s, adv, v, o, opt) => sent([['s', s], ['c', adv], ['v', v], ['c', o]], opt);
const B = (s, v, rest, opt) => sent([['s', s], ['v', v], ['c', rest]], opt);

const text = [
  'Kerem is a driver. He works five days a week. He is <mark>usually</mark> tired, but he is never late.',
  'Every Wednesday afternoon, Halil takes his bus. He <mark>always</mark> has a big box in his bag.',
  '“What do you have in the box?” Kerem asks. “My chess! I play with a friend <mark>once a week</mark>. Do you play?”',
  '“Yes, but my friends don’t like chess. I <mark>never</mark> play.” “Are you free on Sunday?” “Yes, I am!” “Good! I am free, too.”',
  'Today, Kerem and Halil are friends. They play chess <mark>twice a month</mark>. Kerem is often tired on Friday, but he is always happy on Sunday.',
];

export const meta = {
  title: 'I Always Get Up Early',
  goals: [`Ne sıklıkta yaptığımı söylerim: ${en('always, usually, often, sometimes, never')}.`, `Sıklığı sorarım: ${en('How often…?')}`, 'Günleri ve zaman kelimelerini doğru yerde kullanırım.'],
  next: 'There is / There are ile “var” demek: “Odamda iki yatak var.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('I always get up early'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${F('I', 'always', 'get up', 'early', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${timeArt('week', 'Bir haftası işaretli takvim')}`,
    note: 'Selamlaş: “Hello! What time do you get up?” Cevabı alınca Türkçe sor: Her gün mü, bazen mi? Bugün bunu İngilizce söyleyeceğiz. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Bu cevabın sorusu ne?', lead: 'Son iki dersten. Cevabı oku, sorusunu söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I live in İstanbul.', 'Where do you live?'], ['He gets up at six o’clock.', 'What time does he get up?'], ['No, I don’t. I take the bus.', 'Do you walk to work?'], ['She is a doctor.', 'What is her job?'], ['Because he is tired.', 'Why does he go to bed early?'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Başka doğru sorular da olur: “When does he get up?”, “Is she a doctor?” Beklenen hata do/does’u atlamaktır: “Where you live?” Son iki soruda is ile does farkını göster.',
  }),
  slide({
    sec: 0, min: 2, title: 'Haftada kaç gün?', lead: 'Kutular bir haftanın günleridir. Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:5">${[[7, '<b>al</b>ways', 'her zaman'], [6, '<b>u</b>sually', 'genellikle'], [4, '<b>of</b>ten', 'sık sık'], [2, '<b>some</b>times', 'bazen'], [0, '<b>nev</b>er', 'hiçbir zaman, asla']]
      .map(([n, word, tr]) => wordCard({ art: gauge(n), word, tr })).join('')}</div>`,
    note: 'Kutu sayıları kesin değildir, yalnızca sırayı gösterir. Soldan sağa, sonra sağdan sola söylet. Türkçe sor, İngilizce cevap al: Sabah çay içer misin? “Always.” Often’daki t okunmayabilir.',
  }),
  slide({
    sec: 0, min: 2, title: 'Fiilden önce, am / is / are’dan sonra', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast" style="font-size:1.25em">
      <span class="tr-s">Ben <span class="suf">her zaman</span> erken kalkarım.</span>${reveal('', F('I', 'always', 'get up', 'early'), { cls: 'solo' })}<span class="hint">Özne ile fiilin arasına girer.</span>
      <span class="tr-s">O (Can) <span class="suf">bazen</span> yürür.</span>${reveal('', sent([['s', 'He'], ['c', 'sometimes'], ['v', 'walks']]), { cls: 'solo' })}<span class="hint">Fiildeki <b lang="en">-s</b> yerinde kalır.</span>
      <span class="tr-s">O (Elif) <span class="suf">genellikle</span> yorgun.</span>${reveal('', B('She', 'is', 'usually tired'), { cls: 'solo' })}<span class="hint"><b lang="en">Is</b> varsa ondan sonra gelir.</span>
      <span class="tr-s">Ben <span class="suf">asla</span> kahve içmem.</span>${reveal('', F('I', 'never', 'drink', 'coffee'), { cls: 'solo' })}<span class="hint"><b lang="en">Never</b> zaten olumsuzdur; <b lang="en">don’t</b> eklenmez.</span>
    </div>`,
    note: 'Dersin ana fikri. Türkçede “asla içmem” iki kez olumsuzdur; İngilizcede bir kez. Beklenen hatalar: “I don’t never drink”, “She usually is tired”. Kalemle sarı kelimenin yerini iki farklı cümlede göster.',
  }),
  slide({
    sec: 0, min: 2, title: 'Kelimeyi doğru yere koy', lead: 'Parantezdeki kelimeyi ekle, cümlenin tamamını söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['He is late. <b>(often)</b>', B('He', 'is', 'often late')], ['We watch TV. <b>(usually)</b>', F('We', 'usually', 'watch', 'TV')], ['They are hungry. <b>(always)</b>', B('They', 'are', 'always hungry')], ['She calls her mother. <b>(sometimes)</b>', F('She', 'sometimes', 'calls', 'her mother')], ['I walk to work. <b>(never)</b>', F('I', 'never', 'walk', 'to work')],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Her cümlede önce sor: am/is/are mı var, başka fiil mi? Yerini buna göre seçsin. Sometimes başa da gelebilir: “Sometimes she calls her mother.” Beşte dört doğruysa devam et.',
  }),
  slide({
    sec: 0, min: 1, title: 'Kutulara bak ve seç', lead: 'Dolu kutular o işin yapıldığı günlerdir.',
    body: `<div class="qs" style="--n:4">${[
      [gauge(7, 'Yedi günün yedisi dolu'), 'I', 'drink tea.', 'always', ['always', 'sometimes', 'never']], [gauge(0, 'Yedi günün hiçbiri dolu değil'), 'He is', 'late.', 'never', ['usually', 'sometimes', 'never']],
      [gauge(2, 'Yedi günün ikisi dolu'), 'We', 'cook.', 'sometimes', ['always', 'usually', 'sometimes']], [gauge(6, 'Yedi günün altısı dolu'), 'She', 'walks.', 'usually', ['usually', 'never', 'sometimes']],
    ].map(([art, a, b, ok, opts]) => `<div class="pq">${art}${choice({ before: a, after: b, ok, opts })}</div>`).join('')}</div>`,
    note: 'Seçtikten sonra cümleyi öğrenci kendisi için doğru olacak biçimde değiştirsin: “I sometimes drink tea.”',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Haftanın beş günü', lead: `Dinle, tekrar et, anlamını tahmin et. ${en('Saturday')} ve ${en('Sunday')} kelimelerini zaten biliyorsun.`,
    body: `<div class="cards" style="--n:5">${[['<b>Mon</b>day', 'pazartesi'], ['<b>Tues</b>day', 'salı'], ['<b>Wednes</b>day', 'çarşamba'], ['<b>Thurs</b>day', 'perşembe'], ['<b>Fri</b>day', 'cuma']]
      .map(([word, tr], i) => wordCard({ art: week([i]), word, tr })).join('')}</div>
      <div class="tip"><p>Günler her zaman büyük harfle başlar ve ${en('<b>on</b>')} alır: ${en('<b>on Monday</b>')} pazartesi günü.</p></div>`,
    note: 'Wednesday “venzdey” gibi iki heceli okunur, ortadaki d duyulmaz. Tuesday ile Thursday karışır; art arda söylet. Sonra sor: “What day is it today?” Bir gün söyle, öğrenci ertesi günü söylesin.',
  }),
  slide({
    sec: 1, min: 2, title: 'Zaman kelimeleri', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:6">${[['week', 'week', 'hafta'], ['weekend', 'week<b>end</b>', 'hafta sonu'], ['month', 'month', 'ay'], ['year', 'year', 'yıl'], ['afternoon', 'after<b>noon</b>', 'öğleden sonra'], ['free', 'free time', 'boş zaman']]
      .map(([k, word, tr]) => wordCard({ art: timeArt(k).replace('<svg ', '<svg style="height:4.3em;margin-top:.9em" '), word, tr })).join('')}</div>
      <div class="tip"><p>${en('<b>I am free.</b>')} boşum, müsaitim. ${en('<b>I have free time.</b>')} boş zamanım var.</p></div>`,
    note: 'Month’un sonundaki th’yi birlikte çalışın: dil dişlerin arasında. Time daha önce “What time?” içinde geçti: saat ve zaman. “How many” henüz yok, sayı sorma. Örnek: “I have free time at the weekend.”',
  }),
  slide({
    sec: 1, min: 1, title: 'Resme uygun kelimeyi bul', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([['Tuesday', week([1]), 'haftanın ikinci günü işaretli'], ['weekend', week([5, 6]), 'haftanın son iki günü işaretli'], ['Thursday', week([3]), 'haftanın dördüncü günü işaretli'], ['month', timeArt('month'), 'bütün günleri işaretli takvim sayfası'], ['Wednesday', week([2]), 'haftanın üçüncü günü işaretli'], ['afternoon', timeArt('afternoon'), 'saat üç ve alçalan güneş']].map(([w, art, tr]) => ({ word: w, art, tr })), [4, 3, 0, 5, 2, 1]),
    note: 'Her günle kısa cümle iste: “I work on Tuesday.” Tuesday ile Thursday’i karıştırırsa şeritte parmakla birlikte sayın.',
  }),
  slide({
    sec: 1, min: 2, title: 'On, at, in', lead: `Günle ${en('on')}, saatle ${en('at')}, günün bölümüyle ${en('in the')}. Hafta sonu ayrı bir kalıptır: ${en('at the weekend')}.`,
    body: `<div class="qs" style="--n:3">${[
      ['I work', 'Monday.', 'on'], ['We play chess', 'the weekend.', 'at'], ['She studies', 'the afternoon.', 'in'], ['He starts', 'nine o’clock.', 'at'], ['I am free', 'Friday.', 'on'], ['They read', 'the evening.', 'in'],
    ].map(([a, b, ok]) => choice({ before: a, after: b, ok, opts: ['on', 'at', 'in'] })).join('')}</div>`,
    note: 'Türkçede “pazartesi”, “hafta sonu”, “öğleden sonra” ek almadan kullanılır; öğrenci edatı atlayabilir: “I work Monday.” Bitince her kalıpla kendisi hakkında bir cümle söylesin.',
  }),
  slide({
    sec: 1, min: 2, title: en('How often?'), titleLang: 'en', lead: `“Ne sıklıkta?” ${en('once')} bir kez, ${en('twice')} iki kez. Soruyu ve cevabı söyle, sonra dokun.`,
    body: `<div class="pics">${[
      [weekOf('ball', [1, 4], 'Futbol, haftada iki gün'), 'Can: futbol', 'How often does he play football?<br>Twice a week.'], [weekOf('chess', [2], 'Satranç, haftada bir gün'), 'Halil: satranç', 'How often does he play chess?<br>Once a week.'],
      [weekOf('breakfast', [0, 1, 2, 3, 4, 5, 6], 'Kahvaltı, haftanın her günü'), 'Siz: kahvaltı', 'How often do you have breakfast?<br>Every day.'], [weekOf('coffee', [], 'Kahve, hiçbir gün'), 'Murat: kahve', 'How often does he drink coffee?<br>Never.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="tr">${q}</b>`, a)).join('')}</div>`,
    note: 'How often’dan sonra bildiği soru düzeni gelir: do/does + özne + fiil. Türkçedeki “haftada” eki a week olur. Beklenen hata: “one time in week”. Aynı soruları öğrenciye de sor.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kutuda ne var?', lead: 'Halil her çarşamba aynı otobüse biniyor. Resimlerle birer cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [c('kerem', 'neutral', 'Bir şoför'), 'Kerem', 'Kerem is a driver.<br>He is never late.'], [weekOf('bus', [2], 'Otobüs, çarşamba günü'), 'Halil', 'Halil takes the bus<br>on Wednesday.'],
      [icon('box', 'Kapalı bir kutu'), 'box', 'He always has a box in his bag.'], [clock(3, { sky: 'sun', label: 'Güneşli bir günde saat üç' }), 'afternoon', 'It is three o’clock<br>in the afternoon.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a)).join('')}</div>`,
    note: 'Halil, Can’ın dedesidir. Kutuda ne olduğunu söyleme; İngilizce tahmin iste: “Is it a book?” Bildiği eşya kelimelerini kullansın.',
  }),
  slide({
    sec: 2, min: 5, title: en('A box on the bus'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku. Kutuda ne var?',
    body: `<div class="read" style="font-size:.82em">${passage(text)}
    <div class="gloss" style="font-size:1.02em">${icon('box', 'Kapalı bir kutu')}<p><b lang="en">once a week</b> haftada bir</p><p><b lang="en">twice a month</b> ayda iki kez</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: öğrenci Kerem’i, sen Halil’i oku. İşaretli kelimelerin yerini sor: Neden “is never” ama “always has”? Is varsa sonra, başka fiil varsa önce gelir.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: `<div style="font-size:.87em">${withText(text, `<div class="qs" style="--n:2;font-size:1em">${[
      { s: 'Kerem is often late.', ok: false, fix: 'Kerem is never late.' }, { s: 'Halil takes the bus on Wednesday.', ok: true },
      { s: 'Halil always has books in the box.', ok: false, fix: 'He has chess in the box.' }, { s: 'Kerem is free on Sunday.', ok: true },
    ].map(trueFalse).join('')}</div>`)}</div>`,
    note: 'Öğrenci cevabın geçtiği satırı kalemle çizsin. Sonra iki soru sor: “How often do they play chess?” (Twice a month.) “Why is Kerem happy on Sunday?” (Because he plays chess.)',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Haftanı anlat', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.45em">${[
        [['s', 'I'], ['c', 'always'], ['v', 'get up'], ['c', 'at <span class="blank"></span>']], [['s', 'I'], ['c', 'usually'], ['v', 'eat'], ['c', '<span class="blank"></span> in the morning']], [['s', 'I'], ['c', 'sometimes'], ['v', 'play'], ['c', '<span class="blank"></span> at the weekend']],
        [['s', 'I'], ['c', 'never'], ['v', 'drink'], ['c', '<span class="blank"></span>']], [['s', 'I'], ['v', 'am'], ['c', 'often <span class="blank"></span> on Monday']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['six', 'seven', 'eight', 'eggs', 'bread', 'football', 'chess', 'coffee', 'milk', 'tired', 'happy'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendinle örnek ver. Sıklık kelimesini kendine göre değiştirebilir: “I never play football.” Son satırda often am’den sonra gelir. Konuşurken kesme; hataları turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Ne sıklıkta yaparsın?', lead: `Resme bak, ${en('How often do you…?')} ile sor. Karşındaki cevaplasın. Sonra dokunup soruyu kontrol et.`,
    body: `<div class="pics">${[
      ['exercise', 'spor yapmak', 'How often do you exercise?'], ['cook', 'yemek pişirmek', 'How often do you cook?'], ['call', 'arkadaşını aramak', 'How often do you call your friend?'], ['bus', 'otobüse binmek', 'How often do you take the bus?'],
    ].map(([k, q, a]) => reveal(`${icon(k)}<b lang="tr">${q}</b>`, a)).join('')}</div>
      <div class="bank" lang="en">${['every day', 'once a week', 'twice a month', 'at the weekend', 'I usually…', 'I never…'].map((w) => `<span>${w}</span>`).join('')}</div>`,
    note: 'Önce sen sor, sonra öğrenci sana sorsun. Cevap iki cümle olsun: “Twice a week. I usually exercise on Tuesday.” Beklenen hata: “I never don’t cook.” İki olumsuzdan birini sildir.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Biz genellikle geç yatarız.', words: [['c', 'late'], ['v', 'go'], ['c', 'bed'], ['s', 'We'], ['c', 'usually'], ['c', 'to']], accept: ['We usually go to bed late', 'usually We go to bed late'] },
      { tr: 'O (Kerem) hiç geç kalmaz.', words: [['c', 'never'], ['c', 'late'], ['s', 'He'], ['v', 'is']], accept: 'He is never late' },
      { tr: 'O (Elif) bazen hafta sonu çalışır.', words: [['c', 'weekend'], ['v', 'works'], ['c', 'at'], ['s', 'She'], ['c', 'the'], ['c', 'sometimes']], accept: ['She sometimes works at the weekend', 'sometimes She works at the weekend', 'She works at the weekend sometimes'] },
      { tr: 'Sen ne sıklıkta kitap okursun?', words: [['v', 'read'], ['c', 'often'], ['s', 'you'], ['c', 'books'], ['v', 'do'], ['c', 'How']], accept: 'How often do you read books' },
    ].map(order).join('')}</div>`,
    note: 'Usually ve sometimes başa da gelebilir, program kabul eder; ama ortadaki yer her zaman doğrudur. Always ve never cümlenin başına gelmez.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I don’t never drink coffee.', 'I <u>never drink</u> coffee.'], ['She always is tired.', 'She <u>is always</u> tired.'], ['He walks always to school.', 'He <u>always walks</u> to school.'], ['We work in Monday.', 'We work <u>on</u> Monday.'], ['How often she calls you?', 'How often <u>does she call</u> you?'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk hata Türkçedeki “asla içmem” kalıbından gelir. İkinci ile üçüncüyü yan yana koy: is’ten sonra, walks’tan önce. Son cümle soru düzeninin tekrarıdır.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Ben her zaman erken kalkarım.', 'I always get up early.'], ['O (Ali) hiç geç kalmaz.', 'He is never late.'], ['Biz bazen satranç oynarız.', 'We sometimes play chess.'], ['Ben cuma günü boşum.', 'I am free on Friday.'], ['O (Can) haftada iki kez futbol oynar.', 'He plays football twice a week.']]
      .map(([a, b]) => `<li style="grid-template-columns:16em 1fr auto"><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Friday büyük harfle başlar. “Geç kalmak” İngilizcede be late’tir, bu yüzden never is’ten sonra gelir. “Sometimes we play chess” de doğrudur. Plays’teki -s’yi kontrol et.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
