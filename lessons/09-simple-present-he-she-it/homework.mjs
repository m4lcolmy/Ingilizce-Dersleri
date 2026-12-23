import { man } from '../../src/lib/art.mjs';
import * as A from '../../src/lib/art/etkinlikler.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8, 9 ve 10. sorular eski derslerin tekrarıdır. */
export const mc = [
  { q: e('He ___ the guitar.'), opts: ['play', 'plays', 'playes'], ok: 1, why: 'He ile fiil -s alır: plays. Y’den önce ünlü (a) olduğu için y değişmez.' },
  { q: e('My brothers ___ football on Saturdays.'), opts: ['play', 'plays', 'playes'], ok: 0, why: 'My brothers = they. They ile fiil yalın kalır.' },
  { q: e('Zeynep ___ English every day.'), opts: ['study', 'studys', 'studies'], ok: 2, why: 'She ile ek gerekir. Ünsüz + y ile biten fiilde y düşer, -ies gelir: studies.' },
  { q: e('My father ___ TV in the evening.'), opts: ['watches', 'watchs', 'watch'], ok: 0, why: 'My father = he. -ch ile biten fiil -es alır: watches.' },
  { q: '“O (kadın) müzik dinler.” cümlesinin İngilizcesi hangisi?', opts: ['She listens music.', 'She listen to music.', 'She listens to music.'], ok: 2, why: 'She ile listens, sonra to: She listens to music.' },
  { q: `Resme bak: ${e('He ___ on Sundays.')}`, art: A.swim('plain', 'Suda yüzen bir adam'), opts: ['runs', 'swims', 'sings'], ok: 1, why: 'swim = yüzmek, run = koşmak, sing = şarkı söylemek.' },
  { q: e('“Kerem goes to bed at twelve o’clock. He loves music, and he sleeps in the morning.”') + '<br>Kerem için hangisi doğru?', opts: ['He sleeps in the morning.', 'He goes to bed at ten o’clock.', 'He gets up at six o’clock.'], ok: 0, why: 'Metinde “he sleeps in the morning” yazıyor.' },
  { q: `Resme bak: ${e('He ___ curly brown hair.')}`, art: c('can', 'neutral', 'Kıvırcık kahverengi saçlı Can'), opts: ['have', 'has', 'is'], ok: 1, why: 'Bir özelliğe sahip olmak: he has. Have, he ile has olur.' },
  { q: e('I ___ at seven o’clock, and I have breakfast.'), opts: ['go to bed', 'come home', 'get up'], ok: 2, why: 'Kahvaltıdan önce kalkarız: get up = kalkmak.' },
  { q: e('Zeynep is a student. ___ brother is a chef.'), opts: ['Her', 'His', 'She'], ok: 0, why: 'Zeynep = she. “Onun (kadının)” = her: Her brother.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev eski ders tekrarıdır. */
export const open = [
  { q: `Fiili ${e('he')} ya da ${e('she')} ile doğru biçimde yaz. Örnek: ${e('He (run) runs.')}`, items: [e('She (dance) ___.'), e('He (go) ___ to school.'), e('She (wash) ___ her bike.'), e('He (study) ___ in the evening.')], lines: 1,
    answers: ['She dances.', 'He goes to school.', 'She washes her bike.', 'He studies in the evening.'], points: 4 },
  { q: `Cümleyi ${e('he')} ile yeniden yaz.`, items: [e('I ride a bike.'), e('I have breakfast at eight o’clock.'), e('I play chess on Sundays.')], lines: 1,
    answers: ['He rides a bike.', 'He has breakfast at eight o’clock.', 'He plays chess on Sundays.'], points: 3 },
  { q: 'Resme bak. Murat hakkında iki cümle yaz: hobisi ne, saçı nasıl?', art: A.playGuitar('murat', 'Gitar çalan Murat'), items: [''], lines: 2,
    answers: ['He plays the guitar. He has short black hair.'], points: 3, rubric: 'Her cümle 1,5 puan. Fiildeki s eksikse 0,5, “the” eksikse 0,5 puan kır. He has glasses gibi doğru bir cümle de kabul edilir.' },
  { q: 'Eski derslerden: İngilizcesini yaz.', items: ['Benim saçım kısa. (have)', 'Onun (Zeynep) kitabı yeni.', 'Ben saat dokuzda işe giderim.'], lines: 1,
    answers: ['I have short hair.', 'Her book is new.', 'I go to work at nine o’clock.'], points: 3 },
  { q: `Ailenden ya da arkadaşlarından birini anlat. En az beş cümle yaz. En az üç cümlede geniş zaman, bir cümlede ${e('on Sundays')} ya da ${e('on Saturdays')} kullan.`, items: [''], lines: 6,
    answers: ['My brother is a student. He is young and tall. He has black hair. He gets up at seven o’clock. He plays football on Sundays. He loves music.'], points: 7,
    rubric: 'Beş cümle 2, üç geniş zaman cümlesinde doğru -s 3, gün sözü 1, büyük harf ve nokta 1 puan. Öğrencinin anlattığı kişi farklı olabilir.' },
];

export const mistakes = [
  ['He play football.', 'He plays football.', 'Türkçede “o oynar” ek almaz. Öğrenci bu yüzden s’yi unutur. Özneyi gösterip “ek nerede?” diye sor.'],
  ['They plays chess.', 'They play chess.', 'Öğrenci s’yi çoğul eki sanır. Fiildeki s çoğul değil, he/she/it işaretidir.'],
  ['She studys.', 'She studies.', 'Ünsüz + y: -ies. Play gibi ünlü + y ile biten fiillerde y kalır.'],
  ['She listens music.', 'She listens to music.', 'Türkçede “müzik dinlemek” arada kelime istemez. Listen to’yu tek parça olarak çalışın.'],
];
