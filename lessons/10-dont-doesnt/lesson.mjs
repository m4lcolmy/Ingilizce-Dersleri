import { man, nameTag } from '../../src/lib/art.mjs';
import { food, taste, tasteBoth, likeCard, doing } from '../../src/lib/art/yiyecekler.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['do', 'not', "don't", "doesn't", 'likes', 'eats', 'drinks', 'cooks', 'comes', 'goes', 'wants', 'loves', 'plays', 'rides', 'sings', 'reads', 'studies', 'works', 'swims', 'sleeps', 'watches', 'books', 'students', 'Saturdays', 'Sundays'],
  vocabulary: ['like', 'bread', 'cheese', 'milk', 'tea', 'coffee', 'water', 'rice', 'meat', 'fish', 'chicken', 'soup', 'salad'],
  support: ['sugar', 'want', 'for', 'juice', 'drink'],
  names: ['Kenji', 'Ayşe', 'Pamuk', 'Zeynep'],
};

export const distractors = [];

const kenji = { skin: 'a', hair: 'quiff', hairColor: '#17131f', shirt: '#d61f5c' };
const fig = { ...cast.murat, outfit: '' };
const D = (s, n, v, o, opt) => sent([['s', s], ['n', n], ['v', v], ...(o ? [['c', o]] : [])], opt);

export const text = [
  'Kenji is from Japan. He <mark>likes</mark> fish and rice. Today he has dinner with Can and his family.',
  'Ali is a chef, but he doesn’t cook at home. His mother, Ayşe, cooks. Today they have soup, chicken, salad and cheese.',
  'Can doesn’t eat the cheese. He doesn’t like it. Kenji is hungry, but he doesn’t eat.',
  '“You don’t like our dinner!” “I like it, Can. But your mother isn’t here.”',
  'Ayşe comes with fish and rice. “These are <mark>for</mark> you, Kenji!” Kenji is very happy. They eat and drink tea. Kenji doesn’t <mark>want</mark> sugar.',
];

export const meta = {
  title: 'Don’t, Doesn’t',
  goals: ['Yapmadığım ve sevmediğim şeyleri söylerim.', `${en('Don’t')} ile ${en('doesn’t')} arasında doğru seçim yaparım.`, '12 yiyecek ve içecek adını öğrenirim.'],
  next: 'Do ve Does ile soru: “Çay içer misin?”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Don’t, doesn’t'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${D('I', 'don’t', 'like', 'coffee', { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${taste(cast.murat, 'coffee', false, 'Murat kahve sevmiyor')}`,
    note: 'Resmi göster: Murat ve üstü çizili kalp. “I like tea. I don’t like coffee.” Kendi gerçek tercihini de söyle. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Ne yapıyor?', lead: 'Geçen iki dersten. Cümleyi söyle, sonra resme dokun.',
    body: `<div class="pics">${[
      [doing('football', cast.can, 'Topa vuran bir öğrenci'), 'Can', 'Can plays football.'], [doing('guitar', fig, 'Gitar çalan bir öğretmen'), 'Murat', 'Murat plays the guitar.'],
      [doing('bike', cast.can, 'Bisiklete binen bir öğrenci'), 'Can', 'Can rides a bike.'], [doing('cook', cast.ali, 'Yemek pişiren bir aşçı'), 'Ali', 'Ali cooks.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>`,
    note: 'Aynı cümleyi I ile de iste: “I play football.” -s harfinin nereye geldiğine dikkat çek; bugün o harf yer değiştirecek. Beklenen hata: “Can play football.”',
  }),
  slide({
    sec: 0, min: 2, title: 'Türkçede fiilin içinde, İngilizcede fiilden önce', lead: 'Pembe eke bak. İngilizcesini tahmin et, sonra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Ben kahve sev<span class="suf">mi</span>yorum.</span>${reveal('', D('I', 'don’t', 'like', 'coffee'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Biz et ye<span class="suf">mi</span>yoruz.</span>${reveal('', D('We', 'don’t', 'eat', 'meat'), { cls: 'solo' })}<span class="hint"><b lang="en">don’t</b> = <b lang="en">do not</b></span>
      <span class="tr-s">Sen süt iç<span class="suf">mi</span>yorsun.</span>${reveal('', D('You', 'don’t', 'drink', 'milk'), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Onlar çorba iste<span class="suf">mi</span>yor.</span>${reveal('', D('They', 'don’t', 'want', 'soup'), { cls: 'solo' })}<span class="hint">Fiil değişmez, önüne <b lang="en">don’t</b> gelir.</span>
    </div>`,
    note: 'Fikir: “-mi-” eki ayrı bir kelime olur ve fiilin önüne geçer. Kalemle “mi” ile “don’t”u birleştir. Sık hata: “I not like coffee.” Yeni kelimelerin anlamı Türkçe cümleden çıkar; kelime bölümünde ayrıntılı çalışılacak.',
  }),
  slide({
    sec: 0, min: 2, title: `${en('He, she, it')}: -s fiilden ayrılır`, lead: 'Cümleyi oku, olumsuzunu söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['He like<b style="color:var(--v)">s</b> tea.', 'He', 'like', 'tea'], ['She eat<b style="color:var(--v)">s</b> meat.', 'She', 'eat', 'meat'], ['Pamuk drink<b style="color:var(--v)">s</b> water.', 'Pamuk', 'drink', 'water'], ['He play<b style="color:var(--v)">s</b> chess.', 'He', 'play', 'chess'],
    ].map(([a, s, v, o]) => reveal(en(a), D(s, 'doesn’t', v, o))).join('')}</div>
      <div class="tip"><p>${en('<b>I, you, we, they</b>')}: ${en('<b style="color:var(--v)">don’t</b>')} &nbsp;&nbsp;&nbsp; ${en('<b>he, she, it</b>')}: ${en('<b style="color:var(--v)">doesn’t</b>')}</p></div>`,
    note: 'Bir cümlede tek -s olur: doesn’t onu aldı, fiil yalın kaldı. Beklenen hata: “He doesn’t likes tea.” Üç cümle üst üste doğruysa geç.',
  }),
  slide({
    sec: 0, min: 2, title: 'Fiil var mı, yok mu?', lead: 'Cümlede fiil varsa don’t ya da doesn’t. Fiil yoksa am, is, are ile not.',
    body: `<div class="qs" style="--n:3">${[
      ['I', 'tired.', 'am not', ['don’t', 'am not']], ['I', 'like cheese.', 'don’t', ['don’t', 'am not']], ['He', 'eat fish.', 'doesn’t', ['isn’t', 'doesn’t']],
      ['He', 'a student.', 'isn’t', ['isn’t', 'doesn’t']], ['They', 'hungry.', 'aren’t', ['don’t', 'aren’t']], ['They', 'want bread.', 'don’t', ['don’t', 'aren’t']],
    ].map(([a, b, ok, opts]) => choice({ before: a, after: b, ok, opts })).join('')}</div>`,
    note: 'Her cümlede önce “Fiil nerede?” diye sor. Tired, hungry, a student fiil değildir. Beklenen hata: “I am not like cheese.” Altıda beş doğruysa geç; değilse iki sütun açıp cümleleri kalemle ayır.',
  }),
  slide({
    sec: 0, min: 1, title: 'Seviyor mu, sevmiyor mu?', lead: 'Kırmızı kalp seviyor, üstü çizili kalp sevmiyor demektir.',
    body: `<div class="qs" style="--n:4">${[
      [taste(cast.can, 'cheese', false, 'Can peynir sevmiyor'), 'Can', 'cheese.', 'doesn’t like', ['likes', 'doesn’t like']], [taste(cast.ali, 'coffee', true, 'Ali kahve seviyor'), 'Ali', 'coffee.', 'likes', ['likes', 'doesn’t like']],
      [taste(cast.kerem, 'milk', false, 'Kerem süt sevmiyor'), 'Kerem', 'milk.', 'doesn’t like', ['don’t like', 'doesn’t like']], [taste(kenji, 'rice', true, 'Kenji pilav seviyor'), 'Kenji', 'rice.', 'likes', ['like', 'likes']],
    ].map(([art, a, b, ok, opts]) => `<div class="pq">${art}${choice({ before: a, after: b, ok, opts })}</div>`).join('')}</div>`,
    note: 'Her resimden sonra öğrenci kendini de söylesin: “I like coffee.” ya da “I don’t like coffee.”',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 4, title: 'Yiyecekler', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:4">${[
      ['bread', 'bread', 'ekmek'], ['cheese', 'cheese', 'peynir'], ['meat', 'meat', 'et'], ['fish', 'fish', 'balık'],
      ['chicken', '<b>chick</b>en', 'tavuk'], ['rice', 'rice', 'pirinç, pilav'], ['soup', 'soup', 'çorba'], ['salad', '<b>sal</b>ad', 'salata'],
    ].map(([k, word, tr]) => wordCard({ art: food(k), word, tr })).join('')}</div>`,
    note: 'Her kelimeden sonra kısa cümle iste: “I like fish.” / “I don’t like fish.” Telaffuz: bread kısa “e” ile, soup uzun “u” ile okunur. Chicken hem canlı tavuk hem tavuk eti demektir.',
  }),
  slide({
    sec: 1, min: 2, title: `İçecekler ve ${en('like')}`, lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:5">${[
      [food('tea'), 'tea', 'çay'], [food('coffee'), '<b>cof</b>fee', 'kahve'], [food('milk'), 'milk', 'süt'], [food('water'), '<b>wa</b>ter', 'su'], [likeCard(), 'like', 'sevmek, beğenmek'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>
      <div class="two" style="gap:.6em"><div class="tip"><p>Genel konuşurken <b lang="en">a</b> ya da <b lang="en">the</b> yok: ${en('<b>I like tea.</b>')}</p></div><div class="tip"><p>${en('<b>tea with sugar</b>')} şekerli çay, ${en('<b>coffee with milk</b>')} sütlü kahve, ${en('<b>juice</b>')} meyve suyu</p></div></div>`,
    note: 'Drink = içmek (cümlelerde görüldü). Sor: çayını nasıl içiyorsun? “I drink tea with sugar.” / “I don’t want sugar.” “I like the tea” derse the’yı çıkart.',
  }),
  slide({
    sec: 1, min: 2, title: 'Resim ve kelime', lead: 'Önce resme, sonra adına dokun.',
    body: match(['meat', 'soup', 'rice', 'cheese', 'chicken', 'bread'].map((w) => ({ word: w, art: food(w), tr: { meat: 'et', soup: 'çorba', rice: 'pilav', cheese: 'peynir', chicken: 'tavuk', bread: 'ekmek' }[w] })), [4, 2, 5, 0, 3, 1]),
    note: 'Chicken ile cheese başta aynı “ç” sesiyle başlar; karışırsa art arda söylet. Eşleşen her kelimeyle bir olumsuz cümle iste.',
  }),
  slide({
    sec: 1, min: 2, title: 'İki cümle kur: seviyor, sevmiyor', lead: 'Üstteki yiyeceği seviyor, alttakini sevmiyor. Söyle, sonra dokun.',
    body: `<div class="pics">${[
      [tasteBoth(cast.murat, 'tea', 'coffee', 'Murat çay seviyor, kahve sevmiyor'), 'Murat', 'He likes tea.<br>He doesn’t like coffee.'], [tasteBoth(nameTag('She'), 'salad', 'meat', 'O (kadın) salata seviyor, et sevmiyor'), 'She', 'She likes salad.<br>She doesn’t like meat.'],
      [tasteBoth(nameTag('You'), 'water', 'milk', 'Sen su seviyorsun, süt sevmiyorsun'), 'You', 'You like water.<br>You don’t like milk.'], [tasteBoth(nameTag('They'), 'chicken', 'fish', 'Onlar tavuk seviyor, balık sevmiyor'), 'They', 'They like chicken.<br>They don’t like fish.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>`,
    note: 'İlk iki resimde likes / doesn’t like, son ikisinde like / don’t like. Hızlıysa iki cümleyi but ile bağlat: “He likes tea, but he doesn’t like coffee.”',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Akşam yemeği', lead: 'Kenji bu akşam Can’ın evinde. Resimlere bak, bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [man({ ...kenji, mood: 'happy' }, 'Japon bir öğrenci'), 'Kenji', 'Kenji is from Japan.'], [taste(kenji, 'fish', true, 'Kenji balık seviyor'), 'Kenji', 'Kenji likes fish.'],
      [man({ ...cast.ali, mood: 'happy' }, 'Bir aşçı'), 'Ali', 'Ali is a chef.'], [food('soup', 'Bir kâse çorba'), '', 'This is soup.'],
    ].map(([art, n, a]) => reveal(`${art}${n ? `<b lang="en">${n}</b>` : '<b>Yemekte ne var?</b>'}`, a)).join('')}</div>`,
    note: 'Sonra sor: “Sence yemeği kim yapıyor: Ali mi, Ayşe mi?” Cevabı söyleme, metinde bulsun. Ayşe; Can, Ali ve Zeynep’in annesidir.',
  }),
  slide({
    sec: 2, min: 5, title: en('Kenji doesn’t eat'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read" style="font-size:.88em">${passage(text)}
    <div class="gloss">${food('rice', 'Bir kâse pilav')}<p><b lang="en">like</b> sevmek</p><p><b lang="en">want</b> istemek</p><p><b lang="en">for</b> için</p></div></div>`,
    note: 'Birinci okumada üçüncü paragrafta dur ve sor: “Kenji neden yemiyor?” Tahmin alıp devam et. Cevap dördüncü paragrafta: Ayşe’yi bekliyor. Dördüncü paragrafta önce Can, sonra Kenji konuşur.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Ali cooks today.', ok: false, fix: 'Ali doesn’t cook today.' }, { s: 'Can likes cheese.', ok: false, fix: 'Can doesn’t like cheese.' }, { s: 'Kenji likes fish.', ok: true },
      { s: 'The rice is for Can.', ok: false, fix: 'The rice is for Kenji.' }, { s: 'Kenji isn’t happy.', ok: false, fix: 'Kenji is very happy.' }, { s: 'Kenji doesn’t want sugar.', ok: true },
    ].map(trueFalse).join('')}</div>`),
    note: 'Öğrenci cevabın yerini kalemle işaretlesin. İlk düzeltmeden sonra sor: “Yemeği kim yapıyor?” (Ayşe cooks.) Yanlış cümleleri tam cümleyle düzelttir.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Kendini anlat: Ne yersin, ne içmezsin?', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.28em">${[
        [['s', 'I'], ['v', 'like'], ['c', '<span class="blank"></span>']], [['s', 'I'], ['n', 'don’t'], ['v', 'like'], ['c', '<span class="blank"></span>']],
        [['s', 'I'], ['v', 'drink'], ['c', '<span class="blank"></span> in the morning']], [['s', 'I'], ['n', 'don’t'], ['v', 'eat'], ['c', '<span class="blank"></span> for breakfast']],
        [['s', 'My friend'], ['n', 'doesn’t'], ['v', 'like'], ['c', '<span class="blank"></span>']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['bread', 'cheese', 'meat', 'fish', 'chicken', 'rice', 'soup', 'salad', 'tea', 'coffee', 'water', 'juice'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce sen örnek ver: “I drink tea in the morning. I don’t eat soup for breakfast.” Son satırda arkadaş yerine anne, baba ya da kardeş de olur. İkinci turda doesn’t yerine don’t derse yalnızca “he, she?” diye sor.',
  }),
  slide({
    sec: 3, min: 5, title: 'Ben de mi, ben değil mi?', lead: 'Öğretmen cümleyi okur. Sen kendin için doğru olanı söyle, sonra iki cevabı da gör.',
    body: `<div class="stack">${[
      ['I like fish.', 'I like fish, too. / I don’t like fish.'], ['I drink coffee.', 'I drink coffee, too. / I don’t drink coffee.'], ['I am hungry today.', 'I am hungry, too. / I am not hungry.'],
      ['I play chess.', 'I play chess, too. / I don’t play chess.'], ['I read every day.', 'I read every day, too. / I don’t read every day.'], ['My father likes coffee.', 'My father likes coffee, too. / My father doesn’t like coffee.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Gerçek bir sohbettir; kalıp cevap değil, öğrencinin kendi gerçeği aranır. Üçüncü cümlede fiil yok: “I don’t hungry” derse düzelt. Bitince sıra değişsin: öğrenci söylesin, sen cevap ver.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Ben balık sevmiyorum.', words: [['v', 'like'], ['s', 'I'], ['c', 'fish'], ['n', 'don’t']], accept: 'I don’t like fish' },
      { tr: 'Can peynir yemiyor.', words: [['c', 'cheese'], ['n', 'doesn’t'], ['v', 'eat'], ['s', 'Can']], accept: 'Can doesn’t eat cheese' },
      { tr: 'Biz sabahları kahve içmiyoruz.', words: [['v', 'drink'], ['c', 'morning'], ['c', 'the'], ['s', 'we'], ['c', 'coffee'], ['c', 'in'], ['n', 'don’t']], accept: ['we don’t drink coffee in the morning', 'in the morning we don’t drink coffee'] },
      { tr: 'Babam şekerli çay istemiyor.', words: [['c', 'sugar'], ['s', 'father'], ['v', 'want'], ['s', 'my'], ['c', 'with'], ['c', 'tea'], ['n', 'doesn’t']], accept: 'my father doesn’t want tea with sugar' },
    ].map(order).join('')}</div>`,
    note: 'Sıra: kim + don’t/doesn’t + fiil + ne. Son cümlede “şekerli” Türkçede çaydan önce, İngilizcede sonra gelir. Biten cümleyi sesli okut.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack">${[
      ['I not like meat.', 'I <u>don’t</u> like meat.'], ['He doesn’t likes tea.', 'He doesn’t <u>like</u> tea.'], ['I am not like milk.', 'I <u>don’t</u> like milk.'], ['My sister don’t eat soup.', 'My sister <u>doesn’t</u> eat soup.'], ['We don’t hungry.', 'We <u>aren’t</u> hungry.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Üçüncü ve beşinci cümleler birbirinin tersidir: birinde fiil var, öbüründe yok. My sister = she, bu yüzden doesn’t.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Ben et yemiyorum.', 'I don’t eat meat.'], ['Kerem süt sevmiyor.', 'Kerem doesn’t like milk.'], ['Onlar çorba istemiyor.', 'They don’t want soup.'], ['Biz pazar günleri çalışmıyoruz.', 'We don’t work on Sundays.'], ['Annem bugün yorgun değil.', 'My mother isn’t tired today.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Do not / does not biçimleri de doğrudur. Son cümlede fiil yok: isn’t. Kesme işareti unutulursa göster: don’t, doesn’t.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
