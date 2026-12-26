import { toon, toons } from '../../src/lib/art/cizgifilm.mjs';
import { sceneLink } from '../../src/lib/html.mjs';
import { EP } from './lesson.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2) */
export const mc = [
  { q: e('I ___ excited.'), opts: ['is', 'am', 'are'], ok: 1, why: 'Am, is, are arasından I ile am kullanılır.' },
  { q: e('Popon and Bucing ___ friends.'), opts: ['are', 'is', 'am'], ok: 0, why: 'Popon ve Bucing iki kişi: they. Am, is, are arasından they ile are kullanılır.' },
  { q: e('Elif is a friend. ___ is kind.'), opts: ['He', 'It', 'She'], ok: 2, why: 'Elif bir kadın, bu yüzden she.' },
  { q: e('The robot is new. ___ is amazing.'), opts: ['He', 'It', 'She'], ok: 1, why: 'Robot bir eşya, bu yüzden it.' },
  { q: `${e('<b>kind</b>')} ne demek?`, opts: ['heyecanlı', 'yeni', 'iyi kalpli'], ok: 2, why: 'kind = iyi kalpli, nazik. Heyecanlı: excited, yeni: new.', optLang: 'tr' },
  { q: '“Biz bir aileyiz.” cümlesinin İngilizcesi hangisi?', opts: ['We are a family.', 'We a family.', 'We is a family.'], ok: 0, why: 'We ile are gerekir ve fiil atılamaz.' },
  { q: 'Hangisi bir oyuncaktır?', opts: ['family', 'boy', 'train'], ok: 2, why: 'train = tren. family = aile, boy = erkek çocuk.' },
  { q: `${e('You are')} kısaca nasıl yazılır?`, opts: ['Your', 'You’re', 'Youre’'], ok: 1, why: 'You are = You’re. Kesme işareti düşen “a” harfinin yerini tutar.' },
  { q: `Resme bak: ${e('He is ___.')}`, art: toon('iman', 'sad', 'Üzgün, gözünde yaş olan bir çocuk'), opts: ['sad', 'happy', 'excited'], ok: 0, why: 'Çocuk ağlıyor: sad = üzgün.' },
  { q: `${e('“Hello! I am Iman. I am happy today. The train is a new toy.”')}<br>Hangisi doğru?`, opts: ['Iman is sad. The train is new.', 'Iman is happy. The robot is new.', 'Iman is happy. The train is new.'], ok: 2, why: 'Iman mutlu (happy) ve yeni oyuncak tren (train).' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı */
export const open = [
  { q: 'Kısa hâliyle yeniden yaz.', items: [e('I am happy.'), e('They are excited.'), e('It is a robot.')], lines: 1,
    answers: ['I’m happy.', 'They’re excited.', 'It’s a robot.'], points: 3 },
  { q: 'Her cümlede bir hata var. Doğrusunu yaz.', items: [e('She a friend.'), e('They is sad.'), e('I are kind.')], lines: 1,
    answers: ['She is a friend. / She’s a friend.', 'They are sad. / They’re sad.', 'I am kind. / I’m kind.'], points: 3 },
  { q: 'İngilizceye çevir.', items: ['Ben mutluyum.', 'O (Iman) bir erkek çocuk.', 'Oyuncak yeni.'], lines: 1,
    answers: ['I am happy. / I’m happy.', 'He is a boy. / He’s a boy.', 'The toy is new.'], points: 3 },
  { q: 'Resme bak. Bu iki arkadaş hakkında iki cümle yaz: onlar kim ve nasıl?', art: toons([['iman', 'excited'], ['bird', 'excited']], 'Heyecanlı iki arkadaş: bir çocuk ve bir kuş'), items: [''], lines: 2,
    answers: ['They are friends. They are excited.'], points: 4, rubric: 'Her cümle 2 puan. “They is” yazılırsa 1 puan kır. “They are happy” de kabul edilir.' },
  { q: `İlk sahneyi altyazısız yeniden izle (${sceneLink({ id: EP, from: 15, to: 60, text: 'YouTube’da aç' })}). Sonra en az dört cümle yaz: selam, adın, bugün nasılsın, robot nasıl, Iman ve arkadaşları nasıl.`, items: [''], lines: 6,
    answers: ['Hello! I am Deniz. I am happy today. The robot is new. It is amazing. Iman is happy. The friends are excited.'], points: 7,
    rubric: 'Selam ve ad 1, kendi duygusu 1, robot cümlesi 1, Iman ya da arkadaş cümlesi 1, doğru am/is/are 2, büyük harf ve nokta 1 puan. Öğrencinin gerçek bilgileri farklı olabilir. Videoyu açamadıysa derste okunan metne göre yazabilir.' },
];

export const mistakes = [
  ['She kind.', 'She is kind.', 'Türkçede “O iyi kalpli” cümlesinde ek görünmediği için is atlanır.'],
  ['It is robot.', 'It is a robot.', 'Tek eşya ve kişide “a” unutulur. Şimdilik kelimeyle birlikte ezberletin; kural sonraki derslerdedir.'],
  ['The robot … He is new.', 'The robot … It is new.', 'Türkçedeki tek “o” yüzünden he/she/it karışır. Eşya için it: hızlı tekrar yapın.'],
  ['Iman’s = Iman is', 'Iman’s new toy = Iman’ın yeni oyuncağı', 'He’s ve it’s içindeki ’s “is” demektir, isimden sonraki ’s burada “-ın” demektir. Arkasından bir eşya geliyorsa iyeliktir.'],
];
