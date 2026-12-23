import { man, nameTag } from '../../src/lib/art.mjs';
import { people, kin, tree, familyPicture, owns, thing } from '../../src/lib/art/insanlar.mjs';
import { en, sent, sayBtn, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';

export const words = {
  grammar: ['my', 'your', 'his', 'her', 'its', 'our', 'their', 'books', 'clocks', 'chairs', 'keys', 'bags', 'brothers', 'sisters', 'students'],
  vocabulary: ['mother', 'father', 'brother', 'sister', 'son', 'daughter', 'husband', 'wife', 'baby', 'child', 'grandfather', 'grandmother', 'family'],
  support: ['parents', 'children', 'married'],
  names: ['Orhan', 'Halil', 'Emine', 'Emir', 'Defne', 'Ayşe', 'İstanbul'],
};
export const distractors = [];

const c = (who, mood, label) => man({ ...people[who], mood }, label);
const u = (w) => `<u>${w}</u>`;

const text = [
  'Murat is a teacher and Can is his student. They are in their classroom.',
  '“This is a picture, Can. This is <mark>my family</mark>. This is my son, Emir. He is eight.”',
  '“He is tall! And is this your sister?”',
  '“No, she is not my sister! She is my wife, Elif. We are <mark>married</mark>.”',
  '“And is this baby your son, too?”',
  '“No, this is our daughter. Her name is Defne.”',
  '“Your family is very nice, Murat!”',
];

export const meta = {
  title: 'My, Your, His, Her',
  goals: [`Bir şeyin kime ait olduğunu söylerim: ${en('my, your, his, her, its, our, their')}.`, `${en('His')} ile ${en('her')} arasında doğru seçim yaparım.`, 'Ailemi 13 yeni kelimeyle tanıtırım.'],
  next: 'Have ve has: “Kısa siyah saçım var.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('My brother, her brother'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${sent([['s', 'My brother'], ['v', 'is'], ['c', 'a chef']], { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${c('can', 'happy', 'Öğrenci Can')}`,
    note: 'Selamlaş, bugün nasıl olduğunu ve havayı sor: “Are you tired today? Is it cold?” Kapaktaki cümleyi Can söylüyor. Henüz kural anlatma.',
  }),
  slide({
    sec: 0, min: 1, title: 'Isınma: Yakında mı, uzakta mı?', lead: 'Son iki dersten. Tam cümle söyle, sonra resme dokun.',
    body: `<div class="pics">${[
      ['umbrella', 'Bir şemsiye', 'elinde', 'This is an umbrella.'], ['books', 'Üç kitap', 'elinde', 'These are books.'], ['clock', 'Bir duvar saati', 'karşı duvarda', 'That is a clock.'], ['chairs', 'İki sandalye', 'karşıda', 'Those are chairs.'],
    ].map(([k, l, where, a]) => reveal(`${thing(k, l)}<b lang="tr">${where}</b>`, a)).join('')}</div>`,
    note: 'Yakın: this / these. Uzak: that / those. “This is a umbrella” derse ünlü sesle başladığını hatırlat. Bir dakikayı geçme.',
  }),
  slide({
    sec: 0, min: 2, title: 'Sahibi ek değil, ayrı bir kelime', lead: 'İngilizcesini tahmin et, sonra satıra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">çanta${u('m')}</span>${reveal('', `<span class="sent"><span class="t s"><u style="text-decoration-color:#fff">my</u> bag</span></span>`, { cls: 'solo' })}<span class="hint">“-m” eki yerine isimden önce <b lang="en">my</b> gelir.</span>
      <span class="tr-s">telefon${u('un')}</span>${reveal('', `<span class="sent"><span class="t s"><u style="text-decoration-color:#fff">your</u> phone</span></span>`, { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">öğretmen${u('imiz')}</span>${reveal('', `<span class="sent"><span class="t s"><u style="text-decoration-color:#fff">our</u> teacher</span></span>`, { cls: 'solo' })}<span class="hint"></span>
      <span class="tr-s">kitaplar${u('ım')}</span>${reveal('', `<span class="sent"><span class="t s"><u style="text-decoration-color:#fff">my</u> books</span></span>`, { cls: 'solo' })}<span class="hint"><b lang="en">My</b> çoğulda da değişmez.</span>
    </div>
    <div class="tip" style="justify-self:start"><p>Ya ${en('<b>a</b>')} ya ${en('<b>my</b>')} kullanılır, ikisi birlikte olmaz: ${en('<b>my bag</b>')}, “my a bag” değil.</p></div>`,
    note: 'Dersin ana fikri: Türkçede sahiplik ismin sonuna eklenir, İngilizcede isimden önce ayrı kelimeyle söylenir. Beklenen hata “bag my” ya da “I bag”. Kalemle “-m” ekinden my’ye ok çiz.',
  }),
  slide({
    sec: 0, min: 2, title: 'Her zamirin bir sahiplik kelimesi var', lead: 'Zamiri oku, sahiplik kelimesini tahmin et, sonra dokun.',
    body: `<div class="short" style="font-size:.95em">${[['I', 'my'], ['you', 'your'], ['he', 'his'], ['she', 'her'], ['it', 'its'], ['we', 'our'], ['they', 'their']].map(([a, b]) => reveal(en(a), b)).join('')}
      <div class="tip" style="grid-column:span 2"><p>Zamir tek başına durur: ${en('<b>He</b> is a chef.')} Sahiplik kelimesinden sonra isim gelir: ${en('<b>His name</b> is Ali.')}</p></div></div>
      <div class="row" style="gap:1em">${sent([['s', 'Our teacher'], ['v', 'is'], ['c', 'here']], { size: 'big' })}${sayBtn('Our teacher is here.')}</div>`,
    note: 'My ve your tanıdık; yeni olanlar his, her, its, our, their. Sen zamiri söyle, öğrenci karşılığını bir isimle söylesin: “they” → “their classroom”. Yedide altı doğruysa ilerle.',
  }),
  slide({
    sec: 0, min: 2, title: 'Eşyanın sahibi kim?', lead: 'Sahibine bak: erkekse his, kadınsa her, hayvansa its, birden fazla kişiyse their.',
    body: `<div class="qs" style="--n:4">${[
      ['ali', 'bag', 'Ali ve çantası', 'His', 'bag is old.'], ['elif', 'phone', 'Elif ve telefonu', 'Her', 'phone is new.'], ['they', 'computer', 'İki adam ve bilgisayarları', 'Their', 'computer is good.'], ['pamuk', 'umbrella', 'Kedi Pamuk ve şemsiyesi', 'Its', 'umbrella is small.'],
    ].map(([w, t, l, ok, after]) => `<div class="pq">${owns(w, t, l)}${choice({ ok, after, opts: ok === 'Their' || ok === 'Its' ? ['His', 'Its', 'Their'] : ['His', 'Her'] })}</div>`).join('')}</div>`,
    note: 'Türkçede hepsi “onun”dur; seçim yalnızca sahibine bakılarak yapılır. Her cevaptan sonra “Neden?” diye sor. Dörtte üç doğruysa ilerle.',
  }),
  slide({
    sec: 0, min: 2, title: 'Aynı ses, farklı yazılış', lead: '“Onun” mu, “o ... -dır” mı? “Senin” mi, “sen ... -sin” mi?',
    body: `<div class="qs" style="--n:2">${[
      { ok: 'Its', opts: ['Its', 'It’s'], after: 'name is Pamuk.', tr: 'Onun adı Pamuk.' }, { ok: 'It’s', opts: ['Its', 'It’s'], after: 'a small cat.', tr: 'O küçük bir kedi.' },
      { ok: 'Your', opts: ['Your', 'You’re'], after: 'bag is here.', tr: 'Çantan burada.' }, { ok: 'You’re', opts: ['Your', 'You’re'], after: 'my friend.', tr: 'Sen benim arkadaşımsın.' },
    ].map(choice).join('')}</div>
    <div class="tip"><p>Kesme işareti ${en('<b>is</b>')} ya da ${en('<b>are</b>')} demektir: ${en('it’s = it is')}, ${en('you’re = you are')}. Sahiplik kelimesinde kesme işareti yoktur.</p></div>`,
    note: 'Sınama yolu: cümleyi “it is / you are” ile oku. Anlam bozulmuyorsa kesme işareti gerekir. Söyleyişleri aynıdır, fark yalnız yazıdadır.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Can’ın ailesi', lead: 'Sarı balonlu Can konuşuyor. Mavi çerçeveli kişi onun nesi? Dinle, tekrar et, tahmin et.',
    body: `<div class="cards" style="--n:3">${[
      ['mother', '<b>mo</b>ther', 'anne'], ['father', '<b>fa</b>ther', 'baba'], ['brother', '<b>bro</b>ther', 'erkek kardeş, ağabey'],
      ['grandmother', '<b>grand</b>mother', 'babaanne, anneanne'], ['grandfather', '<b>grand</b>father', 'dede'], ['sister', '<b>sis</b>ter', 'kız kardeş, abla'],
    ].map(([k, word, tr]) => wordCard({ art: kin(k), word, tr })).join('')}</div>`,
    note: 'İngilizcede abla ile küçük kız kardeş aynı kelimedir: sister. Ağabey de brother’dır. Her karttan sonra Can’ın ağzından cümle iste: “Orhan is my father.” “th” sesini dil dişler arasında göster.',
  }),
  slide({
    sec: 1, min: 3, title: 'Murat’ın ailesi', lead: 'Sarı balonlu kişi konuşuyor. Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:4">${[
      ['husband', '<b>hus</b>band', 'koca, eş (erkek)'], ['wife', 'wife', 'karı, eş (kadın)'], ['son', 'son', 'oğul'], ['daughter', '<b>daugh</b>ter', 'kız evlat'],
      ['baby', '<b>ba</b>by', 'bebek'], ['child', 'child', 'çocuk'], ['family', '<b>fa</b>mily', 'aile'],
    ].map(([k, word, tr]) => wordCard({ art: kin(k), word, tr })).join('')}
      <div class="tip"><p>${en('<b>one child, two children</b>')}</p><p>${en('<b>parents</b>')}: anne ve baba</p></div></div>`,
    note: 'Daughter’daki “gh” okunmaz: “dotır”. Child / children düzensiz çoğuldur. Son ile daughter Türkçedeki “oğlum, kızım”dır; “girl” gerekmez. Murat’ın ağzından cümle iste: “Elif is my wife.”',
  }),
  slide({
    sec: 1, min: 2, title: 'Aile çiftleri', lead: 'Önce kutuya, sonra eşine dokun.',
    body: match([['mother', 'father'], ['sister', 'brother'], ['daughter', 'son'], ['wife', 'husband'], ['grandmother', 'grandfather'], ['parents', 'children']].map(([a, b]) => ({ word: b, art: `<span class="big-w" lang="en"${a.length > 9 ? ' style="font-size:1.08em;padding:.95em 0 .7em"' : ''}>${a}</span>` })), [3, 5, 1, 4, 0, 2]),
    note: 'Eşleşen çiftlerle kendi ailesinden cümle iste: “My mother is a teacher. My father is a driver.” Kardeşi ya da eşi yoksa Can’ın ailesini kullansın.',
  }),
  slide({
    sec: 1, min: 2, title: 'His mi, her mü?', lead: 'Sahibe bak, akrabaya değil: Zeynep’in ağabeyi erkektir ama sahibi Zeynep’tir.',
    body: `<div style="display:grid;grid-template-columns:15.500em 1fr;gap:1.4em;align-items:start"><div style="height:17.500em">${tree('can', 'Can’ın aile ağacı: dedesi Halil, ninesi Emine, babası Orhan, annesi Ayşe, ağabeyi Ali, Can ve kız kardeşi Zeynep')}</div>
      <div class="qs" style="--n:2;font-size:.86em">${[
        ['Zeynep and', 'brother, Ali', 'her'], ['Ali and', 'sister, Zeynep', 'his'], ['Ayşe and', 'husband, Orhan', 'her'], ['Orhan and', 'wife, Ayşe', 'his'], ['Emine and', 'son, Orhan', 'her'], ['Can and', 'mother, Ayşe', 'his'],
      ].map(([before, after, ok]) => choice({ before, after, ok, opts: ['his', 'her'] })).join('')}</div></div>`,
    note: 'En sık hata “Zeynep and his brother”: öğrenci akrabanın cinsiyetine bakar. Kalemle sahibin adını daire içine al. Sonra tam cümle iste: “Ali is her brother.” Altıda beş doğruysa okumaya geç.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kim, ne?', lead: 'Bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [c('murat', 'happy', 'Gözlüklü bir öğretmen'), 'Murat', 'He is a teacher.'], [c('can', 'neutral', 'Defterli bir öğrenci'), 'Can', 'He is a student.'], [nameTag('Elif'), 'Elif', 'She is a doctor.'], [familyPicture('Çerçeve içinde bir aile resmi'), '', 'This is a family.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="${n ? 'en' : 'tr'}">${n || 'Çerçeve'}</b>`, a)).join('')}</div>`,
    note: 'Sonra sor: “Sence Can resimdeki Elif’i kim sanıyor?” Cevabı söyleme, metinde görecek.',
  }),
  slide({
    sec: 2, min: 5, title: en('She is not my sister!'), titleLang: 'en', lead: 'Önce dinle. Sonra birlikte oku: biri Murat, biri Can.',
    body: `<div class="read" style="font-size:.92em">${passage(text)}
    <div class="gloss">${familyPicture('Murat’ın aile resmi')}<p><b lang="en">my family</b> ailem</p><p><b lang="en">married</b> evli</p></div></div>`,
    note: 'Birinci okuma: sen oku. İkinci: ilk paragrafı öğrenci okusun, konuşmayı paylaşın. “We are married” kalıp olarak yeter. Can iki kez yanlış tahmin ediyor; öğrenci ikisini de bulsun.',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt. Burada his = Murat.',
    body: withText(text, `<div class="qs" style="--n:2">${[
      { s: 'His wife is Elif.', ok: true }, { s: 'His son is ten.', ok: false, fix: 'His son is eight.' }, { s: 'Emir is short.', ok: false, fix: 'Emir is tall.' },
      { s: 'Defne is a baby.', ok: true }, { s: 'Defne is his sister.', ok: false, fix: 'Defne is his daughter.' }, { s: 'Can is in his classroom.', ok: true },
    ].map(trueFalse).join('')}</div>`),
    note: 'Metin ekranda kalır: amaç hatırlamak değil, metinde bulmak. Son cümlede his Can için de Murat için de doğrudur; metin “their classroom” diyor. Sonra metindeki bütün sahiplik kelimelerini fosforlu kalemle işaretletip sahibini sor.',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Aileni anlat', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken. Boşluğa kendi bilgini koy.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.3em">${[
        [['s', 'My family'], ['v', 'is'], ['c', '<span class="blank"></span>']], [['s', 'My mother'], ['v', 'is'], ['c', 'a <span class="blank"></span>']], [['s', 'Her name'], ['v', 'is'], ['c', '<span class="blank"></span>']],
        [['s', 'My <span class="blank"></span>'], ['v', 'is'], ['c', '<span class="blank"></span>']], [['s', 'His / Her name'], ['v', 'is'], ['c', '<span class="blank"></span>']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['big', 'small', 'tall', 'young', 'old', 'happy', 'teacher', 'driver', 'doctor', 'student', 'brother', 'sister', 'father', 'husband', 'wife'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'Önce kendi ailenle örnek ver. Dördüncü satırda başka bir akraba seçer, beşincide ona göre his ya da her der. Meslek kelimesi yoksa sıfat kullansın: “My mother is young.” Özel bilgi vermek istemezse Can’ın ailesini anlatabilir.',
  }),
  slide({
    sec: 3, min: 5, title: 'Aile ağacını çiz ve soruları cevapla', lead: 'İsimleri kalemle kutulara yaz. Öğretmen sorsun, sen cevapla.',
    body: `<div style="display:grid;grid-template-columns:16em 1fr;gap:1.6em;align-items:start"><div style="height:17em">${tree('', 'Boş aile ağacı; ortadaki kutu öğrencinin kendisi')}</div>
      <div class="stack" style="font-size:.94em">${[
        ['Is your family big?', 'Yes, it is. / No, it isn’t.'], ['Is this your brother?', 'No, he is my father.'], ['Is your mother a teacher?', 'Yes, she is. / No, she isn’t.'], ['What is her name?', 'Her name is Ayşe.'], ['Are your parents tired today?', 'Yes, they are. / No, they aren’t.'],
      ].map(([a, b]) => reveal(en(`<b>${a}</b>`), b)).join('')}</div></div>`,
    note: 'Sarı balonlu kutu öğrencidir. Kutuları göstererek “Is this your sister?” diye bilerek yanlış sor; öğrenci düzeltsin: “No, she is my mother.” Sonra rolleri değiştirin: öğrenci senin ağacını sorsun. Sağdaki cevaplar örnektir. “What is her name?” Ders 3’teki kalıbın devamıdır.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Babam uzun boylu değil.', words: [['c', 'tall'], ['s', 'father'], ['v', 'is'], ['s', 'My'], ['n', 'not']], accept: 'My father is not tall' },
      { tr: 'Onun (Elif) kocası bir öğretmen.', words: [['v', 'is'], ['s', 'husband'], ['c', 'teacher'], ['s', 'Her'], ['c', 'a']], accept: 'Her husband is a teacher' },
      { tr: 'Bunlar bizim çocuklarımız.', words: [['c', 'children'], ['v', 'are'], ['c', 'our'], ['s', 'These']], accept: 'These are our children' },
      { tr: 'Onların annesi bir doktor mu?', words: [['s', 'mother'], ['c', 'doctor?'], ['v', 'Is'], ['c', 'a'], ['s', 'their']], accept: 'Is their mother a doctor?' },
    ].map(order).join('')}</div>`,
    note: 'My father tek parçadır, ikisi de mavidir: özne iki kelime olabilir. Üçüncü cümle Ders 5’i, son cümle Ders 3’teki soru sırasını tekrar eder. Her cümleyi sesli okut.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['She is Zeynep. His brother is a chef.', 'She is Zeynep. <u>Her</u> brother is a chef.'], ['This is my a book.', 'This is <u>my book</u>.'], ['He name is Orhan.', '<u>His</u> name is Orhan.'], ['Your my friend.', '<u>You’re</u> my friend.'], ['Their children is young.', 'Their children <u>are</u> young.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'İlk hata en sık olandır: sahibi Zeynep olduğu için her gerekir. Children çoğuldur, bu yüzden are.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Kız kardeşim yorgun.', 'My sister is tired.'], ['Onun (Murat) karısı bir doktor.', 'His wife is a doctor.'], ['Onların kızı bir bebek.', 'Their daughter is a baby.'], ['Çantanız yeni mi?', 'Is your bag new?'], ['Bunlar bizim anahtarlarımız.', 'These are our keys.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'İkinci cümlede sahip Murat’tır, wife kelimesine bakıp her yazarsa sahibi sordur. Dördüncü cümlede “sizin” de your’dur.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün. Son yazma görevinde öğrenci ailesini tanıtır; isimleri değiştirebilir.',
  }),
];
