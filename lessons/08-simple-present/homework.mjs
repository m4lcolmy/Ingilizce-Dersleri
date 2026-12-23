import { man } from '../../src/lib/art.mjs';
import { act } from '../../src/lib/art/rutinler.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. ve 9. sorular Ders 6-7 tekrarıdır. */
export const mc = [
  { q: `“Ben yedide kalkarım.” ${e('I ___ at seven o’clock.')}`, opts: ['get up', 'am get up', 'up get'], ok: 0, why: 'Get up bir hareket fiilidir; yanında am kullanılmaz.' },
  { q: e('They ___ to school every day.'), opts: ['are go', 'go', 'are'], ok: 1, why: 'Gitmek bir harekettir: They go. Fiil varken are gelmez.' },
  { q: e('We ___ tired in the evening.'), opts: ['go', 'have', 'are'], ok: 2, why: 'Tired bir sıfattır, cümlede hareket yok. Bu yüzden are gerekir.' },
  { q: e('I have breakfast ___ eight o’clock.'), opts: ['in', 'at', 'the'], ok: 1, why: 'Saatten önce at kullanılır.' },
  { q: `“Ben sabahleyin ders çalışırım.” ${e('I study ___.')}`, opts: ['in the morning', 'at morning', 'in the every morning'], ok: 0, why: 'Sabahleyin = in the morning. Bu kalıp hep the ile söylenir.' },
  { q: `Resme bak: ${e('We ___ every evening.')}`, art: act('cook', 'Ocağın başında yemek pişiren bir adam'), opts: ['read', 'cook', 'wash'], ok: 1, why: 'Resimde ocak ve tava var: cook = yemek pişirmek.' },
  { q: '“Biz her akşam televizyon izleriz.” cümlesinin İngilizcesi hangisi?', opts: ['We every evening TV watch.', 'We are watch TV every evening.', 'We watch TV every evening.'], ok: 2, why: 'Sıra: özne + fiil + kalan. Fiil öznenin hemen arkasındadır.' },
  { q: e('Elif is married. ___ husband is a teacher.'), opts: ['Her', 'His', 'Its'], ok: 0, why: 'Elif = she. Onun kocası: her husband.' },
  { q: e('Can ___ curly hair.'), opts: ['have', 'has', 'is'], ok: 1, why: 'Can = he. He ile has kullanılır: He has curly hair.' },
  { q: `${e('“We get up at six o’clock. We have breakfast and go to work. We come home at five o’clock.”')}<br>Hangisi doğru?`, opts: ['They come home at six o’clock.', 'They go to work in the evening.', 'They get up at six o’clock.'], ok: 2, why: 'Metinde “we get up at six o’clock” yazıyor. Altıda kalkıyor, beşte eve geliyorlar.' },
];

/* 4. görev Ders 6-7 tekrarıdır. */
export const open = [
  { q: 'Cümledeki hatayı düzelt ve yeniden yaz.', items: [e('I am go to work.'), e('We lunch eat.'), e('They come to home.')], lines: 1,
    answers: ['I go to work.', 'We eat lunch.', 'They come home.'], points: 3 },
  { q: `Kelimelerle cümle kur. Eksik olan <b lang="en">at</b> ya da <b lang="en">in the</b> parçasını ekle.`, items: [e('we / study / evening'), e('they / get up / six o’clock'), e('I / go to bed / ten o’clock')], lines: 1,
    answers: ['We study in the evening.', 'They get up at six o’clock.', 'I go to bed at ten o’clock.'], points: 3 },
  { q: 'İngilizcesini yaz.', items: ['Biz her gün kitap okuruz.', 'Onlar sabahleyin yıkanır.', 'Ben akşamleyin açım.'], lines: 1,
    answers: ['We read a book every day. / We read books every day.', 'They wash in the morning.', 'I am hungry in the evening. / I’m hungry in the evening.'], points: 3 },
  { q: `Resme bak. Can hakkında iki cümle yaz. Birinde ${e('has')}, öbüründe ${e('his')} kullan.`, art: c('can', 'happy', 'Kıvırcık kahverengi saçlı bir öğrenci'), items: [''], lines: 2,
    answers: ['He has curly hair. His hair is brown.'], points: 4, rubric: 'Has cümlesi 2 puan, his cümlesi 2 puan. “His bag is black”, “His brother is a chef” gibi doğru cümleler de kabul edilir.' },
  { q: 'Bir gününü anlat. En az altı cümle yaz. En az iki cümlede saat, bir cümlede de duygun olsun.', items: [''], lines: 6,
    answers: ['I get up at seven o’clock. I wash and I have breakfast. I go to school every day. I come home at four o’clock. I am tired in the evening. I watch TV. I go to bed at eleven o’clock.'], points: 7,
    rubric: 'Altı cümle 3, iki saat 1, duygu cümlesi 1, doğru sıra ve fiilin yanında am olmaması 1, büyük harf ve nokta 1 puan. Öğrencinin gerçek günü farklı olabilir.' },
];

export const mistakes = [
  ['I am go to work.', 'I go to work.', 'İlk yedi derste her cümlede am/is/are vardı. “Hareket var mı?” diye sor; varsa am’in üstünü çizdir.'],
  ['I at seven get up.', 'I get up at seven.', 'Türkçede fiil sondadır. Mavi parçanın hemen arkasına pembe parçayı koydur.'],
  ['I tired.', 'I am tired.', '“Am kullanma” kuralı bu kez fazla genellenir. Sıfat ve meslekte am kalır.'],
  ['I come to home.', 'I come home.', 'Go to work, go to school örneğinden taşınır. Home ile to kullanılmaz.'],
];
