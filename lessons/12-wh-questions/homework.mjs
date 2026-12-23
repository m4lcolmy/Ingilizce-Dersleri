import { man } from '../../src/lib/art.mjs';
import { icon } from '../../src/lib/art/yerler.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. soru Ders 11, 9. soru Ders 10 tekrarıdır. */
export const mc = [
  { q: '“Nerede yaşıyorsun?” sorusunun İngilizcesi hangisi?', opts: ['Where you live?', 'You live where?', 'Where do you live?'], ok: 2, why: 'Sıra: soru kelimesi + do + özne + fiil. Where do you live?' },
  { q: e('“___ is she?” “She is my mother.”'), opts: ['Who', 'What time', 'Why'], ok: 0, why: 'Cevap bir kişi, bu yüzden who = kim.' },
  { q: e('What time ___ Ali start work?'), opts: ['do', 'does', 'is'], ok: 1, why: 'Ali = he ve cümlede start fiili var: does.' },
  { q: e('“How do you go to school?” “___”'), opts: ['At eight o’clock.', 'Because I am a student.', 'By bus.'], ok: 2, why: 'How nasıl demektir, cevap ulaşım biçimidir: by bus.' },
  { q: e('Why ___ you tired today?'), opts: ['are', 'do', 'does'], ok: 0, why: 'Tired bir sıfat, cümlede eylem yok. Bu yüzden are kullanılır.' },
  { q: e('“___ do you study English?” “Because I like it.”'), opts: ['Where', 'Why', 'Who'], ok: 1, why: 'Because ile başlayan cevap neden sorusuna verilir: why.' },
  { q: `Resme uygun kelime hangisi?`, art: icon('address', 'Üzerinde konum işareti olan zarf'), opts: ['question', 'job', 'address'], ok: 2, why: 'Zarf ve konum işareti bir adresi gösterir: address = adres.' },
  { q: e('“Do they clean the classroom?” “Yes, ___.”'), opts: ['they do', 'they are', 'they clean'], ok: 0, why: 'Do ile başlayan sorunun kısa cevabı da do iledir: Yes, they do.' },
  { q: e('Murat ___ coffee. He likes tea.'), opts: ['don’t like', 'doesn’t like', 'doesn’t likes'], ok: 1, why: 'Murat = he, bu yüzden doesn’t. Arkasından fiil yalın gelir.' },
  { q: `${e('“Anna lives in Germany. She starts work at nine o’clock. She talks to her mother in the evening.”')}<br>${e('When does Anna talk to her mother?')}`, opts: ['At nine o’clock.', 'In the evening.', 'In Germany.'], ok: 1, why: 'When zaman sorar. Metinde “She talks to her mother in the evening” yazıyor.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 10 ve 11 tekrarıdır. */
export const open = [
  { q: 'Altı çizili bilgiyi soran soruyu yaz.', items: [e('They live <u>in Ankara</u>.'), e('He finishes work <u>at six o’clock</u>.'), e('Zeynep is happy <u>because it is Saturday</u>.')], lines: 1,
    answers: ['Where do they live?', 'What time does he finish work? / When does he finish work?', 'Why is Zeynep happy? / Why is she happy?'], points: 3 },
  { q: 'Soruda bir hata var. Doğrusunu yaz.', items: [e('What you eat in the morning?'), e('Where does she lives?'), e('Why you are sad?')], lines: 1,
    answers: ['What do you eat in the morning?', 'Where does she live?', 'Why are you sad?'], points: 3 },
  { q: 'Kendin için tam cümleyle cevap ver.', items: [e('What is your job?'), e('What time do you get up?'), e('Why do you study English?')], lines: 1,
    answers: ['I am a student.', 'I get up at seven o’clock.', 'Because I like English.'], points: 3, rubric: 'Her cevap 1 puan. Bilgiler farklı olabilir; “Because …” ile başlayan cevap tam sayılır.' },
  { q: 'Resimdeki kişi Ali. Kahve sever, süt sevmez. Önce iki cümle, sonra “Süt sever mi?” sorusunu yaz.', art: man({ ...cast.ali, mood: 'happy' }, 'Mutlu bir aşçı'), items: [''], lines: 3,
    answers: ['Ali likes coffee. He doesn’t like milk. Does he like milk?'], points: 4, rubric: 'Likes 1, doesn’t like 1, does ile soru 1, yalın fiil 1 puan.' },
  { q: 'İngilizce konuşan yeni bir arkadaşınla röportaj yap. En az beş soru ve cevaplarını yaz. En az üç farklı soru kelimesi kullan.', items: [''], lines: 8,
    answers: ['“What is your name?” “My name is Marco.” “Where are you from?” “I am from Italy.” “What is your job?” “I am a chef.” “When do you start work?” “I start at eleven o’clock.” “How do you go to work?” “I walk.”'], points: 7,
    rubric: 'Beş soru 2, üç farklı soru kelimesi 1, doğru do/does ya da am/is/are 2, uygun cevaplar 1, büyük harf ve soru işareti 1 puan.' },
];

export const mistakes = [
  ['Where you live?', 'Where do you live?', 'Do/does’un Türkçede karşılığı yoktur, bu yüzden unutulur. Önce “Do you live …?” kurdurun, sonra başına where ekletin.'],
  ['You live where?', 'Where do you live?', 'Türkçede soru kelimesi yerinde kalır, İngilizcede başa gelir.'],
  ['What time does he gets up?', 'What time does he get up?', '-s takısını does aldı; fiil yalın kalır.'],
  ['Why do you tired?', 'Why are you tired?', 'Tired, hungry, angry sıfattır. Cümlede eylem yoksa am/is/are kullanılır.'],
  ['I speak to English.', 'I speak English. / I talk to my friend.', 'Dil adından önce to gelmez. To, konuşulan kişiyle kullanılır.'],
];
