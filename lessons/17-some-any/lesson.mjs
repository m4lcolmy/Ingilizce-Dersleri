import { cat } from '../../src/lib/art.mjs';
import { food, several, basket, shoppingList, priced, cheap, expensive, buy, need, fridge, scale, priceBoard, doing, twoShops, catUnder, nestCat } from '../../src/lib/art/yiyecekler.mjs';
import { en, sent, wordCard, choice, trueFalse, order, match, reveal, passage, withText, slide } from '../../src/lib/html.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';

export const words = {
  grammar: ['some', 'any', 'much', 'many', 'how', 'do', 'does', "don't", "doesn't", "isn't", "aren't", 'tomatoes', 'potatoes', 'onions', 'bananas', 'eggs', 'apples', 'bottles', 'kilos', 'needs', 'buys', 'wants', 'goes', 'comes', 'opens', 'closes', 'runs', 'likes', 'has', 'plays', 'shops'],
  vocabulary: ['tomato', 'potato', 'onion', 'banana', 'butter', 'salt', 'oil', 'buy', 'need', 'money', 'bottle', 'cheap', 'expensive'],
  support: ['kilo', 'list', 'lira', 'shop'],
  names: ['Pamuk'],
};

/* Hata bulma ve test sorularında bilerek yanlış kullanılan çoğullar */
export const distractors = ['breads', 'waters', 'cans'];

const ph = (t) => sent([['c', t]], { end: '' });
const NG = (s, n, v, o) => sent([['s', s], ['n', n], ...(v ? [['v', v]] : []), ['c', o]]);

export const text = [
  'It is Friday evening. Kerem is at home and he wants some soup. He opens the fridge. There is some butter and there are two onions, but there aren’t any potatoes.',
  'He goes to a small <mark>shop</mark> near his flat. He has a <mark>list</mark>: four potatoes, a bottle of oil, some salt and some bread.',
  '“Hello! Do you have any potatoes?” “Yes. They are very cheap today.” “Four, please. I need some oil, too. How much is this?” “It is 12 lira. It isn’t expensive.”',
  'Kerem buys the potatoes and the oil and comes home with a heavy bag. He is happy, but Pamuk isn’t happy. There isn’t any milk!',
  'It is late and the shop closes at nine o’clock. Kerem runs!',
];

export const meta = {
  title: 'Some, Any',
  goals: [`Sayılan ve sayılmayan isimleri ayırırım: ${en('two tomatoes, some milk')}.`, `${en('Some')} ile ${en('any')} arasında doğru seçim yaparım.`, 'Alışverişte ne istediğimi söyler, fiyat sorarım.'],
  next: 'Present Continuous: “Şu anda yemek yapıyorum.”',
};

export const slides = [
  /* ---------------- GRAMMAR (10 dk) ---------------- */
  slide({
    sec: 0, min: 1, cls: 'cover', title: en('Some, any'), titleLang: 'en',
    body: `<div class="stack" style="gap:1.4em">${sent([['s', 'We'], ['v', 'need'], ['c', 'some milk']], { size: 'big' })}
      <div><p style="font-weight:700;margin-bottom:.35em">Bu dersin sonunda:</p><ul>${meta.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div></div>${basket(['tomato', 'bread', 'oil', 'banana'], 'İçinde domates, ekmek, yağ ve muz olan bir alışveriş sepeti')}`,
    note: 'Sepeti göster ve bildiği kelimeleri söylet: bread. “We need some milk” cümlesini oku; some = biraz, birkaç. Kuralı henüz anlatma.',
  }),
  slide({
    sec: 0, min: 2, title: 'Isınma: Nerede, ne yapabilir?', lead: 'Geçen iki dersten. Cümleyi söyle, sonra resme dokun.',
    body: `<div class="pics">${[
      [doing('noCar', cast.can, 'Bir genç ve üstü çizili bir araba'), 'Can', 'He can’t drive.'], [doing('guitar', { ...cast.murat, outfit: '' }, 'Gitar çalan bir adam'), 'Murat', 'He can play the guitar.'],
      [catUnder('Masanın altında bir kedi', nestCat(cat())), 'Pamuk', 'It is under the table.'], [twoShops('BANK', 'CAFÉ', 'Yan yana bir banka ve bir kafe'), 'The café', 'It is next to the bank.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="en">${n}</b>`, a)).join('')}</div>`,
    note: '“He can to play” ya da “He cans” gelirse düzelt: can’den sonra yalın fiil. Son iki resimde önce “Where?” diye sor.',
  }),
  slide({
    sec: 0, min: 2, title: 'Tek tek sayabilir misin?', lead: 'Sayılanlar sayı ve -s alır. Sayılmayanlar almaz. Tahmin et, sonra dokun.',
    body: `<div class="contrast">
      <span class="tr-s">iki domates</span>${reveal('', ph('two <u>tomatoes</u>'), { cls: 'solo' })}<span class="hint">Sayılır. Türkçede “domatesler” demeyiz, İngilizcede çoğul eki gerekir.</span>
      <span class="tr-s">bir soğan</span>${reveal('', ph('<u>an</u> onion'), { cls: 'solo' })}<span class="hint">Sayılır: <b lang="en">a, an, two, three</b></span>
      <span class="tr-s">biraz süt</span>${reveal('', ph('<u>some</u> milk'), { cls: 'solo' })}<span class="hint">Sayılmaz: <b lang="en">a, two</b> ve -s yok.</span>
      <span class="tr-s">biraz para</span>${reveal('', ph('<u>some</u> money'), { cls: 'solo' })}<span class="hint">Lira sayılır, <b lang="en">money</b> sayılmaz.</span>
      <span class="tr-s">iki ekmek</span>${reveal('', ph('<u>some</u> bread'), { cls: 'solo' })}<span class="hint">Türkçede sayarız, İngilizcede <b lang="en">two breads</b> denmez.</span>
    </div>`,
    note: 'Ana fikir: milk, water, rice, bread, butter, oil, salt, money sayılmaz. Tomato ve potato çoğulda -es alır. Ekmek şaşırtıcıdır; üzerinde dur. Some sayılan çoğullarla da gelir: some tomatoes = birkaç domates.',
  }),
  slide({
    sec: 0, min: 1, title: `${en('A')} mı, ${en('some')} mı?`, lead: 'Resme bak ve seç.',
    body: `<div class="qs" style="--n:4">${[
      [food('banana', 'Bir muz'), 'banana', 'a', ['a', 'some']], [food('butter', 'Tereyağı'), 'butter', 'some', ['a', 'some']], [several('potato', 3, 'Üç patates'), 'potatoes', 'some', ['a', 'some']], [food('rice', 'Bir kâse pilav'), 'rice', 'some', ['some', 'two']],
    ].map(([art, b, ok, opts]) => `<div class="pq">${art}${choice({ after: b, ok, opts })}</div>`).join('')}</div>`,
    note: 'Üçüncü resim önemlidir: some, sayılan çoğulla da kullanılır. Her cevaptan sonra cümle iste: “I have some butter.”',
  }),
  slide({
    sec: 0, min: 2, title: `Olumluda ${en('some')}, olumsuzda ve soruda ${en('any')}`, lead: 'Cümleyi istenen biçime çevir, sonra dokun.',
    body: `<div class="stack">${[
      ['We have some milk.', 'olumsuz', NG('We', 'don’t', 'have', '<u>any</u> milk')], ['There are some eggs.', 'olumsuz', NG('There', 'aren’t', '', '<u>any</u> eggs')], ['There is some rice.', 'olumsuz', NG('There', 'isn’t', '', '<u>any</u> rice')],
      ['You have some money.', 'soru', sent([['v', 'Do'], ['s', 'you'], ['v', 'have'], ['c', '<u>any</u> money']], { end: '?' })], ['There are some onions.', 'soru', sent([['v', 'Are'], ['s', 'there'], ['c', '<u>any</u> onions']], { end: '?' })],
    ].map(([a, t, b]) => reveal(`${en(a)} <small style="color:var(--ink-2)" lang="tr">(${t})</small>`, b)).join('')}</div>`,
    note: 'Any tek başına “hiç” demek değildir; olumsuzluğu don’t ya da isn’t verir. Beklenen hata: “I don’t have some milk.” Öğretmene not: teklif ve ricada soruda da some duyulur (“Do you want some tea?”). Yalnızca öğrenci sorarsa söyle.',
  }),
  slide({
    sec: 0, min: 2, title: `Fiyat: ${en('how much')}, sayı: ${en('how many')}`, lead: 'Doğru soruyu kur. Sonra resme bakıp cevap ver.',
    body: `<div class="qs" style="--n:4">${[
      [priced('bread', '8', 'Fiyatı 8 lira olan bir ekmek'), 'is the bread?', 'much', ['much', 'many']], [several('tomato', 3, 'Üç domates'), 'tomatoes are there?', 'many', ['much', 'many']],
      [several('waterBottle', 2, 'İki şişe su'), 'bottles are there?', 'many', ['much', 'many']], [priced('banana', '7', 'Fiyatı 7 lira olan bir muz'), 'is the banana?', 'much', ['much', 'many']],
    ].map(([art, b, ok, opts]) => `<div class="pq">${art}${choice({ before: 'How', after: b, ok, opts })}</div>`).join('')}</div>`,
    note: 'Cevaplar: “It is 8 lira.” / “There are three tomatoes.” Fiyatlar öğrencinin bildiği sayılardan seçildi (en çok 12). How many’den sonra isim çoğuldur. How much milk (ne kadar süt) kullanımını yalnızca öğrenci sorarsa söyle.',
  }),

  /* ---------------- VOCABULARY (10 dk) ---------------- */
  slide({
    sec: 1, min: 3, title: 'Mutfak alışverişi', lead: 'Dinle, tekrar et, anlamını tahmin et. Pembe hece daha güçlü okunur.',
    body: `<div class="cards" style="--n:4">${[
      ['tomato', 'to<b>ma</b>to', 'domates'], ['potato', 'po<b>ta</b>to', 'patates'], ['onion', '<b>on</b>ion', 'soğan'], ['banana', 'ba<b>na</b>na', 'muz'],
      ['butter', '<b>but</b>ter', 'tereyağı'], ['salt', 'salt', 'tuz'], ['oil', 'oil', 'sıvı yağ'], ['bottle', '<b>bot</b>tle', 'şişe'],
    ].map(([k, word, tr]) => wordCard({ art: food(k), word, tr })).join('')}</div>`,
    note: 'Her kartta sor: “Sayılır mı?” Sayılanlar tomato, potato, onion, banana, bottle; sayılmayanlar butter, salt, oil. Türkçede yağ tek kelimedir; İngilizcede butter ve oil ayrıdır.',
  }),
  slide({
    sec: 1, min: 2, title: 'Alışveriş kelimeleri', lead: 'Dinle, tekrar et, anlamını tahmin et.',
    body: `<div class="cards" style="--n:5">${[
      [buy(), 'buy', 'satın almak'], [need(), 'need', 'ihtiyacı olmak'], [food('money'), '<b>mo</b>ney', 'para'], [cheap(), 'cheap', 'ucuz'], [expensive(), 'ex<b>pen</b>sive', 'pahalı'],
    ].map(([art, word, tr]) => wordCard({ art, word, tr })).join('')}</div>
      <div class="tip"><p>“Süte ihtiyacım var.” = ${en('<b>I need some milk.</b>')} Türkçedeki “-e ihtiyacım var” İngilizcede tek fiildir.</p></div>`,
    note: 'Beklenen hata: “I need to milk”, “I have need”. Çevredeki eşyalarla sor: “Is your phone expensive?”',
  }),
  slide({
    sec: 1, min: 2, title: 'Resim ve kelime', lead: 'Önce resme, sonra adına dokun.',
    body: match([[food('oil'), 'oil', 'sıvı yağ'], [food('onion'), 'onion', 'soğan'], [need(), 'need', 'ihtiyacı olmak'], [food('salt'), 'salt', 'tuz'], [expensive(), 'expensive', 'pahalı'], [buy(), 'buy', 'satın almak']].map(([art, word, tr]) => ({ art, word, tr })), [3, 5, 1, 4, 0, 2]),
    note: 'Eşleşen her kelimeyle bir cümle iste: “I need some salt.” “I don’t have any oil.”',
  }),
  slide({
    sec: 1, min: 3, title: 'Sayılmayanı şişeyle, kiloyla say', lead: 'Kasada ne istediğini söyle, sonra dokun.',
    body: `<div class="pics">${[
      [food('milkBottle', 'Bir şişe süt'), 'I need <u>a bottle of</u> milk.'], [several('waterBottle', 2, 'İki şişe su'), 'I need <u>two bottles of</u> water.'], [scale('rice', 2, 'Terazide iki kilo pirinç'), 'I need <u>two kilos of</u> rice.'], [scale('tomato', 1, 'Terazide bir kilo domates'), 'I need <u>a kilo of</u> tomatoes.'],
    ].map(([art, a]) => reveal(art, a)).join('')}</div>`,
    note: 'Türkçede “bir şişe süt”, İngilizcede arada of vardır. Çoğul eki şişeye gelir: two bottles of water, “two bottle of waters” değil. Bitince öğrenci kendi iki ihtiyacını söylesin.',
  }),

  /* ---------------- READING (10 dk) ---------------- */
  slide({
    sec: 2, min: 2, title: 'Okumadan önce: Kerem’in buzdolabı ve listesi', lead: 'Bir cümle söyle, sonra dokun.',
    body: `<div class="pics">${[
      [fridge(['butter', 'onion', 'onion'], '', 'Buzdolabında tereyağı ve iki soğan'), 'Var', 'There is some butter.<br>There are two onions.'], [fridge(['butter', 'onion', 'onion'], 'potato', 'Buzdolabında patatesin yeri boş'), 'Yok', 'There aren’t any potatoes.'],
      [shoppingList([['potato'], ['oil'], ['salt'], ['bread']], 'Alışveriş listesi: patates, yağ, tuz, ekmek'), 'Liste', 'He needs some potatoes, oil, salt and bread.'], [cat('Bir kedi'), 'Pamuk', 'Pamuk likes milk.'],
    ].map(([art, n, a]) => reveal(`${art}<b lang="${n === 'Pamuk' ? 'en' : 'tr'}">${n}</b>`, a)).join('')}</div>`,
    note: 'Sonra sor: “Listede bir şey eksik mi?” Cevabı söyleme; metnin sonunda ortaya çıkacak.',
  }),
  slide({
    sec: 2, min: 5, title: en('Kerem needs some potatoes'), titleLang: 'en', lead: 'Önce dinle. Sonra sesli oku.',
    body: `<div class="read" style="font-size:.8em">${passage(text)}
    <div class="gloss">${shoppingList([['potato'], ['oil'], ['salt'], ['bread']], 'Alışveriş listesi')}<p><b lang="en">shop</b> dükkân</p><p><b lang="en">list</b> liste</p></div></div>`,
    note: 'Üçüncü paragraf konuşmadır: önce Kerem, sonra satıcı. İkinci okumada Kerem’i öğrenci, satıcıyı sen oku. 12 lira = twelve lira. Bitince sor: “Kerem neden koşuyor?”',
  }),
  slide({
    sec: 2, min: 3, title: 'Doğru mu, yanlış mı?', lead: 'Cevabı metinde bul. Yanlış cümleyi düzelt.',
    body: `<div style="font-size:.84em">${withText(text, `<div class="qs" style="--n:2">${[
      { s: 'Kerem has some butter.', ok: true }, { s: 'He needs six potatoes.', ok: false, fix: 'He needs four potatoes.' }, { s: 'The potatoes are expensive.', ok: false, fix: 'The potatoes are cheap.' },
      { s: 'Kerem buys some oil.', ok: true }, { s: 'He has some milk.', ok: false, fix: 'He doesn’t have any milk.' }, { s: 'Pamuk is happy.', ok: false, fix: 'Pamuk isn’t happy.' },
    ].map(trueFalse).join('')}</div>`)}</div>`,
    note: 'Cevabın yerini kalemle işaretlet. Beşinci sorudaki düzeltmede some → any değişimini ayrıca sor. Sonra konuş: Kerem neden yeniden dükkâna gidiyor?',
  }),

  /* ---------------- SPEAKING (10 dk) ---------------- */
  slide({
    sec: 3, min: 5, title: 'Kendini anlat: Mutfağında ne var?', lead: 'İki kez söyle: önce bakarak, sonra fiiller gizliyken.',
    body: `<div class="fade" data-w="fade" data-level="1"><div class="seg" role="group" aria-label="Yardım düzeyi"><button type="button" data-l="1" aria-pressed="true">1. Bakarak</button><button type="button" data-l="2" aria-pressed="false">2. Fiiller gizli</button></div>
      <div class="lines" style="font-size:1.26em">${[
        [['s', 'There'], ['v', 'is'], ['c', 'some <span class="blank"></span> in my fridge']], [['s', 'There'], ['n', 'aren’t'], ['c', 'any <span class="blank"></span> in my kitchen']],
        [['s', 'I'], ['n', 'don’t'], ['v', 'have'], ['c', 'any <span class="blank"></span> at home']], [['s', 'I'], ['v', 'need'], ['c', 'some <span class="blank"></span> today']], [['s', 'I'], ['v', 'buy'], ['c', '<span class="blank"></span> every week']],
      ].map((p) => sent(p)).join('')}</div>
      <div class="bank" lang="en">${['milk', 'butter', 'cheese', 'bread', 'rice', 'oil', 'salt', 'eggs', 'tomatoes', 'potatoes', 'onions', 'bananas'].map((w) => `<span>${w}</span>`).join('')}</div></div>`,
    note: 'İlk cümlede is olduğu için sayılmayan isim (milk), ikincide aren’t olduğu için çoğul isim (eggs) gelir. Beklenen hata: “There is some eggs.” Hataları turun sonunda düzelt.',
  }),
  slide({
    sec: 3, min: 5, title: 'Dükkânda', lead: 'Ne diyeceğini söyle, sonra dokun. Bitince fiyat tahtasına bakarak kendi alışverişini yap.',
    body: `<div class="two" style="align-items:start"><div style="height:12em">${priceBoard([['bread', '8'], ['egg', '5'], ['milkBottle', '12'], ['tomato', '4'], ['butter', '11'], ['banana', '7']], 'Fiyatlar: ekmek 8, yumurta 5, süt 12, domates 4, tereyağı 11, muz 7 lira')}</div>
      <div class="stack" style="font-size:.84em">${[
        ['<b>Müşteri:</b> Domates sor.', 'Do you have any tomatoes?'], ['<b>Satıcı:</b> Kaç tane, sor.', 'How many tomatoes do you want?'], ['<b>Müşteri:</b> Altı tane iste.', 'Six, please.'], ['<b>Müşteri:</b> Sütün fiyatını sor.', 'How much is the milk?'],
        ['<b>Satıcı:</b> Fiyatı söyle.', 'It is 12 lira.'], ['<b>Satıcı:</b> Pirinç yok, söyle.', 'We don’t have any rice.'],
      ].map(([a, b]) => reveal(a, b)).join('')}</div></div>`,
    note: 'İlk turda satıcı sensin, ikinci turda öğrenci. Sonra serbest: öğrencinin 40 lirası var, tahtadan seçsin. Fiyat ve sayı sorularını karıştırırsa much / many’ye dön.',
  }),

  /* ---------------- PRACTICE (10 dk) ---------------- */
  slide({
    sec: 4, min: 3, title: 'Kelimeleri sıraya koy', lead: 'Kelimelere sırayla dokun. Geri almak için tekrar dokun.',
    body: `<div class="qs" style="--n:2">${[
      { tr: 'Biraz tuza ihtiyacımız var.', words: [['c', 'salt'], ['v', 'need'], ['c', 'some'], ['s', 'we']], accept: 'we need some salt' },
      { tr: 'Buzdolabında hiç yumurta yok.', words: [['c', 'any'], ['s', 'there'], ['c', 'the'], ['c', 'eggs'], ['c', 'fridge'], ['n', 'aren’t'], ['c', 'in']], accept: ['there aren’t any eggs in the fridge', 'in the fridge there aren’t any eggs'] },
      { tr: 'Hiç paran var mı?', words: [['s', 'you'], ['c', 'money'], ['v', 'do'], ['c', 'any'], ['v', 'have']], accept: 'do you have any money' },
      { tr: 'Bu tereyağı ne kadar?', words: [['v', 'is'], ['s', 'butter'], ['c', 'much'], ['s', 'this'], ['c', 'how']], accept: 'how much is this butter' },
    ].map(order).join('')}</div>`,
    note: 'Some ve any her zaman ismin hemen önündedir. Biten cümleyi sesli okut; son iki cümle sorudur.',
  }),
  slide({
    sec: 4, min: 2, title: 'Hatayı bul ve düzelt', lead: 'Cümlede yanlış olan ne? Kalemle düzelt, sonra dokun.',
    body: `<div class="stack" style="font-size:1.1em">${[
      ['I don’t have some milk.', 'I don’t have <u>any</u> milk.'], ['We need two breads.', 'We need <u>some bread</u>.'], ['I need a money.', 'I need <u>some</u> money.'], ['How much onions do you want?', 'How <u>many</u> onions do you want?'], ['There is some tomatoes.', 'There <u>are</u> some tomatoes.'],
    ].map(([a, b]) => reveal(en(a), b)).join('')}</div>`,
    note: 'Sırayla: olumsuzda any; bread sayılmaz; money sayılmaz; sayılan isimle how many; çoğulla are. Her düzeltmenin nedenini Türkçe söylesin.',
  }),
  slide({
    sec: 4, min: 4, title: 'Şimdi sen yaz', lead: 'Kalemle ya da klavyeyle yaz. Sonra kutuya dokunup karşılaştır.',
    body: `<ul class="write">${[['Dört soğana ihtiyacım var.', 'I need four onions.'], ['Hiç paramız yok.', 'We don’t have any money.'], ['Biraz peynir var.', 'There is some cheese.'], ['Bu yağ ne kadar?', 'How much is this oil?'], ['İki şişe su istiyorum.', 'I want two bottles of water.']]
      .map(([a, b]) => `<li><span>${a}</span><input type="text" lang="en" aria-label="${a} İngilizcesi" autocomplete="off" autocapitalize="off" spellcheck="false">${reveal('<span class="vh">Cevabı göster</span>', b)}</li>`).join('')}</ul>`,
    note: 'Üçüncü cümle “We have some cheese” ya da “I have some cheese” de olabilir. Türkçedeki “var” iki yapıyla karşılanır: there is ve have.',
  }),
  slide({
    sec: 4, min: 1, title: 'Ödev ve sonraki ders',
    body: `<div class="stack" style="justify-items:start;gap:.8em"><p>10 test sorusu ve 5 yazma görevi. Yaklaşık 20 dakika.</p><a class="act" href="#odev" data-a="odev">Ödeve geç</a><p style="color:var(--ink-2)"><b>Sonraki ders:</b> ${meta.next}</p></div>`,
    note: 'Ödevi birlikte aç ve ilk soruyu örnek olarak çözün.',
  }),
];
