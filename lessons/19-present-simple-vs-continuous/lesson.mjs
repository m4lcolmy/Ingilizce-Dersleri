import { cat } from '../../src/lib/art.mjs';
import { several, fridge, doing, pair, place } from '../../src/lib/art/yiyecekler.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['do', 'does', 'doing', "don't", "doesn't", "isn't", "aren't", "I'm", 'drinks', 'drinking', 'rides', 'riding', 'walks', 'walking', 'works', 'working', 'wears', 'wearing', 'waits', 'waiting', 'running', 'runs', 'bedrooms', 'lives', 'drives', 'driving', 'goes', 'going', 'sleeps', 'sleeping', 'cooks', 'cooking', 'sits', 'sitting', 'stands', 'standing', 'looks', 'looking', 'smiles', 'smiling', 'plays', 'playing', 'visits', 'visiting', 'stays', 'staying', 'relaxes', 'relaxing', 'wants', 'wanting', 'knows', 'knowing', 'needs', 'needing', 'likes', 'has', 'having', 'eats', 'eating', 'calls', 'reads', 'reading', 'studies', 'studying', 'tomatoes', 'Saturdays', 'Sundays'],
  vocabulary: ['office', 'beach', 'holiday', 'visit', 'stay', 'relax', 'train', 'weather', 'sunny', 'meeting', 'boss', 'suit', 'know'],
  support: ['different'],
  names: ['Antalya', 'Pamuk'],
};

export const distractors = [];

const plain = { ...cast.plain, mood: 'happy' };
const S = (...p) => sent(p);

export const text = [
  'Kerem lives in İstanbul. He usually drives a bus from Monday to Friday and he goes to bed late. He doesn’t often have a holiday.',
  'But this week is <mark>different</mark>. Kerem is on holiday in Antalya. He is staying at a small hotel near the beach. The weather is sunny and hot.',
  'At the moment he is sitting on a bus. He is visiting the city, but he isn’t driving! He is looking at the beach and smiling.',
  'His cat, Pamuk, is in İstanbul. It is staying with Can this week. Can calls Kerem.',
  '“Hello, Kerem! Are you working today?” “No, Can! I am relaxing. What is Pamuk doing?” “It usually sleeps in the afternoon, but now it is standing on the table and looking at our fish. It wants our dinner!”',
];

export const meta = {
  title: 'I drink, I am drinking',
  goals: ['Her zaman yaptığım ile şu anda yaptığımı ayırırım.', `Zaman sözcüklerine bakıp doğru biçimi seçerim: ${en('usually, now')}.`, '13 yeni kelimeyle iş gününü ve tatili anlatırım.'],
  next: 'Büyük tekrar: ailen, işin ve günün hakkında konuşma.',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('I drink, I am drinking'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.2em"><div class="stack" style="font-size:.8em;justify-items:start">${sent([['s', 'I'], ['v', 'drink'], ['c', 'coffee every day']], { size: 'big' })}${sent([['s', 'I'], ['v', 'am drinking'], ['c', 'tea now']], { size: 'big' })}</div>
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${pair(plain, 'coffee', 'tea', 'Genelde kahve içen adam bugün çay içiyor')}`,
    note: 'İki resmi göster: aynı adam, iki farklı gün. “He drinks coffee every day. He is drinking tea now.” Farkı öğrenci Türkçe söylesin; kuralı sen söyleme.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Ne görüyorsun?', lead: 'Geçen iki dersten. Cümleyi söyle, sonra resme dokun.',
    body: `<div class="pics">${[
      [doing('wear', plain, 'Şapka takan bir adam'), 'He is wearing a hat.'], [doing('waitBus', plain, 'Otobüs durağında bekleyen bir adam'), 'He is waiting for the bus.'],
      [several('tomato', 3, 'Üç domates'), 'There are some tomatoes.'], [fridge(['butter', 'egg', 'cheese'], 'milkBottle', 'Buzdolabında sütün yeri boş'), 'There isn’t any milk.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: '“He wearing a hat” derse is parçasını sor. Son resimde kesik çizgi eksik olanı gösterir; some gelirse olumsuz cümlede any olduğunu göster.',
  }),
  slide({
    sec: 0, min: 2, title: 'Türkçede ikisi de “-iyor” olabilir', lead: 'Her zaman mı, şu anda mı? İngilizcesini tahmin et, sonra dokun.',
    body: `<div class="contrast" style="font-size:1.2em">
      <span class="tr-s">Her gün çay iç<span class="suf">iyor</span>um.</span>${reveal('', S(['s', 'I'], ['v', 'drink'], ['c', 'tea every day']), { cls: 'solo' })}<span class="hint">alışkanlık</span>
      <span class="tr-s">Şu anda çay iç<span class="suf">iyor</span>um.</span>${reveal('', S(['s', 'I'], ['v', 'am drinking'], ['c', 'tea now']), { cls: 'solo' })}<span class="hint">şu an</span>
      <span class="tr-s">Murat okulda çalış<span class="suf">ıyor</span>.</span>${reveal('', S(['s', 'Murat'], ['v', 'works'], ['c', 'at a school']), { cls: 'solo' })}<span class="hint">onun işi bu</span>
      <span class="tr-s">Murat bugün evde çalış<span class="suf">ıyor</span>.</span>${reveal('', S(['s', 'Murat'], ['v', 'is working'], ['c', 'at home today']), { cls: 'solo' })}<span class="hint">geçici</span>
    </div>`,
    note: 'Dersin ana fikri: Türkçedeki “-iyor” ekine değil, zamana bakılır. Her cümlede önce “Her zaman mı, şu anda mı?” diye sor. Beklenen hata: “I am drinking tea every day.”',
  }),
  slide({
    sec: 0, min: 2, title: 'Zaman sözcüğü fiili seçtirir', lead: 'Önce zamanı gösteren sözcüğü bul, sonra fiili seç.',
    body: `<div class="qs" style="--n:2">${[
      ['He', 'to school <u>every day</u>.', 'walks', ['walks', 'is walking']], ['She', 'a book <u>now</u>.', 'is reading', ['reads', 'is reading']],
      ['They', '<u>at the moment</u>.', 'are cooking', ['cook', 'are cooking']], ['We <u>usually</u>', 'football on Sundays.', 'play', ['are playing', 'play']],
      ['He <u>always</u>', 'coffee in the morning.', 'drinks', ['drinks', 'is drinking']], ['Look! It', 'on the table.', 'is standing', ['stands', 'is standing']],
    ].map(([a, b, ok, opts]) => choice({ before: a, after: b, ok, opts })).join('')}</div>`,
    note: 'Always, usually, often, sometimes, never, every day → yalın biçim. Now, at the moment, “Look!” → -ing. Today iki yapıyla da kullanılabilir; anlamına bakılır. Altıda beş doğruysa geç.',
  }),
  slide({
    sec: 0, min: 1, title: 'Genelde ve bugün', lead: 'Soldaki resim her zamanki, sağdaki bugünkü durum.',
    body: `<div class="two" style="align-items:start">${[
      [pair({ ...cast.can, mood: 'happy' }, 'ride', 'walk', 'Can genelde bisiklete biniyor, bugün yürüyor'), ['Can usually', 'a bike.', 'rides', ['rides', 'is riding']], ['Today he', 'to school.', 'is walking', ['walks', 'is walking']]],
      [pair({ ...cast.ali, mood: 'happy' }, 'coffee', 'tea', 'Ali genelde kahve içiyor, bugün çay içiyor'), ['Ali usually', 'coffee.', 'drinks', ['drinks', 'is drinking']], ['Today he', 'tea.', 'is drinking', ['drinks', 'is drinking']]],
    ].map(([art, ...q]) => `<div class="stack"><div style="height:8em">${art}</div>${q.map(([a, b, ok, opts]) => choice({ before: a, after: b, ok, opts })).join('')}</div>`).join('')}</div>`,
    note: 'İki cümleyi but ile bağlat: “Ali usually drinks coffee, but today he is drinking tea.” Usually fiilden önce gelir.',
  }),
  slide({
    sec: 0, min: 2, title: `Bu fiiller ${en('-ing')} almaz`, lead: `${en('Like, love, want, know, need, have')}: şu anda da olsa yalın kalır.`,
    body: `<div class="qs" style="--n:2">${[
      ['I', 'some water now.', 'want', ['want', 'am wanting']], ['She', 'the answer.', 'knows', ['is knowing', 'knows']], ['We', 'some money today.', 'need', ['are needing', 'need']],
      ['He', 'this music.', 'likes', ['likes', 'is like']], ['They', 'a new computer.', 'have', ['are having', 'have']], ['He', 'his dinner now.', 'is eating', ['is eating', 'eats']],
    ].map(([a, b, ok, opts]) => choice({ before: a, after: b, ok, opts })).join('')}</div>`,
    note: 'Bunlar hareket değil; istek, bilgi, duygu ve sahiplik anlatır. Türkçede “istiyorum, biliyorum” dendiği için “I am wanting” sık gelir. Son soru farklıdır: eat bir harekettir. Have yalnızca sahip olmak anlamında -ing almaz; “I am having breakfast” doğrudur.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'İş günü', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:3">${[
      ['office', '<b>of</b>fice', 'ofis'], ['boss', 'boss', 'patron, müdür'], ['meeting', '<b>meet</b>ing', 'toplantı'], ['suit', 'suit', 'takım elbise'], ['train', 'train', 'tren'], ['know', 'know', 'bilmek'],
    ].map(([k, word, tr]) => wordCard({ art: place(k), word, tr })).join('')}</div>`,
    note: 'Know içindeki k okunmaz. Suit “suut” gibi okunur. Her kelimeyle kısa cümle iste: “My boss is in a meeting.” “I know the answer.” Meeting burada isimdir, -ing eki değildir.',
  }),
  slide({
    sec: 1, min: 3, title: 'Tatil', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:4">${[
      ['holiday', '<b>hol</b>iday', 'tatil'], ['beach', 'beach', 'plaj'], ['visit', '<b>vis</b>it', 'ziyaret etmek, gezmek'], ['stay', 'stay', 'kalmak'], ['relax', 're<b>lax</b>', 'dinlenmek'], ['weather', '<b>wea</b>ther', 'hava (durumu)'], ['sunny', '<b>sun</b>ny', 'güneşli'],
    ].map(([k, word, tr]) => wordCard({ art: place(k), word, tr })).join('')}
      <div class="tip"><p>${en('<b>on holiday</b>')} tatilde</p><p>${en('<b>stay at a hotel</b>')} otelde kalmak</p></div></div>`,
    note: 'Beach’te ünlü uzundur: “biiç”. Hava için özne it ya da the weather olur: “It is sunny.” “The weather is sunny.” Sor: “How is the weather today?”',
  }),
  slide({
    sec: 1, min: 2, title: 'Resim ve kelime', lead: 'Önce resme, sonra adına dokun.',
    body: match([['meeting', 'toplantı'], ['relax', 'dinlenmek'], ['suit', 'takım elbise'], ['weather', 'hava'], ['stay', 'kalmak'], ['boss', 'patron']].map(([w, tr]) => ({ word: w, art: place(w), tr })), [3, 5, 0, 4, 2, 1]),
    note: 'Eşleşen fiillerle iki cümle iste: “I usually relax on Sundays.” “He is relaxing now.”',
  }),
  slide({
    sec: 1, min: 2, title: 'Fiili doğru biçime sok', lead: 'Ayraçtaki fiille cümleyi tamamla, sonra dokun.',
    body: `<div class="stack" style="font-size:1.05em">${[
      ['My boss ___ a suit every day. (wear)', 'My boss <u>wears</u> a suit every day.'], ['We ___ at a hotel this week. (stay)', 'We <u>are staying</u> at a hotel this week.'], ['She ___ her grandmother every Sunday. (visit)', 'She <u>visits</u> her grandmother every Sunday.'],
      ['They ___ on the beach now. (relax)', 'They <u>are relaxing</u> on the beach now.'], ['I ___ your boss. (know)', 'I <u>know</u> your boss.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Her satırda önce zaman sözcüğünü buldur. Son satırda zaman sözcüğü yok; know zaten -ing almaz. This week geçici bir dönemi anlatır: burada -ing.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kerem bu hafta nerede?', lead: 'Bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [doing('bus', cast.kerem, 'Otobüs kullanan bir şoför'), 'Genelde', 'Kerem usually drives a bus.'], [doing('sunbathe', cast.kerem, 'Plajda dinlenen bir adam'), 'Bu hafta', 'This week he is relaxing.'],
      [place('sunny', 'Güneşli hava'), 'Hava', 'The weather is sunny.'], [cat('Bir kedi'), 'Pamuk', 'Pamuk is his cat.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="${n === 'Pamuk' ? 'en' : 'tr'}">${n}</b>`, a)).join('')}</div>`,
    note: 'Sonra sor: “Kerem tatildeyken Pamuk nerede kalıyor?” Tahmin al, cevabı metinde bulsun.',
  }),
  slide({
    sec: 2, min: 5, title: en('Kerem is on holiday'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read" style="font-size:.78em">${passage(text)}
    <div class="gloss">${place('holiday', 'Bavul, palmiye ve güneş')}<p><b lang="en">different</b> farklı</p><p><b lang="en">on holiday</b> tatilde</p></div></div>`,
    note: 'İkinci okumada öğrenci -ing’li fiilleri fosforlu kalemle işaretlesin; sonra “Bunlar neden -ing?” diye sor. Son paragrafta wants yalındır: istek fiili. Kerem otobüste yolcudur, espri buradadır.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: `<div style="font-size:.84em">${withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Kerem usually drives a bus.', ok: true }, { s: 'He is working this week.', ok: false, fix: 'He isn’t working this week.' }, { s: 'He is driving at the moment.', ok: false, fix: 'He is sitting on a bus.' },
      { s: 'Pamuk is staying with Can.', ok: true }, { s: 'Pamuk is sleeping now.', ok: false, fix: 'Pamuk is standing on the table.' }, { s: 'Pamuk wants the fish.', ok: true },
    ].map(trueFalse).join('')}</div>`)}</div>`,
    note: 'Beşinci soruda usually sleeps ile is standing now farkı ölçülür. Cevabın yerini kalemle işaretlet, yanlış cümleyi tam cümleyle düzelttir.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Kendini anlat: Genelde ve bugün', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.26em">${[
        [['s', 'I'], ['c', 'usually'], ['v', 'drink'], ['c', '<span class="blank"></span> in the morning']], [['c', 'Today'], ['s', 'I'], ['v', 'am drinking'], ['c', '<span class="blank"></span>']],
        [['s', 'I'], ['c', 'usually'], ['v', 'wear'], ['c', '<span class="blank"></span>']], [['c', 'Today'], ['s', 'I'], ['v', 'am wearing'], ['c', '<span class="blank"></span>']],
        [['c', 'At the moment'], ['s', 'I'], ['v', 'want'], ['c', '<span class="blank"></span>']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['tea', 'coffee', 'water', 'juice', 'a suit', 'a hat', 'a coat', 'glasses', 'a holiday'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Kendinle örnek ver. İkinci turda usually ile today fiili seçtirir; “I usually am drinking” gelirse zaman sözcüğünü göster. Want’a özellikle dikkat et.',
  }),
  slide({
    sec: 3, min: 5, title: 'Sor ve cevapla', lead: `Her resim için iki soru: ${en('<b>What does he usually do? What is he doing today?</b>')} Söyledikten sonra dokun.`,
    body: `<div class="pics">${[
      [pair(cast.kerem, 'bus', 'sunbathe', 'Genelde otobüs kullanıyor, bugün plajda dinleniyor'), 'He usually drives a bus.<br>Today he is relaxing on the beach.'], [pair(plain, 'desk', 'ride', 'Genelde ofiste çalışıyor, bugün bisiklete biniyor'), 'He usually works in an office.<br>Today he is riding a bike.'],
      [pair({ ...cast.ali, mood: 'happy' }, 'cook', 'sleep', 'Genelde yemek yapıyor, bugün uyuyor'), 'He usually cooks.<br>Today he is sleeping.'], [pair({ ...cast.hasan, mood: 'happy', shirt: '#0a7a50' }, 'suitWear', 'casual', 'Genelde takım elbise giyiyor, bugün giymiyor'), 'He usually wears a suit.<br>Today he isn’t wearing a suit.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'İlk resimde sen sor, sonra öğrenci sorsun. Beklenen hata: “What he is doing?” Bitince aynı iki soruyu öğrencinin kendisine sor: “What do you usually do on Saturdays? What are you doing now?”',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Patronum genelde takım elbise giyiyor.', words: [['v', 'wears'], ['c', 'suit'], ['s', 'boss'], ['c', 'usually'], ['s', 'my'], ['c', 'a']], accept: ['my boss usually wears a suit', 'usually my boss wears a suit'] },
      { tr: 'Babam şu anda çalışmıyor.', words: [['v', 'working'], ['s', 'father'], ['c', 'now'], ['s', 'my'], ['n', 'isn’t']], accept: ['my father isn’t working now', 'now my father isn’t working'] },
      { tr: 'Bu hafta bir otelde kalıyoruz.', words: [['c', 'week'], ['v', 'staying'], ['c', 'a'], ['s', 'we'], ['c', 'at'], ['c', 'this'], ['v', 'are'], ['c', 'hotel']], accept: ['we are staying at a hotel this week', 'this week we are staying at a hotel'] },
      { tr: 'Cumartesileri ne yapıyorsun?', words: [['s', 'you'], ['c', 'Saturdays'], ['v', 'do'], ['c', 'what'], ['c', 'on'], ['v', 'do']], accept: ['what do you do on Saturdays', 'on Saturdays what do you do'] },
    ].map(order).join('')}</div>`,
    note: 'Son cümlede Türkçede “yapıyorsun” denir ama soru alışkanlığı sorar: do you do. Biten cümleyi sesli okut.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I am usually drink tea.', 'I usually <u>drink</u> tea.'], ['I drink tea now.', 'I <u>am drinking</u> tea now.'], ['I am wanting some coffee.', 'I <u>want</u> some coffee.'], ['She is visiting her mother every week.', 'She <u>visits</u> her mother every week.'], ['We staying at a hotel this week.', 'We <u>are staying</u> at a hotel this week.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk hatada iki yapı karışmıştır: am ile yalın fiil yan yana gelmez. Her cümlede nedeni zaman sözcüğüyle söylet.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Genelde otobüsle işe gidiyorum.', 'I usually go to work by bus.'], ['Bugün işe trenle gidiyorum.', 'Today I am going to work by train.'], ['Onlar şu anda plajda dinleniyor.', 'They are relaxing on the beach now.'], ['Cevabı biliyorum.', 'I know the answer.'], ['Hava bugün güneşli değil.', 'The weather isn’t sunny today.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'İlk iki cümlede Türkçe fiil aynıdır (gidiyorum), İngilizce fiil değişir. Now yerine at the moment da doğrudur; today ve usually cümle içinde yer değiştirebilir.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
