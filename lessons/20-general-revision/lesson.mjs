import { man } from '../../src/lib/art.mjs';
import { people, kin, scene, doing } from '../../src/lib/art/insanlar.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';

export const words = {
  grammar: ['works', 'work', 'gets', 'goes', 'lives', 'drives', 'sleeps', 'studies', 'speaks', 'helps', 'asks', 'reads', 'likes', 'eats', 'brothers', 'sisters', 'bedrooms', 'books', 'tomatoes', 'eggs', 'eyes', 'names', 'questions', 'banks', 'hotels', 'sundays', 'working', 'sleeping', 'playing', 'running', 'swimming', 'drawing', 'reading', 'writing', 'sitting', 'standing', 'studying', 'wearing', 'waiting', 'raining', 'driving', 'doing', 'cooking', 'learning', 'walks', 'draws', 'asking', 'talking', 'rains', 'plays'],
  vocabulary: ['friend', 'family', 'job', 'live', 'speak', 'understand', 'usually', 'weekend', 'weather', 'holiday', 'strong', 'favourite', 'learn', 'story'],
  support: ['goodbye', 'about', 'ready'],
  names: ['İstanbul', 'Ankara', 'Antalya', 'Can', 'Ali', 'Zeynep', 'Ayşe', 'Orhan', 'Murat', 'Kerem', 'Elif', 'Anna', 'Germany'],
};
export const distractors = [];

const c = (who, mood, label) => man({ ...people[who], mood }, label);
const Q = (parts) => sent(parts, { end: '?' });

const text = [
  'My name is Can. I am a student. I live in a flat in İstanbul with my family. My father is a driver and my mother is a teacher. I have a brother and a sister.',
  'I usually get up at eight and study in the morning. My brother Ali gets up early because he works in a restaurant. At the weekend I play football and ride my bike. My sister Zeynep can sing very well.',
  'Today is different. We are on <mark>holiday</mark> in Antalya and the <mark>weather</mark> is sunny. Ali is swimming and Zeynep is drawing. I am sitting on the beach and writing this story.',
  'A man is standing next to me. “Excuse me, do you speak English?” he asks. “Is there a pharmacy near here?” I <mark>understand</mark> every question! “Yes, there is. It is opposite the bank.”',
];

export const meta = {
  title: 'My Family, My Job, My Day',
  goals: ['19 dersin yapılarını karışık cümlelerde doğru seçerim.', `Kendimi, ailemi, işimi ve günümü iki dakika anlatırım.`, 'Bana sorulan sorulara tam cümleyle cevap veririm.'],
  next: 'Her gün beş dakika İngilizce oku ve gününü üç cümleyle sesli anlat.',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('I can talk about my day'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${sent([['s', 'I'], ['v', 'can talk'], ['c', 'about my family']], { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${c('murat', 'happy', 'Öğretmen Murat')}`,
    note: 'Dersi İngilizce aç: “Hello! How are you today? Is it sunny? Are you ready?” Bugün yeni gramer yok; dersin yarısı öğrencinin konuşmasıdır.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Genellikle ne yapar, şimdi ne yapıyor?', lead: 'Son iki dersten. İki cümle söyle, sonra resme dokun.',
    body: `<div class="pics">${[
      ['guitar', 'Gitar çalan Murat', 'Akşamları kitap okur', 'He usually reads in the evening.<br>Now he is playing the guitar.'], ['run', 'Koşan aşçı Ali', 'İşe yürür', 'He usually walks to work.<br>Now he is running.'],
      ['sleep', 'Yatakta uyuyan Kerem', 'Otobüs kullanır', 'He usually drives a bus.<br>Now he is sleeping.'], ['', 'Futbol oynayan Can', 'Ders çalışır', 'He usually studies.<br>Now he is playing football.'],
    ].map(([k, l, tr, a]) => reveal(`${k ? doing(k, l) : scene('football', l)}<span lang="tr"><b>Genellikle</b><br>${tr}</span>`, a)).join('')}</div>`,
    note: 'Usually ile fiile -s, now ile is + -ing gelir. “He is usually reads” derse iki fiili ayrı ayrı sor. Öğrenci sonra kendisi için söylesin: “I usually ... Now I am ...”',
  }),
  slide({
    sec: 0, min: 2, title: 'Tek kitap, beş yapı', lead: 'Altı çizili eke ve kelimeye bak. İngilizcesini söyle, sonra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">Bir kitabım <u>var</u>.</span>${reveal('', sent([['s', 'I'], ['v', 'have'], ['c', 'a book']]), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Masada bir kitap <u>var</u>.</span>${reveal('', sent([['s', 'There'], ['v', 'is'], ['c', 'a book on the table']]), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Her gün kitap oku<u>rum</u>.</span>${reveal('', sent([['s', 'I'], ['v', 'read'], ['c', 'a book every day']]), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Şimdi kitap oku<u>yorum</u>.</span>${reveal('', sent([['s', 'I'], ['v', 'am reading'], ['c', 'a book now']]), { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">Bu kitabı oku<u>yabilirim</u>.</span>${reveal('', sent([['s', 'I'], ['v', 'can read'], ['c', 'this book']]), { cls: 'solo' })}<span class="hint"></span>
    </div>`,
    note: 'İlk iki satırda Türkçe aynı “var”ı kullanır: sahiplik have, bir yerde bulunma there is. Her satırı olumsuz da söylet: “I don’t have a book. There isn’t a book...” Takıldığı satırı not al, yazma bölümünde o yapıya dön.',
  }),
  slide({
    sec: 0, min: 3, title: 'Hangisi doğru?', lead: 'Cümledeki ipucunu bul: kişi kim, zaman ne, soru mu?',
    body: `<div class="qs" style="--n:3">${[
      ['Ali', 'in a restaurant.', 'works', ['work', 'works', 'working']], ['Zeynep', 'a picture now.', 'is drawing', ['draws', 'draw', 'is drawing']], ['', 'there a pharmacy near here?', 'Is', ['Is', 'Are', 'Do']],
      ['Murat', 'like coffee.', 'doesn’t', ['don’t', 'isn’t', 'doesn’t']], ['We don’t have', 'eggs.', 'any', ['some', 'any', 'a']], ['Kerem can', 'a bus.', 'drive', ['drive', 'drives', 'driving']],
    ].map(([before, after, ok, opts]) => choice({ before, after, ok, opts })).join('')}</div>`,
    note: 'Her cevaptan sonra “Neden?” diye sor: she / he → -s; now → -ing; can’den sonra yalın fiil. Altıda beş doğruysa ilerle. Yanlış yaptığı yapı için ikinci bir örnek kurdur.',
  }),
  slide({
    sec: 0, min: 2, title: 'Cümleyi soruya çevir', lead: 'Fiile bak: soru neyle başlar? Söyle, sonra dokun.',
    body: `<div class="stack" style="font-size:1.05em">${[
      ['You live in Ankara.', [['v', 'Do'], ['s', 'you'], ['v', 'live'], ['c', 'in Ankara']]], ['Kerem sleeps late.', [['v', 'Does'], ['s', 'Kerem'], ['v', 'sleep'], ['c', 'late']]], ['Zeynep can sing.', [['v', 'Can'], ['s', 'Zeynep'], ['v', 'sing']]],
      ['There is a bank here.', [['v', 'Is'], ['s', 'there'], ['c', 'a bank here']]], ['They are waiting now.', [['v', 'Are'], ['s', 'they'], ['v', 'waiting'], ['c', 'now']]],
    ].map(([a, b]) => reveal(en(a), Q(b))).join('')}</div>`,
    note: 'Am/is/are, can ve there is öne geçer; öbür fiiller do / does ister. Does gelince sleeps’in -s’i düşer. Ardından her soruya kısa cevap iste.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 2, title: 'Son üç kelime', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:4">${[
      [scene('favourite'), '<b>fa</b>vourite', 'en sevilen'], [scene('learn'), 'learn', 'öğrenmek'], [scene('story'), '<b>sto</b>ry', 'hikâye'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}
      <div class="tip"><p>${en('<b>about</b>')} hakkında</p><p>${en('<b>ready</b>')} hazır</p><p>${en('<b>goodbye</b>')} hoşça kal</p></div></div>
      <div class="stack" style="font-size:1.05em">${[['En sevdiğim gün pazar.', 'My favourite day is Sunday.'], ['Murat’la İngilizce öğreniyorum.', 'I am learning English with Murat.']].map(([a, b]) => reveal(a, b)).join('')}</div>`,
    note: 'Favourite’tan önce my, your gibi bir sahiplik kelimesi gelir: “my favourite day”. Öğrenci en sevdiği günü, yemeği ve kitabı söylesin.',
  }),
  slide({
    sec: 1, min: 2, title: 'Gruba uymayanı seç', lead: 'Dört kelimeden üçü aynı gruptandır.',
    body: `<div class="qs" style="--n:3">${[
      ['Aile', 'oven', ['mother', 'husband', 'oven', 'son']], ['Ev', 'train', ['sofa', 'train', 'mirror', 'fridge']], ['Şehir', 'onion', ['library', 'hospital', 'station', 'onion']],
      ['Yiyecek', 'coat', ['coat', 'rice', 'chicken', 'butter']], ['Yüz', 'key', ['nose', 'eye', 'key', 'beard']], ['Hava', 'boss', ['sunny', 'boss', 'cold', 'hot']],
    ].map(([g, ok, opts]) => choice({ before: `<span lang="tr">${g}:</span>`, ok, opts })).join('')}</div>`,
    note: 'Her soruda önce dört kelimenin de anlamını sor, sonra seçtir. Uymayan kelimeyle bir cümle kurdur: “The oven is in the kitchen.”',
  }),
  slide({
    sec: 1, min: 2, title: 'Hangi fiil, hangi kelimeyle?', lead: 'Önce fiile, sonra yanına gelen kelimeye dokun.',
    body: match([['play', 'the piano'], ['ride', 'a bike'], ['brush', 'my teeth'], ['take', 'a shower'], ['wear', 'a suit'], ['speak', 'English']].map(([a, b]) => ({ word: b, art: `<span class="big-w" lang="en">${a}</span>` })), [3, 5, 0, 4, 2, 1]),
    note: 'Kelimeleri tek tek değil, birlikte öğretmek konuşmayı hızlandırır. Eşleşen her çiftle öğrenci kendisi için doğru bir cümle kursun: “I can’t play the piano.”',
  }),
  slide({
    sec: 1, min: 4, title: 'Dört konu: Üç kelime, bir cümle', lead: 'Her konu için üç kelime say, sonra kendi cümleni kur. Örnek için resme dokun.',
    body: `<div class="pics">${[
      [kin('family', 'Dört kişilik bir aile'), 'Aile', 'My brother is strong and he has a moustache.'], [scene('home', 'Bir ev'), 'Ev', 'There is a small garden behind my house.'], [scene('city', 'Eczane ve başka binalar'), 'Şehir', 'The pharmacy is next to the bank.'], [scene('food', 'Domates, süt ve ekmek'), 'Alışveriş', 'We need some milk and three tomatoes.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="tr">${n}</b>`, a)).join('')}</div>`,
    note: 'Her konuya bir dakika ver. Üç kelimeyi bulamazsa Türkçesini söyle, o İngilizcesini desin: abla, dede, koca / buzdolabı, ayna, dolap / hastane, müze, sokak / soğan, tuz, tereyağı. Cümlede farklı yapılar iste.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Can nerede?', lead: 'Resim için bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [scene('beach', 'Güneşli bir plaj'), 'Yer', 'It is a sunny beach.'], [scene('writing', 'Sandalyede oturup deftere yazan Can'), 'Can', 'He is sitting and writing.'], [scene('question', 'El kaldırıp soru soran bir adam'), 'Bir adam', 'He is asking a question.'], [scene('city', 'Ortasında bir eczane olan sokak'), 'Sokak', 'There is a pharmacy in this street.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="${n === 'Can' ? 'en' : 'tr'}">${n}</b>`, a)).join('')}</div>`,
    note: 'Sonra sor: “Adam Can’a ne soruyor olabilir? Can cevap verebilecek mi?” Cevabı söyleme.',
  }),
  slide({
    sec: 2, min: 5, title: en('My English story'), titleLang: 'en', lead: 'Önce dinle. Sonra her paragrafı sesli oku.',
    body: `<div class="read" style="font-size:.8em">${passage(text)}
    <div class="gloss">${scene('writing', 'Yazı yazan Can')}<p><b lang="en">on holiday</b> tatilde</p><p><b lang="en">weather</b> hava</p><p><b lang="en">understand</b> anlamak</p></div></div>`,
    note: 'Bu kez öğrenci metni kendi okusun; yalnız takıldığı yerde yardım et. İkinci paragraf geniş zaman, üçüncü paragraf şimdiki zamandır: fiilleri işaretletip nedenini sor.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: withText(text, `<div class="qs" style="--n:1;gap:.22em;font-size:.85em">${[
      { s: 'Can lives in a house.', ok: false, fix: 'He lives in a flat.' }, { s: 'Ali usually gets up early.', ok: true }, { s: 'Zeynep is swimming now.', ok: false, fix: 'She is drawing now.' }, { s: 'The pharmacy is opposite the bank.', ok: true },
    ].map(trueFalse).join('')}</div>`).replace('class="with-text"', 'class="with-text" style="grid-template-columns:1.6fr 1fr;font-size:.92em"'),
    note: 'Metin ekranda kalır: amaç hatırlamak değil, metinde bulmak. Bitince iki açık soru sor: “Where is Can today? Why does Ali get up early?” Beklenen: “He is in Antalya. Because he works in a restaurant.”',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 3, title: 'Hazırlık: Cümlelerini kur', lead: 'Boşluğa kendi bilgini koy. Önce bakarak, sonra fiiller gizliyken söyle.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.24em">${[
        [['s', 'I'], ['v', 'live'], ['c', 'in <span class="blank"></span> with <span class="blank"></span>']], [['s', 'I'], ['v', 'have'], ['c', '<span class="blank"></span>']], [['s', 'My <span class="blank"></span>'], ['v', 'works'], ['c', 'in <span class="blank"></span>']],
        [['s', 'I'], ['c', 'usually'], ['v', 'get up'], ['c', 'at <span class="blank"></span>']], [['c', 'At the weekend'], ['s', 'I'], ['c', '<span class="blank"></span>']], [['s', 'I'], ['v', 'can'], ['c', '<span class="blank"></span> but'], ['s', 'I'], ['v', 'can’t'], ['c', '<span class="blank"></span>']], [['c', 'Today'], ['s', 'I'], ['v', 'am'], ['c', '<span class="blank"></span>']],
      ].map((p) => sent(p)).join('')}</div></div>`,
    note: 'Bu slayt iki dakikalık konuşmanın iskeletidir. Kelime sorarsa ver, ama cümleyi öğrenci kursun. Çalışmıyorsa üçüncü satırda aileden birini anlatır.',
  }),
  slide({
    sec: 3, min: 4, title: 'İki dakika senin', lead: 'Altı konuda en az ikişer cümle söyle. Takılırsan sorulara dokun.',
    body: `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:.55em .7em;font-size:.95em">${[
      [man({ ...people.plain }, 'Kendini gösteren bir kişi'), 'Ben', 'Where are you from? Where do you live?'], [kin('family', 'Bir aile'), 'Ailem', 'Is your family big? What are their names?'], [scene('day', 'Saat, güneş ve ay'), 'Günüm', 'When do you get up? What do you eat?'],
      [scene('home', 'Bir ev'), 'Evim', 'Is there a balcony? What is in your room?'], [scene('football', 'Futbol oynayan biri'), 'Hafta sonum', 'What do you usually do? Can you swim?'], [scene('beach', 'Güneşli bir plaj'), 'Bugün', 'What are you wearing? Is it sunny?'],
    ].map(([art, n, q]) => reveal(`<span style="display:grid;grid-template-columns:6.2em 1fr;align-items:center;gap:.5em"><span style="height:4.3em">${art}</span><b lang="tr">${n}</b></span>`, q.replace('? ', '?<br>')).replace('class="rev "', 'class="rev" style="grid-template-columns:1fr 1.15fr"')).join('')}</div>`,
    note: 'Bölüm süresini başlat ve sözünü kesme; hataları not al. İş ya da okul “Günüm” içinde anlatılır: “I work in an office.” İlk konuşmadan sonra iki önemli hatayı düzelt, sonra süre kalırsa ikinci kez, sorulara bakmadan söylesin. Ölçüt: en az on iki anlaşılır cümle.',
  }),
  slide({
    sec: 3, min: 3, title: 'Şimdi soruları cevapla', lead: 'Tam cümleyle cevap ver. Örnek cevap için dokun.',
    body: `<div class="stack">${[
      ['What is your job? Do you like it?', 'I am a chef. Yes, I do.'], ['How often do you exercise?', 'I exercise twice a week.'], ['What is your favourite day?', 'My favourite day is Saturday.'], ['What can you cook?', 'I can cook rice and soup.'], ['What are you doing now?', 'I am talking to my teacher.'], ['Why do you learn English?', 'Because I want to speak with my friends.'],
    ].map(([a, b]) => reveal(en(`<b>${a}</b>`), b)).join('')}</div>`,
    note: 'Soruları karışık sırada sor, öğrenci ekrana değil sana baksın. Duymadıysa kalıbı kullansın: “Sorry, can you repeat, please?” Sonra rolleri değiştir: öğrenci aynı soruları sana sorsun.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Babam genellikle erken yatar.', words: [['c', 'early'], ['v', 'goes'], ['s', 'father'], ['c', 'usually'], ['c', 'bed'], ['s', 'My'], ['c', 'to']], accept: 'My father usually goes to bed early' },
      { tr: 'Buzdolabında süt var mı?', words: [['c', 'milk'], ['s', 'there'], ['c', 'fridge?'], ['v', 'Is'], ['c', 'the'], ['c', 'any'], ['c', 'in']], accept: 'Is there any milk in the fridge?' },
      { tr: 'Elif şu anda ne yapıyor?', words: [['v', 'doing'], ['c', 'now?'], ['c', 'What'], ['s', 'Elif'], ['v', 'is']], accept: 'What is Elif doing now?' },
      { tr: 'Kız kardeşin araba kullanabilir mi?', words: [['s', 'sister'], ['v', 'drive?'], ['s', 'your'], ['v', 'Can']], accept: 'Can your sister drive?' },
    ].map(order).join('')}</div>`,
    note: 'Usually fiilden önce gelir. Soruda yardımcı fiil öznenin önündedir. Her cümleyi sesli okut, sonra soruları cevaplat.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.05em">${[
      ['He have a new job.', 'He <u>has</u> a new job.'], ['She don’t understand.', 'She <u>doesn’t</u> understand.'], ['I am work in an office.', 'I <u>work</u> in an office.'], ['There is two hotels here.', 'There <u>are</u> two hotels here.'], ['I can to speak English.', 'I <u>can speak</u> English.'], ['Zeynep is cook now.', 'Zeynep <u>is cooking</u> now.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Altı hata setin en sık hatalarıdır. Öğrencinin konuşmasında duyduğun gerçek bir hatayı da boş tahtaya yazıp düzelttir.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Ailemle bir dairede yaşıyorum.', 'I live in a flat with my family.'], ['Kahve sevmem ama çay severim.', 'I don’t like coffee but I like tea.'], ['Evimin yanında bir park var.', 'There is a park next to my house.'], ['Şimdi İngilizce çalışıyorum.', 'I am studying English now.'], ['Her soruyu anlayabilirim.', 'I can understand every question.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Her cümle ayrı bir yapıdır. “Yaşıyorum” Türkçede -yor alır ama sürekli bir durumdur: I live. “With my family in a flat” sırasını da kabul et. Hızlı bitirirse aynı cümleleri soruya çevirsin.',
  }),
  slide({
    sec: 4, min: 1, title: 'Artık İngilizce konuşabiliyorsun',
    body: `<div class="stack" style="justify-items:start;gap:1em">${sent([['s', 'I'], ['v', 'can talk'], ['c', 'about my family, my job and my day in English']], { cls: '', size: '' }).replace('class="sent  "', 'class="sent" style="font-size:1.45em"')}
      <p>Son ödev: 10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Bundan sonra:</b> ${meta.next}</p></div>`,
    note: 'Cümleyi öğrenci sesli okusun; bu setin son hedefidir. Bugün iyi yaptığı iki şeyi somut söyle, çalışması gereken bir yapıyı belirt ve ilgili dersi yeniden açmasını öner. İngilizce vedalaş: “Goodbye!”',
  }),
];
