import { man } from '../../src/lib/art.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. ve 9. sorular Ders 1 tekrarıdır. */
export const mc = [
  { q: `“Ben aç değilim.” ${e('I ___ hungry.')}`, opts: ['am not', 'not am', 'not'], ok: 0, why: 'Önce am, arkasından not: I am not hungry. Not, am’in yerine geçmez.' },
  { q: e('They ___ old. They are young.'), opts: ['isn’t', 'aren’t', 'am not'], ok: 1, why: 'They ile are kullanılır: are not = aren’t.' },
  { q: e('It ___ cold today. It is hot.'), opts: ['is not', 'are not', 'not is'], ok: 0, why: 'It ile is kullanılır, not is’ten sonra gelir.' },
  { q: `${e('I am not')} kısaca nasıl yazılır?`, opts: ['I amn’t', 'Im not', 'I’m not'], ok: 2, why: 'I am = I’m. Amn’t kullanılmaz; kesme işareti de unutulmaz.' },
  { q: `${e('<b>big</b>')} kelimesinin zıddı hangisi?`, opts: ['small', 'young', 'bad'], ok: 0, why: 'big = büyük, small = küçük. Young: genç, bad: kötü.' },
  { q: `${e('He is not <b>old</b>. He is ___.')}`, opts: ['new', 'young', 'short'], ok: 1, why: 'Kişi için old = yaşlı, zıddı young. New eşyalar için kullanılır.' },
  { q: '“O (Zeynep) uzun boylu değil.” cümlesinin İngilizcesi hangisi?', opts: ['He is not tall.', 'She is not tall.', 'She not is tall.'], ok: 1, why: 'Zeynep = she. Sıra: she + is + not.' },
  { q: e('We ___ tired today.'), opts: ['am', 'is', 'are'], ok: 2, why: 'Am, is, are arasından we ile are kullanılır.' },
  { q: `Resme bak: ${e('He is a ___.')}`, art: c('hasan', 'neutral', 'Beyaz önlüklü ve stetoskoplu bir adam'), opts: ['driver', 'doctor', 'chef'], ok: 1, why: 'Beyaz önlüğü ve stetoskopu var: doctor = doktor.' },
  { q: `${e('“Kerem is a driver. He is tall. He is tired, but he is not hungry.”')}<br>Kerem için hangisi doğru?`, opts: ['He isn’t tall.', 'He is hungry.', 'He isn’t hungry.'], ok: 2, why: 'Metinde “he is not hungry” yazıyor. Kerem uzun boylu ve yorgun.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 1 tekrarıdır. */
export const open = [
  { q: 'Cümleyi olumsuz yap.', items: [e('I am tired.'), e('He is old.'), e('They are angry.')], lines: 1,
    answers: ['I am not tired. / I’m not tired.', 'He is not old. / He isn’t old.', 'They are not angry. / They aren’t angry.'], points: 3 },
  { q: 'Kısa hâliyle yeniden yaz.', items: [e('She is not tall.'), e('We are not hungry.'), e('I am not a doctor.')], lines: 1,
    answers: ['She isn’t tall. / She’s not tall.', 'We aren’t hungry. / We’re not hungry.', 'I’m not a doctor.'], points: 3 },
  { q: `Zıt sıfatla ikinci cümleyi yaz. Örnek: ${e('He is not tall. He is short.')}`, items: [e('It is not hot.'), e('He is not young.'), e('It is not easy.')], lines: 1,
    answers: ['It is cold. / It’s cold.', 'He is old. / He’s old.', 'It is difficult. / It’s difficult.'], points: 3 },
  { q: 'Resme bak. Bu kişi hakkında iki cümle yaz: mesleği ve duygusu.', art: c('kerem', 'happy', 'Mutlu bir şoför'), items: [''], lines: 2,
    answers: ['He is a driver. He is happy.'], points: 4, rubric: 'Meslek cümlesi 2 puan, duygu cümlesi 2 puan. “a” eksikse 0,5 puan kır.' },
  { q: 'Kendini anlat. En az beş cümle yaz. En az iki cümle olumsuz olsun, bir cümle de bugünkü havayı anlatsın.', items: [''], lines: 6,
    answers: ['I am Deniz. I am young and tall. I am a student. I am not a teacher. I am not tired. It is not cold today.'], points: 7,
    rubric: 'Beş cümle 2, iki olumsuz cümle 2, hava cümlesi 1, doğru am/is/are ve sıra 1, büyük harf ve nokta 1 puan. Öğrencinin gerçek bilgileri farklı olabilir.' },
];

export const mistakes = [
  ['I not tired.', 'I am not tired.', 'Türkçede “değil” tek başına yeter; öğrenci not’ı am/is/are’ın yerine koyar. İki pembe parçayı birlikte göster.'],
  ['I am tired not.', 'I am not tired.', '“Değil” Türkçede sonda durduğu için not da sona kayar.'],
  ['He is no old.', 'He is not old.', 'No “hayır” demektir. Cümlenin içinde not kullanılır.'],
  ['He is new. (genç anlamında)', 'He is young.', 'Old iki anlama gelir. Kişide old / young, eşyada old / new olarak çift çift çalışın.'],
];
