import { taste, food } from '../../src/lib/art/yiyecekler.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* 8. ve 9. sorular eski konulardandır (Ders 6 ve 9). */
export const mc = [
  { q: `“Ben kahve sevmiyorum.” ${e('I ___ coffee.')}`, opts: ['not like', 'don’t like', 'am not like'], ok: 1, why: 'Like bir fiildir. Fiilin olumsuzu don’t ile kurulur: I don’t like coffee.' },
  { q: e('My brother ___ fish.'), opts: ['don’t eat', 'doesn’t eats', 'doesn’t eat'], ok: 2, why: 'My brother = he, bu yüzden doesn’t. Doesn’t’tan sonra fiil -s almaz.' },
  { q: e('We ___ soup today.'), opts: ['don’t want', 'doesn’t want', 'aren’t want'], ok: 0, why: 'We ile don’t kullanılır. Want fiil olduğu için aren’t olmaz.' },
  { q: e('I ___ hungry. I don’t want bread.'), opts: ['don’t', 'doesn’t', 'am not'], ok: 2, why: 'Hungry fiil değildir. Fiil yoksa am not kullanılır.' },
  { q: `Resme bak: ${e('Murat ___ coffee.')}`, art: taste(cast.murat, 'coffee', false, 'Bir öğretmen, bir fincan kahve ve üstü çizili kalp'), opts: ['doesn’t like', 'likes', 'don’t like'], ok: 0, why: 'Kalbin üstü çizili: sevmiyor. Murat = he, bu yüzden doesn’t like.' },
  { q: `Resme bak: ${e('It is ___.')}`, art: food('rice', 'Bir kâse beyaz, taneli yiyecek'), opts: ['cheese', 'rice', 'meat'], ok: 1, why: 'rice = pirinç, pilav. Cheese: peynir, meat: et.' },
  { q: 'Hangisi “sütlü kahve” demektir?', opts: [e('milk with coffee'), e('coffee and milk'), e('coffee with milk')], ok: 2, why: 'Önce asıl içecek gelir, sonra with: coffee with milk.' },
  { q: e('Zeynep ___ every day. She loves music.'), opts: ['sings', 'sing', 'is sing'], ok: 0, why: 'Olumlu cümlede he, she, it ile fiil -s alır: Zeynep sings.' },
  { q: `${e('Can and Zeynep are students. ___ mother is a teacher.')}`, opts: ['His', 'Their', 'Her'], ok: 1, why: 'Can ve Zeynep iki kişi: onların annesi = their mother.' },
  { q: `${e('“Kerem drinks tea with sugar. He doesn’t like milk, but his cat loves it.”')}<br>Hangisi doğru?`, opts: ['Kerem doesn’t like milk.', 'Kerem doesn’t drink tea.', 'His cat doesn’t like milk.'], ok: 0, why: 'Metinde “He doesn’t like milk” yazıyor. Süt seven, kedisi.' },
];

/* 4. görev eski konudandır (Ders 8 ve 9: günlük rutin). */
export const open = [
  { q: 'Cümleyi olumsuz yap.', items: [e('I like cheese.'), e('She drinks milk.'), e('They eat meat.'), e('Ali cooks at home.')], lines: 1,
    answers: ['I don’t like cheese.', 'She doesn’t drink milk.', 'They don’t eat meat.', 'Ali doesn’t cook at home.'], points: 4, rubric: 'Her cümle 1 puan. “doesn’t drinks” yazdıysa 0,5 puan ver.' },
  { q: `Boşluğa ${e('don’t, doesn’t, am not')} ya da ${e('isn’t')} yaz.`, items: [e('I ___ want sugar.'), e('My father ___ like fish.'), e('I ___ tired today.'), e('The soup ___ hot.')], lines: 1,
    answers: ['don’t', 'doesn’t', 'am not', 'isn’t'], points: 4 },
  { q: 'İngilizceye çevir.', items: ['Biz tavuk yemiyoruz.', 'O (Elif) kahve istemiyor.', 'Ben şekerli çay seviyorum.'], lines: 1,
    answers: ['We don’t eat chicken.', 'She doesn’t want coffee. / Elif doesn’t want coffee.', 'I like tea with sugar.'], points: 3 },
  { q: 'Annenin, babanın ya da bir arkadaşının gününü üç cümleyle anlat. Saat kullan.', items: [''], lines: 3,
    answers: ['My father gets up at seven o’clock. He goes to work at eight o’clock. He has dinner in the evening.'], points: 4, rubric: 'Her cümle 1 puan, fiillerdeki -s için 1 puan.' },
  { q: 'Yemek tercihlerini anlat. En az beş cümle yaz: iki şeyi sevdiğini, iki şeyi sevmediğini, bir kişinin de neyi sevmediğini söyle.', items: [''], lines: 6,
    answers: ['I like chicken and rice. I like tea with sugar. I don’t like fish. I don’t drink milk. My brother doesn’t like cheese.'], points: 5,
    rubric: 'Beş cümle 2, doğru don’t 1, doğru doesn’t ve yalın fiil 1, büyük harf ve nokta 1 puan. Öğrencinin tercihleri farklı olabilir.' },
];

export const mistakes = [
  ['I not like fish.', 'I don’t like fish.', 'Am/is/are derslerinden kalan alışkanlık: not tek başına fiili olumsuz yapmaz.'],
  ['I am not like fish.', 'I don’t like fish.', 'Öğrenci am’i her cümleye koyar. Önce “Bu cümlede fiil var mı?” diye sordurun.'],
  ['He doesn’t likes tea.', 'He doesn’t like tea.', 'Bir cümlede tek -s olur. Doesn’t onu aldığı için fiil yalın kalır.'],
  ['My mother don’t cook.', 'My mother doesn’t cook.', 'Özne zamir olmayınca kişi gözden kaçar: my mother = she.'],
  ['I like the tea.', 'I like tea.', 'Bir şeyi genel olarak severken the ve a kullanılmaz.'],
];
