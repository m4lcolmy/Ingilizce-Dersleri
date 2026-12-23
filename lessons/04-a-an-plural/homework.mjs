import { man } from '../../src/lib/art.mjs';
import { thing, things } from '../../src/lib/art/esyalar.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. ve 9. sorular Ders 2 ve 3 tekrarıdır. */
export const mc = [
  { q: e('It is ___ umbrella.'), opts: ['a', 'an', 'two'], ok: 1, why: 'Umbrella ünlü sesle başlar: an umbrella. Two olsaydı kelime umbrellas olurdu.' },
  { q: '“iki kitap” İngilizcede nasıl söylenir?', opts: ['two book', 'a two books', 'two books'], ok: 2, why: 'Sayı birden büyükse isim -s alır: two books. Çoğulda a yoktur.' },
  { q: `Resme bak: ${e('They are ___.')}`, art: things('watch', 2, 'İki kol saati'), opts: ['watches', 'watch', 'boxes'], ok: 0, why: 'İki kol saati var. Watch, -ch ile bittiği için -es alır: watches.' },
  { q: e('It is ___ old key.'), opts: ['a', 'an', 'one an'], ok: 1, why: 'Hemen arkasındaki kelime old, ünlü sesle başlar: an old key. Yalnız key olsaydı “a key” olurdu.' },
  { q: `${e('one man, two ___')}`, opts: ['mans', 'man', 'men'], ok: 2, why: 'Man kelimesi -s almaz, içi değişir: two men.' },
  { q: `${e('<b>wallet</b>')} ne demek?`, opts: ['cüzdan', 'bilet', 'çanta'], ok: 0, why: 'wallet = cüzdan. Bilet: ticket, çanta: bag.', optLang: 'tr' },
  { q: '“O küçük bir kutu.” cümlesinin İngilizcesi hangisi?', opts: ['It is a box small.', 'It is a small box.', 'It is small a box.'], ok: 1, why: 'Sıra: a + sıfat + isim: a small box.' },
  { q: `${e('Are you from Italy?')} Doğru cevap hangisi?`, opts: ['No, I am.', 'Yes, I not.', 'No, I’m not.'], ok: 2, why: 'Hayır derken olumsuz kısa cevap verilir: No, I’m not.' },
  { q: `Resme bak: ${e('He ___ a driver. He is a chef.')}`, art: man({ ...cast.ali, mood: 'happy' }, 'Başlıklı bir aşçı'), opts: ['isn’t', 'is', 'aren’t'], ok: 0, why: 'Resimdeki kişi aşçı, şoför değil: He isn’t a driver.' },
  { q: `${e('“In my bag: a phone, two apples and three pens.”')}<br>Bu çantada ne var?`, opts: ['bir elma', 'iki elma', 'iki kalem'], ok: 1, why: 'two apples = iki elma. Kalemler üç tane: three pens.', optLang: 'tr' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 3 tekrarıdır. */
export const open = [
  { q: `${e('a')} ya da ${e('an')} ile yaz.`, items: ['yumurta', 'telefon', 'eski çanta'], lines: 1,
    answers: ['an egg', 'a phone', 'an old bag'], points: 3 },
  { q: `Çoğul yap. Örnek: ${e('It is a pen. They are pens.')}`, items: [e('It is a box.'), e('It is an orange.'), e('She is a student.')], lines: 1,
    answers: ['They are boxes. / They’re boxes.', 'They are oranges. / They’re oranges.', 'They are students. / They’re students.'], points: 3 },
  { q: 'Resme bak. İki cümle yaz: Bu eşya ne? Eski mi, yeni mi?', art: thing('oldPhone', 'Eski bir telefon'), items: [''], lines: 2,
    answers: ['It is a phone. It is old. / It is an old phone. It is not new.'], points: 4, rubric: 'Eşya cümlesi 2 puan, sıfat cümlesi 2 puan. “an old phone” tek cümlede doğru kurulduysa 3 puan ver.' },
  { q: 'Soru yap.', items: [e('It is a new watch.'), e('They are from Germany.'), e('You are a teacher.')], lines: 1,
    answers: ['Is it a new watch?', 'Are they from Germany?', 'Are you a teacher?'], points: 3 },
  { q: `Çantandaki ya da masandaki eşyaları anlat. ${e('“In my bag: …”')} ile başla ve en az dört eşya yaz. Sonra iki eşya için birer cümle kur (${e('It is … / They are …')}).`, items: [''], lines: 6,
    answers: ['In my bag: a phone, two books, three keys and an umbrella. It is an old phone. They are not big books.'], points: 7,
    rubric: 'Dört eşya 2, doğru a/an 2, doğru çoğul 1, iki cümle 2 puan. Öğrencinin gerçek eşyaları farklı olabilir.' },
];

export const mistakes = [
  ['two book', 'two books', 'Türkçede sayıdan sonra çoğul eki gelmez. “İki kitap, two books” diye çift çift söyletin.'],
  ['It is a apple.', 'It is an apple.', 'Türkçedeki tek “bir” yüzünden an unutulur. Kelimeyi an ile birlikte söyletin: an apple, an egg.'],
  ['It is phone.', 'It is a phone.', '“O telefon” derken bir kullanılmaz. İngilizcede tek eşyanın önü boş kalmaz.'],
  ['They are a boxes.', 'They are boxes.', 'a ve an “bir tane” demektir, çoğulda kullanılmaz.'],
  ['an key', 'a key', 'Öğrenci Türkçe “anahtar” kelimesinin ilk sesine bakar. İngilizce kelimeyi önce sesli söyletin.'],
];
