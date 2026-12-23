import { man } from '../../src/lib/art.mjs';
import { cast } from './lesson.mjs';
const c = (who, mood, label) => man({ ...cast[who], mood }, label);
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2) */
export const mc = [
  { q: e('I ___ a student.'), opts: ['is', 'am', 'are'], ok: 1, why: 'Am, is, are arasından I ile am kullanılır.' },
  { q: e('Can and Ali ___ tired.'), opts: ['are', 'is', 'am'], ok: 0, why: 'Can ve Ali iki kişi: they. Am, is, are arasından they ile are kullanılır.' },
  { q: e('Elif is a doctor. ___ is happy.'), opts: ['He', 'It', 'She'], ok: 2, why: 'Elif bir kadın, bu yüzden she.' },
  { q: e('Murat ___ a teacher.'), opts: ['are', 'is', 'am'], ok: 1, why: 'Murat = he. Am, is, are arasından he ile is kullanılır.' },
  { q: `${e('<b>hungry</b>')} ne demek?`, opts: ['kızgın', 'yorgun', 'aç'], ok: 2, why: 'hungry = aç. Kızgın: angry, yorgun: tired.', optLang: 'tr' },
  { q: '“Biz mutluyuz.” cümlesinin İngilizcesi hangisi?', opts: ['We are happy.', 'We happy.', 'We is happy.'], ok: 0, why: 'We ile are gerekir ve fiil atılamaz.' },
  { q: 'Hangisi bir meslektir?', opts: ['sad', 'friend', 'chef'], ok: 2, why: 'chef = aşçı. sad = üzgün, friend = arkadaş.' },
  { q: `${e('You are')} kısaca nasıl yazılır?`, opts: ['Your', 'You’re', 'Youre’'], ok: 1, why: 'You are = You’re. Kesme işareti düşen “a” harfinin yerini tutar.' },
  { q: `Resme bak: ${e('He is a ___.')}`, art: c('kerem', 'neutral', 'Şapkalı ve direksiyon tutan bir adam'), opts: ['driver', 'teacher', 'doctor'], ok: 0, why: 'Direksiyon tutuyor: driver = şoför.' },
  { q: `${e('“Hello! I am Kerem. I am a driver. I am tired today.”')}<br>Kerem için hangisi doğru?`, opts: ['He is a driver. He is happy.', 'He is a chef. He is tired.', 'He is a driver. He is tired.'], ok: 2, why: 'Kerem şoför (driver) ve bugün yorgun (tired).' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı */
export const open = [
  { q: 'Kısa hâliyle yeniden yaz.', items: [e('I am happy.'), e('They are tired.'), e('She is a doctor.')], lines: 1,
    answers: ['I’m happy.', 'They’re tired.', 'She’s a doctor.'], points: 3 },
  { q: 'Her cümlede bir hata var. Doğrusunu yaz.', items: [e('She a teacher.'), e('They is hungry.'), e('I are a student.')], lines: 1,
    answers: ['She is a teacher. / She’s a teacher.', 'They are hungry. / They’re hungry.', 'I am a student. / I’m a student.'], points: 3 },
  { q: 'İngilizceye çevir.', items: ['Ben yorgunum.', 'O (Ali) bir aşçı.', 'Onlar üzgün.'], lines: 1,
    answers: ['I am tired. / I’m tired.', 'He is a chef. / He’s a chef.', 'They are sad. / They’re sad.'], points: 3 },
  { q: 'Resme bak. Bu kişi hakkında iki cümle yaz: mesleği ve duygusu.', art: c('ali', 'angry', 'Kızgın bir aşçı'), items: [''], lines: 2,
    answers: ['He is a chef. He is angry.'], points: 4, rubric: 'Meslek cümlesi 2 puan, duygu cümlesi 2 puan. “a” eksikse 0,5 puan kır.' },
  { q: `Kendini tanıt. En az dört cümle yaz: selam, adın, mesleğin, bugün nasılsın. Son cümlede bir arkadaşını anlat (${e('He is … / She is …')}).`, items: [''], lines: 6,
    answers: ['Hello! I am Deniz. I am a student. I am happy today. Can is a friend. He is a driver.'], points: 7,
    rubric: 'Selam ve ad 1, meslek 1, duygu 1, arkadaş cümlesi 1, doğru am/is/are 2, büyük harf ve nokta 1 puan. Öğrencinin gerçek bilgileri farklı olabilir.' },
];

export const mistakes = [
  ['She a teacher.', 'She is a teacher.', 'Türkçede “O öğretmen” cümlesinde ek görünmediği için is atlanır.'],
  ['I am teacher.', 'I am a teacher.', 'Mesleklerde “a” unutulur. Şimdilik kelimeyle birlikte ezberletin; kural 4. derstedir.'],
  ['Elif … He is happy.', 'Elif … She is happy.', 'Türkçedeki tek “o” yüzünden he/she karışır. İsimle hızlı tekrar yapın.'],
  ['I am angry. (aç anlamında)', 'I am hungry.', 'angry ve hungry sesçe yakındır. “h” sesini abartarak çalışın.'],
];
