import { man, cat, oldMan, nameTag } from '../../src/lib/art.mjs';
import { act, clock, habit, pairAt, seq, icon } from '../../src/lib/art/rutinler.mjs';
import { en, sent, wordCard, choice, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['do', 'does', 'gets', 'comes', 'cooks', 'helps', 'takes', 'drinks', 'walks', 'plays', 'likes', 'watches', 'uses', 'eggs', 'friends', 'sings'],
  vocabulary: ['brush', 'teeth', 'take', 'shower', 'walk', 'bus', 'early', 'late', 'call', 'clean', 'help', 'use', 'exercise'],
  support: ['before', 'after', 'by', 'night'],
  names: [],
};
export const distractors = [];

const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const marco = { skin: 'a', hair: 'curly', hairColor: '#a8672c', shirt: '#0a7a50', outfit: 'chef' };
/* Soru: yardımcı fiil + özne + yalın fiil + kalan */
const Q = (d, s, v, o, opt = {}) => sent([['v', d], ['s', s], ['v', v], ...(o ? [['c', o]] : [])], { end: '?', ...opt });

const text = [
  '“Can, your brother is a chef. Does he cook at home, too?” <br>“No, he doesn’t. He comes home late <mark>at night</mark>. He is very tired.”',
  '“Do you cook?” <br>“Yes, I do. I cook eggs! Zeynep helps, too.”',
  '“Does Ali get up late?” <br>“No, he doesn’t. He gets up early, at six o’clock. He takes a shower, drinks coffee and walks to work.”',
  '“Do you walk home <mark>after</mark> school, Can?” <br>“No, I don’t. I take the bus.”',
  '“Is that your bus?” <br>“Yes, it is! I am late! Today I walk home.”',
];

export const meta = {
  title: 'Do You Walk to Work?',
  goals: [`Alışkanlıkları sorarım: ${en('Do you…? Does he…?')}`, `Kısa cevap veririm: ${en('Yes, I do. No, he doesn’t.')}`, '13 yeni kelimeyle günlük alışkanlıkları konuşurum.'],
  next: 'Soru kelimeleri: “Nerede yaşıyorsun? Saat kaçta kalkarsın?”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Do you walk to work?'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${Q('Do', 'you', 'walk', 'to work', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${act('walk', 'Yürüyen bir adam')}`,
    note: 'Selamlaş ve bildiği kalıpla sor: “Are you tired today?” Kısa cevap iste: “Yes, I am.” Bugün aynı işi hareketler için yapacağız. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Sever mi, sevmez mi?', lead: `Son iki dersten. ${en('likes')} ya da ${en('doesn’t like')} ile söyle, sonra resme dokun.`,
    body: `<div class="pics">${[
      [habit(c('ali', 'neutral'), 'coffee', true, 'Ali ve kahve, işaret olumlu'), 'Ali', 'Ali likes coffee.'], [habit(c('kerem', 'neutral'), 'milk', false, 'Kerem ve süt, işaret olumsuz'), 'Kerem', 'Kerem doesn’t like milk.'],
      [habit(cat(), 'milk', true, 'Kedi Pamuk ve süt, işaret olumlu'), 'Pamuk', 'Pamuk likes milk.'], [habit(c('can', 'neutral'), 'cheese', false, 'Can ve peynir, işaret olumsuz'), 'Can', 'Can doesn’t like cheese.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>`,
    note: 'Beklenen hata: “He doesn’t likes.” Doesn’t gelince fiildeki -s düşer; bugün soruda da aynı şey olacak. Sonra öğrenciye kendisi için iki cümle söylet: “I like… I don’t like…”',
  }),
  slide({
    sec: 0, min: 2, title: '“Mi” yerine başa Do ya da Does', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Sen çay içer <span class="suf">misin</span>?</span>${reveal('', Q('Do', 'you', 'drink', 'tea'), { cls: 'solo' })}<span class="hint">Türkçede “mi” sonda, İngilizcede <b lang="en">do</b> en başta.</span>
      <span class="tr-s">Onlar yemek pişirir <span class="suf">mi</span>?</span>${reveal('', Q('Do', 'they', 'cook'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">O (Can) futbol oynar <span class="suf">mı</span>?</span>${reveal('', Q('Does', 'he', 'play', 'football'), { cls: 'solo' })}<span class="hint"><b lang="en">He, she, it</b> ile <b lang="en">does</b>. Fiilde artık <b lang="en">-s</b> yok.</span>
      <span class="tr-s">O (Elif) yüzer <span class="suf">mi</span>?</span>${reveal('', Q('Does', 'she', 'swim'), { cls: 'solo' })}<span class="hint"></span>
    </div>`,
    note: 'Dersin ana fikri. Do ve does’un tek başına anlamı yoktur; cümleyi soru yapar. Drink = içmek, burada ver. Beklenen hata: “Does he plays?” Kalemle -s’yi fiilden alıp does’un üstüne taşı.',
  }),
  slide({
    sec: 0, min: 2, title: 'Cümleyi soruya çevir', lead: 'Cümleyi oku, sorusunu söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['You like fish.', ['Do', 'you', 'like', 'fish']], ['He plays the guitar.', ['Does', 'he', 'play', 'the guitar']], ['They watch TV every evening.', ['Do', 'they', 'watch', 'TV every evening']], ['She gets up at six o’clock.', ['Does', 'she', 'get up', 'at six o’clock']], ['It drinks milk.', ['Does', 'it', 'drink', 'milk']],
    ].map(([a, b]) => reveal(en(a), Q(...b))).join('')}</div>`,
    note: 'Her cümlede iki soru sor: Özne kim? Do mu, does mu? Sonra fiili yalın söylet. Plays, gets, drinks soruda play, get, drink olur. Beşte dört doğruysa devam et.',
  }),
  slide({
    sec: 0, min: 2, title: 'Kısa cevap ver', lead: `Resme bak. Cevapta fiili değil, ${en('do / does')} kelimesini tekrar et.`,
    body: `<div class="qs" style="--n:4;font-size:.84em">${[
      [habit(c('murat', 'neutral'), 'coffee', false, 'Murat ve kahve, işaret olumsuz'), 'Does he drink coffee?', 'No, he doesn’t.', ['Yes, he does.', 'No, he doesn’t.', 'No, he isn’t.']],
      [habit(nameTag('Elif'), 'swim', true, 'Elif ve yüzme, işaret olumlu'), 'Does she swim?', 'Yes, she does.', ['Yes, she does.', 'Yes, she is.', 'No, she doesn’t.']],
      [habit(oldMan(), 'chess', true, 'Halil ve satranç, işaret olumlu'), 'Does he play chess?', 'Yes, he does.', ['No, he doesn’t.', 'Yes, he plays.', 'Yes, he does.']],
      [pairAt(cast.ali, marco, 'cook', 11, 'Yemek pişiren iki aşçı'), 'Do they cook?', 'Yes, they do.', ['Yes, they are.', 'Yes, they do.', 'No, they don’t.']],
    ].map(([art, q, ok, opts]) => `<div class="pq">${art}${choice({ before: q + '<br>', ok, opts })}</div>`).join('')}</div>`,
    note: 'Türkçede “İçer misin? İçerim.” denir, fiil tekrarlanır. İngilizcede fiil değil do/does tekrarlanır: “Yes, I do.” Beklenen hata: “Yes, I drink.” Her soruyu öğrenciye de sor: “Do you drink coffee?”',
  }),
  slide({
    sec: 0, min: 1, title: 'Durum mu, hareket mi?', lead: `Durum ve sıfat: ${en('am / is / are')}. Hareket: ${en('do / does')}.`,
    body: `<div class="qs" style="--n:3">${[
      ['you tired?', 'Are', ['Are', 'Do'], 'Yorgun musun?'], ['you drink tea?', 'Do', ['Are', 'Do'], 'Çay içer misin?'], ['he a driver?', 'Is', ['Does', 'Is'], 'O bir şoför mü?'],
      ['she read books?', 'Does', ['Does', 'Is'], 'O kitap okur mu?'], ['they hungry?', 'Are', ['Do', 'Are'], 'Onlar aç mı?'], ['they study English?', 'Do', ['Do', 'Are'], 'Onlar İngilizce çalışır mı?'],
    ].map(([a, ok, opts, tr]) => choice({ after: a, ok, opts, tr })).join('')}</div>`,
    note: 'Türkçede ikisi de “mi” ile sorulur, bu yüzden karışır. Beklenen hata: “Are you drink tea?” Yöntem: Cümlede fiil var mı? Varsa do/does. Altıda beş doğruysa kelime bölümüne geç.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Sabah alışkanlıkları', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards tall" style="--n:5">${[['take a shower', 'take a <b>show</b>er', 'duş almak'], ['brush my teeth', 'brush my teeth', 'dişlerimi fırçalamak'], ['exercise', '<b>ex</b>ercise', 'spor yapmak'], ['walk', 'walk', 'yürümek'], ['take the bus', 'take the bus', 'otobüse binmek']]
      .map(([k, word, tr]) => wordCard({ art: act(k), word, tr })).join('')}</div>
      <div class="tip"><p>${en('<b>I take the bus to work.</b>')} ve ${en('<b>I go to work by bus.</b>')} aynı şeyi anlatır.</p></div>`,
    note: 'Take tek başına “almak”tır; duş ve otobüsle kalıp olur. My kişiye göre değişir: he brushes his teeth. Her kelimeyi soruyla kullan: “Do you exercise?” Walk’taki l okunmaz.',
  }),
  slide({
    sec: 1, min: 2, title: 'Altı kelime daha', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:6">${[
      [clock(6, { sky: 'rise' }), '<b>ear</b>ly', 'erken'], [clock(12, { sky: 'moon' }), 'late', 'geç'], [act('clean'), 'clean', 'temizlemek'], [act('call'), 'call', 'telefonla aramak'], [act('help'), 'help', 'yardım etmek'], [act('use'), 'use', 'kullanmak'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>
      <div class="tip"><p>${en('<b>I am late.</b>')} geç kaldım, ${en('<b>I get up late.</b>')} geç kalkarım. ${en('<b>at night</b>')} geceleyin.</p></div>`,
    note: 'Early ve late cümlenin sonuna gelir: “I get up early.” Call birini aramaktır: “I call my mother.” Use bir eşyayla kullanılır: “I use a computer.” Her kelimeyi “Do you…?” ile sor.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resme uygun kelimeyi bul', lead: 'Önce resme, sonra kelimeye dokun.',
    body: match([['clean', 'yerleri süpüren biri'], ['exercise', 'halter kaldıran biri'], ['call', 'telefonla konuşan biri'], ['help', 'birlikte kutu taşıyan iki kişi'], ['use', 'bilgisayar kullanan bir el'], ['walk', 'yürüyen biri']].map(([w, tr]) => ({ word: w, art: act(w), tr })), [2, 5, 0, 4, 1, 3]),
    note: 'Her çiftten sonra bir soru kurdur: “Do you clean every day?” Karşılıklı kısa cevap verin.',
  }),
  slide({
    sec: 1, min: 3, title: 'Önce mi, sonra mı?', lead: `Resimde soldaki iş önce yapılıyor. ${en('before')} önce, ${en('after')} sonra demektir.`,
    body: `<div class="qs" style="--n:4">${[
      [seq('breakfast', 'brush my teeth', 'Önce kahvaltı, sonra diş fırçalama'), 'I brush my teeth', 'breakfast.', 'after'], [seq('take a shower', 'breakfast', 'Önce duş, sonra kahvaltı'), 'I take a shower', 'breakfast.', 'before'],
      [seq('read', 'dinner', 'Önce okuma, sonra akşam yemeği'), 'We read', 'dinner.', 'before'], [seq('lunch', 'clean', 'Önce öğle yemeği, sonra temizlik'), 'They clean', 'lunch.', 'after'],
    ].map(([art, a, b, ok]) => `<div class="pq">${art}${choice({ before: a, after: b, ok, opts: ['before', 'after'] })}</div>`).join('')}</div>`,
    note: 'Türkçede “kahvaltıdan sonra” denir, sonra kelimesi arkadadır. İngilizcede öndedir: after breakfast. Beklenen hata: “breakfast after”. Bitince sor: “Do you brush your teeth before breakfast?”',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Sence evet mi, hayır mı?', lead: 'Ali bir aşçı ve Can’ın ağabeyi. Soruyu oku, tahminini söyle. Sonra soruya dokun.',
    body: `<div class="pics">${[
      [act('cook', 'Yemek pişiren bir adam'), 'Does Ali cook at home?', 'Ali evde yemek pişirir mi?'], [clock(6, { sky: 'rise', label: 'Güneş doğarken saat altı' }), 'Does he get up early?', 'Erken kalkar mı?'],
      [icon('coffee', 'Bir fincan kahve'), 'Does he drink coffee?', 'Kahve içer mi?'], [icon('bus', 'Bir otobüs'), 'Does Can take the bus?', 'Can otobüse biner mi?'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="en">${q}</b>`, a, { lang: 'tr' })).join('')}</div>`,
    note: 'Dokununca sorunun Türkçesi açılır, cevabı metinde bulacak. Tahminini kısa cevapla söylesin: “Yes, he does.” Tahminleri kalemle resmin altına yaz, okuduktan sonra karşılaştırın.',
  }),
  slide({
    sec: 2, min: 5, title: en('Does Ali cook at home?'), titleLang: 'en', lead: 'Okuldan sonra Kenji soruyor, Can cevap veriyor. Önce dinle, sonra sesli oku.',
    body: `<div class="read" style="font-size:.82em">${passage(text)}
    <div class="gloss" style="font-size:1em">${act('take the bus', 'Durakta otobüse binen biri')}<p><b lang="en">at night</b> geceleyin</p><p><b lang="en">after school</b> okuldan sonra</p></div></div>`,
    note: 'Birinci okuma: sen Kenji ol, öğrenci takip etsin. İkinci okumada öğrenci Can’ı okusun, sonra yer değiştirin. Son satırı sor: Can neden bugün yürüyor? Otobüsü kaçırdı. Beklenen okuma hatası: does’u “do-es” diye okumak.',
  }),
  slide({
    sec: 2, min: 3, title: 'Soruyu cevapla', lead: 'Cevabı metinde bul ve doğru kısa cevabı seç.',
    body: `<div style="font-size:.88em">${withText(text, `<div class="qs" style="--n:2">${[
      ['Does Ali get up early?', 'Yes, he does.', ['Yes, he does.', 'Yes, he is.']], ['Does Ali take the bus to work?', 'No, he doesn’t.', ['Yes, he does.', 'No, he doesn’t.']],
      ['Do Can and Zeynep cook eggs?', 'Yes, they do.', ['Yes, he does.', 'Yes, they do.']], ['Is Ali a teacher?', 'No, he isn’t.', ['No, he isn’t.', 'No, he doesn’t.']],
    ].map(([q, ok, opts]) => choice({ before: q + '<br>', ok, opts })).join('')}</div>`)}</div>`,
    note: 'Öğrenci cevabın geçtiği yeri kalemle çizsin. Üçüncü soruda iki kişi var: they. Son soru is ile başlar, cevabı da is ile olur. Sonra tam cümle iste: “He walks to work.”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Karşılıklı soru sorun', lead: 'Bir kez bakarak, bir kez fiiller gizliyken sor. Cevaptan sonra bir cümle daha ekle.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.45em">${[Q('Do', 'you', 'get up', 'early'), Q('Do', 'you', 'walk', 'to work'), Q('Do', 'you', 'exercise', 'in the morning'), Q('Do', 'you', 'call', 'your friends at night'), sent([['v', 'Are'], ['s', 'you'], ['c', 'tired in the evening']], { end: '?' })].join('')}</div>
      <div class="bank" lang="en">${['Yes, I do.', 'No, I don’t.', 'Yes, I am.', 'No, I’m not.'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce sen sor, öğrenci cevaplasın; sonra o sana sorsun. Ek cümle örneği: “No, I don’t. I take the bus.” Son soru are ile başlar, cevabı da “I am” olur. Hataları turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Onlar hakkında sor ve cevapla', lead: `Resme bak. ${en('Does')} ile sor, işarete göre kısa cevap ver, sonra dokun.`,
    body: `<div class="pics">${[
      [habit(c('ali', 'neutral'), 'walk', true, 'Ali ve yürümek, işaret olumlu'), 'Ali: işe yürümek', 'Does he walk to work?<br>Yes, he does.'], [habit(nameTag('Zeynep'), 'help', true, 'Zeynep ve yardım etmek, işaret olumlu'), 'Zeynep: yardım etmek', 'Does she help?<br>Yes, she does.'],
      [habit(c('kerem', 'neutral'), 'bed', false, 'Kerem ve yatak, işaret olumsuz'), 'Kerem: erken yatmak', 'Does he go to bed early?<br>No, he doesn’t.'], [habit(c('murat', 'neutral'), 'tea', true, 'Murat ve çay, işaret olumlu'), 'Murat: çay içmek', 'Does he drink tea?<br>Yes, he does.'],
    ].map(([art, q, a]) => reveal(`${art}<b lang="tr">${q}</b>`, a)).join('')}</div>`,
    note: 'Hayır cevabından sonra doğrusunu da söylet: “He goes to bed late.” Bitince öğrenci kendi ailesinden birini anlatsın; sen “Does your brother…?” diye üç soru sor.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Soruyu kur', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Sen erken kalkar mısın?', words: [['v', 'get'], ['c', 'early'], ['s', 'you'], ['v', 'Do'], ['v', 'up']], accept: 'Do you get up early' },
      { tr: 'O (Elif) otobüse biner mi?', words: [['c', 'bus'], ['s', 'she'], ['v', 'take'], ['c', 'the'], ['v', 'Does']], accept: 'Does she take the bus' },
      { tr: 'Onlar her gün spor yapar mı?', words: [['c', 'every'], ['v', 'Do'], ['v', 'exercise'], ['c', 'day'], ['s', 'they']], accept: 'Do they exercise every day' },
      { tr: 'Kerem bugün yorgun mu?', words: [['c', 'tired'], ['s', 'Kerem'], ['c', 'today'], ['v', 'Is']], accept: 'Is Kerem tired today' },
    ].map(order).join('')}</div>`,
    note: 'Her soru bitince öğrenci sesli okusun, sen kısa cevap ver. Do/does + özne + fiil sırasını renklerden göster: pembe, mavi, pembe. Son soruda hareket yok, bu yüzden is.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['Does he walks to school?', 'Does he <u>walk</u> to school?'], ['Are you drink tea?', '<u>Do</u> you drink tea?'], ['Do she call her mother?', '<u>Does</u> she call her mother?'], ['Do you tired?', '<u>Are</u> you tired?'], ['Do you like fish? Yes, I like.', 'Do you like fish? Yes, I <u>do</u>.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İkinci ve dördüncü cümle birbirinin tersidir: drink bir fiil, tired bir sıfat. İlk hatada -s iki kez kullanılmış: does zaten onu taşıyor.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Sen erken kalkar mısın?', 'Do you get up early?'], ['O (Can) bilgisayar kullanır mı?', 'Does he use a computer?'], ['Onlar geç mi yatar?', 'Do they go to bed late?'], ['Sen aç mısın?', 'Are you hungry?'], ['Elif işe yürümez.', 'Elif doesn’t walk to work.']]
      .map(([a, b]) => `<li style="grid-template-columns:14em 1fr auto"><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Soru işaretini unutmasın. Dördüncü cümlede hareket yok: are. Son cümle geçen dersin olumsuzudur: doesn’t + yalın fiil.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
