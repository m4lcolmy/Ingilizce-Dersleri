import { kin } from '../../src/lib/art/insanlar.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 9. ve 10. sorular Ders 4 ve 5 tekrarıdır. */
export const mc = [
  { q: `“Kız kardeşim bir öğrenci.” ${e('___ sister is a student.')}`, opts: ['I', 'My', 'I’m'], ok: 1, why: '“-m” eki yerine isimden önce my gelir: my sister = kız kardeşim.' },
  { q: e('This is Zeynep. ___ brother is a chef.'), opts: ['His', 'She', 'Her'], ok: 2, why: 'Sahibi Zeynep’tir ve kadındır: her. Kardeşin erkek olması seçimi değiştirmez.' },
  { q: e('This is Murat. ___ wife is a doctor.'), opts: ['His', 'Her', 'He'], ok: 0, why: 'Sahibi Murat’tır ve erkektir: his wife = onun karısı.' },
  { q: e('We are students. ___ teacher is Murat.'), opts: ['We', 'Our', 'Your'], ok: 1, why: 'We → our: our teacher = öğretmenimiz.' },
  { q: e('This is my cat. ___ name is Pamuk.'), opts: ['Its', 'It’s', 'It'], ok: 0, why: 'Its = onun. It’s ise “it is” demektir ve buraya uymaz.' },
  { q: `“Sen benim arkadaşımsın.” ${e('___ my friend.')}`, opts: ['Your', 'You', 'You’re'], ok: 2, why: 'Cümlenin fiili gerekir: you are = you’re. Your ise “senin” demektir.' },
  { q: `Resimde Elif konuşuyor: ${e('“Murat is my ___.”')}`, art: kin('husband', 'Konuşan Elif ve çerçeve içinde eşi Murat'), opts: ['husband', 'wife', 'son'], ok: 0, why: 'husband = koca. Murat’ın gözünden Elif ise wife’tır.' },
  { q: `Murat ve Elif söylüyor: ${e('“Defne is our ___.”')}`, opts: ['son', 'daughter', 'sister'], ok: 1, why: 'daughter = kız evlat, son = oğul.' },
  { q: `Anahtarlar elinde. ${e('___ are my keys.')}`, opts: ['This', 'That', 'These'], ok: 2, why: 'Yakında ve birden fazla: these. These ile are kullanılır.' },
  { q: e('It is ___ umbrella.'), opts: ['an', 'a', 'two'], ok: 0, why: 'Umbrella ünlü sesle başlar: an umbrella. Two ile isim çoğul olurdu.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 3 ve 5 tekrarıdır. */
export const open = [
  { q: `Boşluğa ${e('my, your, his, her, its, our')} ya da ${e('their')} yaz.`, items: [e('Elif is a doctor. ___ husband is a teacher.'), e('They are students. ___ classroom is big.'), e('I am Can. ___ father is a driver.')], lines: 1,
    answers: ['Her', 'Their', 'My'], points: 3 },
  { q: 'İngilizcesini yaz.', items: ['Annem uzun boylu.', 'Onun (Kerem) çantası eski.', 'Dedeniz yorgun mu?'], lines: 1,
    answers: ['My mother is tall.', 'His bag is old.', 'Is your grandfather tired?'], points: 3 },
  { q: 'Yanlışı düzelt ve cümleyi yeniden yaz.', items: [e('This is my a phone.'), e('Zeynep and his mother are happy.'), e('It’s name is Pamuk.')], lines: 1,
    answers: ['This is my phone.', 'Zeynep and her mother are happy.', 'Its name is Pamuk.'], points: 3 },
  { q: 'Cümleyi soruya çevir.', items: [e('She is your sister.'), e('These are their bags.')], lines: 1,
    answers: ['Is she your sister?', 'Are these their bags?'], points: 4, rubric: 'Her soru 2 puan: doğru sıra 1,5, büyük harf ve soru işareti 0,5 puan.' },
  { q: `Aileni anlat. En az beş cümle yaz. Bir cümlede ${e('his')}, bir cümlede ${e('her')} kullan. İsimleri değiştirebilirsin.`, items: [''], lines: 6,
    answers: ['My family is big. My father is a driver. His name is Orhan. My mother is a teacher. Her name is Ayşe. My brother is not a student.'], points: 7,
    rubric: 'Beş cümle 2, doğru his 1, doğru her 1, aile kelimeleri 1, doğru am/is/are ve sıra 1, büyük harf ve nokta 1 puan. Öğrencinin gerçek bilgileri farklı olabilir.' },
];

export const mistakes = [
  ['Zeynep and his brother', 'Zeynep and her brother', 'Türkçede ikisi de “onun”dur; öğrenci akrabanın cinsiyetine bakar. Sahibin adını daire içine aldır, seçimi ona göre yaptır.'],
  ['my a book', 'my book', 'Öğrenci a’yı isimden ayrılmaz sanır. A ile my aynı yere oturur, yalnızca biri kullanılır.'],
  ['I mother is a teacher.', 'My mother is a teacher.', 'Zamir ile sahiplik kelimesi karışır. Arkasından isim geliyorsa my, fiil geliyorsa I.'],
  ['It’s name is Pamuk.', 'Its name is Pamuk.', 'Söyleyiş aynıdır. Cümleyi “it is name” diye okut; anlam bozuluyorsa kesme işareti yoktur.'],
  ['My childs are young.', 'My children are young.', 'Child düzensiz çoğul alır: children. Fiil de are olur.'],
];
