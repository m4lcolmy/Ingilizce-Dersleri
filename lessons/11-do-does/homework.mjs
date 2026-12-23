import { act } from '../../src/lib/art/rutinler.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. ve 9. sorular Ders 9-10 tekrarıdır. */
export const mc = [
  { q: `“Sen çay içer misin?” ${e('___ you drink tea?')}`, opts: ['Are', 'Do', 'Does'], ok: 1, why: 'Drink bir harekettir ve özne you: Do you drink tea?' },
  { q: e('Does Can ___ football?'), opts: ['play', 'plays', 'is play'], ok: 0, why: 'Does gelince fiil yalın kalır: Does Can play football?' },
  { q: `${e('“Does she walk to work?”')} Doğru kısa cevap hangisi?`, opts: ['Yes, she is.', 'Yes, she walks.', 'Yes, she does.'], ok: 2, why: 'Does ile sorulan soruya does ile cevap verilir.' },
  { q: `${e('“Do they use a computer?”')} Doğru kısa cevap hangisi?`, opts: ['No, they don’t.', 'No, they doesn’t.', 'No, they aren’t.'], ok: 0, why: 'They ile do kullanılır: do not = don’t.' },
  { q: e('___ you tired today?'), opts: ['Do', 'Are', 'Does'], ok: 1, why: 'Tired bir sıfat, cümlede hareket yok. Bu yüzden are.' },
  { q: `Resme bak: ${e('Do you ___ in the morning?')}`, art: act('take a shower', 'Duş alan bir adam'), opts: ['take the bus', 'call a friend', 'take a shower'], ok: 2, why: 'Resimde duş var: take a shower = duş almak.' },
  { q: `${e('<b>early</b>')} kelimesinin zıddı hangisi?`, opts: ['late', 'night', 'after'], ok: 0, why: 'early = erken, late = geç. Night: gece, after: sonra.' },
  { q: e('Kerem ___ milk.'), opts: ['don’t like', 'doesn’t like', 'doesn’t likes'], ok: 1, why: 'Kerem = he: doesn’t. Arkasından fiil yalın gelir: like.' },
  { q: e('Zeynep ___ every day.'), opts: ['sing', 'sings', 'is sing'], ok: 1, why: 'Olumlu cümlede she ile fiile -s gelir: She sings.' },
  { q: `${e('“Kenji gets up early. He takes a shower and has breakfast. After breakfast he takes the bus to school.”')}<br>${e('Does Kenji walk to school?')}`, opts: ['Yes, he does.', 'No, he isn’t.', 'No, he doesn’t.'], ok: 2, why: 'Metinde “he takes the bus to school” yazıyor. Yürümüyor: No, he doesn’t.' },
];

/* 4. görev Ders 9-10 tekrarıdır. */
export const open = [
  { q: 'Cümleyi soruya çevir.', items: [e('You exercise every day.'), e('He uses a computer.'), e('They go to bed late.')], lines: 1,
    answers: ['Do you exercise every day?', 'Does he use a computer?', 'Do they go to bed late?'], points: 3 },
  { q: 'Soruya kısa cevap yaz. Cevabın evet mi, hayır mı olacağı parantezde.', items: [`${e('Do you walk to school?')} (hayır)`, `${e('Does Ali drink coffee?')} (evet)`, `${e('Are they hungry?')} (hayır)`], lines: 1,
    answers: ['No, I don’t.', 'Yes, he does.', 'No, they aren’t. / No, they’re not.'], points: 3 },
  { q: 'İngilizcesini yaz.', items: ['O (Elif) akşam yemeğinden önce kitap okur mu?', 'Sen her gün anneni arar mısın?', 'Onlar geceleyin yemek pişirir mi?'], lines: 1,
    answers: ['Does she read before dinner? / Does she read a book before dinner?', 'Do you call your mother every day?', 'Do they cook at night?'], points: 3 },
  { q: 'Parantezdeki değişikliği yap ve cümleyi yeniden yaz.', items: [`${e('I play chess.')} (özne ${e('he')} olsun)`, `${e('She likes fish.')} (olumsuz olsun)`], lines: 1,
    answers: ['He plays chess.', 'She doesn’t like fish. / She does not like fish.'], points: 4, rubric: 'Her cümle 2 puan. Plays’te -s unutulursa ya da doesn’t likes yazılırsa 1 puan kır.' },
  { q: `Bir arkadaşına soracağın beş soru yaz ve her birine kısa cevap ekle. En az bir soru ${e('Does')}, bir soru ${e('Are')} ile başlasın.`, items: [''], lines: 7,
    answers: ['Do you get up early? No, I don’t. Do you drink coffee? Yes, I do. Does your brother exercise? Yes, he does. Do your parents walk to work? No, they don’t. Are you tired at night? Yes, I am.'], points: 7,
    rubric: 'Beş soru 2,5, beş uygun kısa cevap 2,5, does ve are sorusu 1, büyük harf ve soru işareti 1 puan. Sorular ve cevaplar farklı olabilir.' },
];

export const mistakes = [
  ['Does he walks?', 'Does he walk?', 'Olumlu cümledeki -s soruda da kalır. -s harfini fiilden alıp do’nun üstüne taşı: do + es.'],
  ['Are you drink tea?', 'Do you drink tea?', 'Türkçede iki soru da “mi” iledir. “Cümlede fiil var mı?” diye sor; varsa do/does.'],
  ['You drink tea?', 'Do you drink tea?', 'Yalnızca ses tonuyla soru yapılmış. Pembe Do parçasını başa koydur.'],
  ['Yes, I like.', 'Yes, I do.', 'Türkçede fiil tekrarlanır: “Severim.” İngilizcede do/does tekrarlanır.'],
];
