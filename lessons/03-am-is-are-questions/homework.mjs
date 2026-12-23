import { national, flag } from '../../src/lib/art/yerler.mjs';
import { cast } from './lesson.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. soru Ders 2, 9. soru Ders 1 ve 2 tekrarıdır. */
export const mc = [
  { q: '“Sen bir öğrenci misin?” cümlesinin İngilizcesi hangisi?', opts: ['You a student are?', 'Are you a student?', 'Are a student you?'], ok: 1, why: 'Soruda are başa geçer, hemen arkasından özne gelir: Are you a student?' },
  { q: e('___ she from Spain?'), opts: ['Is', 'Are', 'Am'], ok: 0, why: 'She ile is kullanılır.' },
  { q: e('“Are you tired?” “Yes, ___.”'), opts: ['I’m', 'you are', 'I am'], ok: 2, why: 'Sana sorulan soruya I ile cevap verirsin. Olumlu kısa cevap kısaltılmaz: Yes, I am.' },
  { q: e('“Are they Italian?” “No, ___.”'), opts: ['they not', 'they aren’t', 'they are'], ok: 1, why: 'Olumsuz kısa cevap: No, they aren’t.' },
  { q: e('Kenji is from ___.'), opts: ['Japan', 'Japanese', 'a Japan'], ok: 0, why: 'From arkasından ülke adı gelir: from Japan. Japanese milliyettir.' },
  { q: e('Anna is from Germany. She is ___.'), opts: ['Germany', 'from German', 'German'], ok: 2, why: 'Germany ülke, German milliyettir. Milliyetten önce from gelmez.' },
  { q: `${e('“What is your name?”')} sorusunun cevabı hangisi?`, opts: ['Yes, I am.', 'My name is Can.', 'Nice to meet you, too.'], ok: 1, why: 'Soru adını soruyor: My name is ….' },
  { q: e('It ___ hot today. It is cold.'), opts: ['aren’t', 'not is', 'isn’t'], ok: 2, why: 'It ile is not = isn’t kullanılır. Not, is’ten sonra gelir.' },
  { q: `${e('Elif is a doctor. ___ is not old.')}`, opts: ['She', 'He', 'It'], ok: 0, why: 'Elif bir kadın, bu yüzden she.' },
  { q: `Resme bak: ${e('Is he Turkish?')}`, art: national(cast.marco, 'Italy', 'Aşçı Marco ve İtalya bayrağı'), opts: ['Yes, he is.', 'No, she isn’t.', 'No, he isn’t.'], ok: 2, why: 'Bayrak İtalya’nın: He is Italian. Soruda he var, cevapta da he olur.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 2 tekrarıdır. */
export const open = [
  { q: 'Cümleyi soruya çevir.', items: [e('You are hungry.'), e('Kerem is a driver.'), e('They are from England.')], lines: 1,
    answers: ['Are you hungry?', 'Is Kerem a driver?', 'Are they from England?'], points: 3 },
  { q: 'Kendin için doğru olan kısa cevabı yaz.', items: [e('Are you a teacher?'), e('Are you from Turkey?'), e('Is it cold today?')], lines: 1,
    answers: ['Yes, I am. / No, I’m not.', 'Yes, I am. / No, I’m not.', 'Yes, it is. / No, it isn’t.'], points: 3 },
  { q: 'Milliyeti yaz. Örnek: ' + e('He is from Turkey. He is Turkish.'), items: [e('He is from Spain.'), e('She is from Italy.'), e('They are from Japan.')], lines: 1,
    answers: ['He is Spanish.', 'She is Italian.', 'They are Japanese.'], points: 3 },
  { q: 'Cümleyi önce olumsuz yap, sonra zıt sıfatla ikinci cümleyi yaz. Örnek: ' + e('It is hot. It is not hot. It is cold.'), items: [e('Kerem is short.'), e('English is difficult.')], lines: 1,
    answers: ['Kerem is not short. He is tall.', 'English is not difficult. It is easy.'], points: 4, rubric: 'Her madde 2 puan: olumsuz cümle 1, zıt sıfatlı cümle 1. Kısa hâller de doğrudur.' },
  { q: 'Bayraktaki ülkeden yeni bir öğrenciyle tanışıyorsun. Konuşmayı yaz (en az altı cümle). Selam ver, adını söyle, onun adını sor, ülkesini ve mesleğini sor, cevaplarını yaz.', art: flag('Germany', 'Almanya bayrağı'), items: [''], lines: 7,
    answers: ['“Hello! My name is Deniz. What is your name?” “My name is Anna. Nice to meet you.” “Nice to meet you, too. Are you from Germany?” “Yes, I am. I am German.” “Are you a student?” “No, I’m not. I am a doctor.”'], points: 7,
    rubric: 'Ad sorma ve söyleme 2, ülke sorusu ve cevabı 2, meslek sorusu ve cevabı 2, büyük harf ve soru işareti 1 puan. Adlar ve meslek farklı olabilir.' },
];

export const mistakes = [
  ['You are student?', 'Are you a student?', 'Türkçede sıra değişmediği için öğrenci düz cümleyi sesle soruya çevirir. Pembe parçayı başa taşıyın; mesleğin önünde a olduğunu gösterin.'],
  ['Yes, I’m.', 'Yes, I am.', 'Olumlu kısa cevapta son kelime güçlü okunur, bu yüzden kısaltılmaz.'],
  ['I am from Turkish.', 'I am from Turkey. / I am Turkish.', 'Türkçede “Türk” ve “Türkiye” birbirine benzer. From varsa ülke, yoksa milliyet kullanılır.'],
  ['Is he japanese?', 'Is he Japanese?', 'Ülke, milliyet ve dil adları İngilizcede her zaman büyük harfle başlar.'],
];
