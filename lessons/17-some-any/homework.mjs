import { priced, several, shoppingList, catUnder, nestCat } from '../../src/lib/art/yiyecekler.mjs';
import { cat } from '../../src/lib/art.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* 8. ve 9. sorular eski konulardandır (Ders 15 ve 16). */
export const mc = [
  { q: e('I don’t have ___ butter.'), opts: ['some', 'a', 'any'], ok: 2, why: 'Olumsuz cümlede any kullanılır. Butter sayılmadığı için a almaz.' },
  { q: e('We need ___ bread and three onions.'), opts: ['some', 'two', 'a'], ok: 0, why: 'Bread sayılmaz: a ya da two almaz. Olumlu cümlede some bread denir.' },
  { q: e('Are there ___ potatoes in the kitchen?'), opts: ['much', 'any', 'a'], ok: 1, why: 'Soruda any kullanılır: any potatoes.' },
  { q: `Resme bak. Fiyatı nasıl sorarsın?`, art: priced('butter', '11', 'Üstünde 11 lira yazan etiketli tereyağı'), opts: [e('How many is it?'), e('How is it?'), e('How much is it?')], ok: 2, why: 'Fiyat how much ile sorulur. How many sayı sorar.' },
  { q: `Resme bak: ${e('There are three ___.')}`, art: several('tomato', 3, 'Üç domates'), opts: ['tomatoes', 'tomato', 'potatoes'], ok: 0, why: 'Üç tane olduğu için çoğul: tomatoes. Potatoes patates demektir.' },
  { q: 'Hangisi doğru?', opts: [e('two bottle of waters'), e('two bottles of water'), e('two waters bottle')], ok: 1, why: 'Çoğul eki şişeye gelir, arada of olur: two bottles of water.' },
  { q: e('This watch is 20 000 lira. It is very ___.'), opts: ['cheap', 'hungry', 'expensive'], ok: 2, why: 'expensive = pahalı, cheap = ucuz.' },
  { q: `Resme bak: ${e('The cat is ___ the table.')}`, art: catUnder('Masanın altında oturan bir kedi', nestCat(cat())), opts: ['under', 'behind', 'between'], ok: 0, why: 'under = altında. Behind: arkasında, between: arasında.' },
  { q: e('Elif ___ very well, but Can can’t drive.'), opts: ['can swims', 'can swim', 'cans swim'], ok: 1, why: 'Can hiç değişmez ve ondan sonra yalın fiil gelir: can swim.' },
  { q: `${e('“Ali needs some rice and two kilos of meat. He has some salt, but he doesn’t have any oil.”')}<br>Ali’de ne var?`, opts: ['Yağ', 'Tuz', 'Et'].map((x) => `<span lang="tr">${x}</span>`), ok: 1, why: '“He has some salt” yazıyor. Et ve pirinç gerekiyor, yağ hiç yok.' },
];

/* 3. görevin bir bölümü ve 4. görev eski konudandır (Ders 10, 15 ve 16). */
export const open = [
  { q: `Boşluğa ${e('a, an, some')} ya da ${e('any')} yaz.`, items: [e('I need ___ salt.'), e('There aren’t ___ eggs.'), e('She has ___ apple in her bag.'), e('Do you have ___ money?')], lines: 1,
    answers: ['some', 'any', 'an', 'any'], points: 4 },
  { q: 'Cümleyi olumsuz yap.', items: [e('We have some oil.'), e('There is some cheese in the fridge.'), e('I need some onions.')], lines: 1,
    answers: ['We don’t have any oil.', 'There isn’t any cheese in the fridge.', 'I don’t need any onions.'], points: 3, rubric: 'Olumsuzluk 0,5 puan, any 0,5 puan.' },
  { q: 'İngilizceye çevir.', items: ['Bu muzlar ne kadar?', 'Kaç şişe süt istiyorsun?', 'Bankanın yanında ucuz bir dükkân var.'], lines: 1,
    answers: ['How much are these bananas?', 'How many bottles of milk do you want?', 'There is a cheap shop next to the bank.'], points: 6 },
  { q: `Yapabildiğin iki şeyi ve yapamadığın bir şeyi yaz. ${e('Can')} ve ${e('can’t')} kullan.`, items: [''], lines: 2,
    answers: ['I can swim and I can ride a bike. I can’t play the piano.'], points: 3 },
  { q: `Listeye bak ve bir alışveriş mesajı yaz. En az beş cümle: evde ne var, ne yok, neye ihtiyacın var, kaç tane?`, art: shoppingList([['egg'], ['milkBottle'], ['potato'], ['bread']], 'Alışveriş listesi: yumurta, süt, patates, ekmek'), items: [''], lines: 6,
    answers: ['Hello! We have some butter and some cheese at home. We don’t have any milk. There aren’t any eggs. We need six eggs and two bottles of milk. We need some bread and a kilo of potatoes, too.'], points: 4,
    rubric: 'Beş cümle 1, doğru some 1, doğru any 1, sayılan ve sayılmayan isimlerin doğru kullanımı 1 puan.' },
];

export const mistakes = [
  ['I don’t have some milk.', 'I don’t have any milk.', 'Türkçede “biraz sütüm yok” denmez ama öğrenci some’ı her cümlede kullanır. Olumsuz ve soruda any.'],
  ['two breads', 'some bread', 'Türkçede “iki ekmek” deriz. İngilizcede bread sayılmaz.'],
  ['I need a money.', 'I need some money.', 'Money sayılmaz; sayılan liradır.'],
  ['two kilo tomato', 'two kilos of tomatoes', 'Türkçede sayıdan sonra çoğul eki yoktur, “of” karşılığı da yoktur.'],
  ['How much eggs?', 'How many eggs?', 'Türkçedeki “ne kadar” hem fiyat hem miktar sorar. Sayılan isimle how many kullanılır.'],
];
