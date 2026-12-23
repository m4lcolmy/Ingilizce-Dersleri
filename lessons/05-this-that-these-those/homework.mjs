import { thing, pointAt } from '../../src/lib/art/esyalar.mjs';
/* Ödevde resim karedir: yakın sahnenin sağındaki boşluğu kırp */
const crop = (art) => art.replace('0 0 380 204', '0 0 256 204');
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. ve 9. sorular Ders 3 ve 4 tekrarıdır. */
export const mc = [
  { q: `Resme bak: ${e('___ is a chair.')}`, art: crop(pointAt('chair', {}, 'Yakındaki sandalyeyi gösteren adam')), opts: ['That', 'These', 'This'], ok: 2, why: 'Sandalye yakında ve bir tane: this.' },
  { q: `Resme bak: ${e('___ are books.')}`, art: pointAt('book', { far: true, n: 2 }, 'Uzaktaki iki kitabı gösteren adam'), opts: ['Those', 'These', 'That'], ok: 0, why: 'Kitaplar uzakta ve iki tane: those.' },
  { q: e('These ___ new computers.'), opts: ['is', 'are', 'am'], ok: 1, why: 'These çoğuldur, are ile kullanılır.' },
  { q: '“Bu kapılar eski.” cümlesinin İngilizcesi hangisi?', opts: ['This doors are old.', 'These door is old.', 'These doors are old.'], ok: 2, why: 'Üç parça da çoğul olur: these, doors, are.' },
  { q: `${e('What are those?')} Doğru cevap hangisi?`, opts: ['They are lamps.', 'It is a lamp.', 'Those is lamps.'], ok: 0, why: 'Those çoğuldur; cevapta they are gelir.' },
  { q: `${e('<b>clock</b>')} ne demek?`, opts: ['kol saati', 'duvar saati', 'resim'], ok: 1, why: 'clock = duvar saati. Kol saati: watch, resim: picture.', optLang: 'tr' },
  { q: `Yazı yazmak için hangisi gerekir?`, opts: ['window', 'door', 'pencil'], ok: 2, why: 'pencil = kurşun kalem. window = pencere, door = kapı.' },
  { q: e('That is ___ old table.'), opts: ['a', 'an', 'two'], ok: 1, why: 'Old ünlü sesle başlar: an old table.' },
  { q: `${e('Is Murat a student?')} (Murat bir öğretmen.)`, opts: ['No, he isn’t.', 'Yes, he is.', 'No, it isn’t.'], ok: 0, why: 'Murat öğretmen, cevap hayır. Murat = he: No, he isn’t.' },
  { q: `${e('“This is a small classroom. These chairs are old, but that computer is new.”')}<br>Hangisi doğru?`, opts: ['Sandalyeler yeni.', 'Bilgisayar yeni.', 'Sınıf büyük.'], ok: 1, why: 'that computer is new = şu bilgisayar yeni. Sandalyeler eski, sınıf küçük.', optLang: 'tr' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 4 tekrarıdır. */
export const open = [
  { q: `Çoğul yap. Örnek: ${e('This is a pen. These are pens.')}`, items: [e('This is a desk.'), e('That is a window.'), e('This box is old.')], lines: 1,
    answers: ['These are desks.', 'Those are windows.', 'These boxes are old.'], points: 3 },
  { q: 'Soruya cevap ver. Resimdeki eşyayı kullan.', art: thing('lamp', 'Bir lamba'), items: [e('What is this?'), e('Is this a clock?')], lines: 1,
    answers: ['It is a lamp. / It’s a lamp.', 'No, it isn’t. / No, it’s not. It is a lamp.'], points: 3, rubric: 'Her cevap 1,5 puan. İlk cevapta “This is a lamp” anlaşılır ama 0,5 puan kır.' },
  { q: 'İngilizceye çevir.', items: ['Şu bir resim.', 'Bunlar yeni defterler.', 'Şu sandalyeler küçük.'], lines: 1,
    answers: ['That is a picture. / That’s a picture.', 'These are new notebooks.', 'Those chairs are small.'], points: 4, rubric: 'İlk iki cümle 1’er, son cümle 2 puan.' },
  { q: 'Her satırda bir hata var. Doğrusunu yaz.', items: [e('three watch'), e('It is a egg.'), e('They are bags big.')], lines: 1,
    answers: ['three watches', 'It is an egg. / It’s an egg.', 'They are big bags. / They’re big bags.'], points: 3 },
  { q: `Odandaki eşyaları anlat. En az beş cümle yaz. ${e('This, that, these')} ve ${e('those')} kelimelerinin her birini en az bir kez kullan. Bir cümle olumsuz olsun.`, items: [''], lines: 6,
    answers: ['This is a desk. These are notebooks. That is an old lamp. Those chairs are not new. This computer is good.'], points: 7,
    rubric: 'Beş cümle 2, dört işaret kelimesi 2, doğru tekil/çoğul 2, olumsuz cümle 1 puan. Öğrencinin gerçek eşyaları farklı olabilir.' },
];

export const mistakes = [
  ['These is pencils.', 'These are pencils.', 'Türkçede “bunlar kalem” cümlesinde fiil görünmez; öğrenci en alışık olduğu is’i koyar.'],
  ['This desks', 'these desks', '“Bu sıralar” derken bu değişmez. İngilizcede this de çoğul olur. Elinle bir ve iki göstererek değiştirin.'],
  ['This is a chairs.', 'These are chairs.', 'Üç parçadan yalnızca biri değişmiştir. Üç rengi birlikte değiştirtin.'],
  ['What is this? This is a lamp.', 'What is this? It is a lamp.', 'Anlaşılır, ama doğal cevap it ile başlar. Çoğulda they gelir.'],
];
