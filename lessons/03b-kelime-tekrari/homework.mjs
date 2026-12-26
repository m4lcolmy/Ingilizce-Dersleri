import { toons, plane } from '../../src/lib/art/cizgifilm.mjs';
import { sceneLink } from '../../src/lib/html.mjs';
import { EP4 } from './lesson.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 15 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2) */
export const mc = [
  { q: `${e('<b>slow</b>')} ne demek?`, opts: ['güzel', 'yavaş', 'heyecanlı'], ok: 1, why: 'slow = yavaş. Çok güzel: beautiful, heyecanlı: excited.', optLang: 'tr' },
  { q: `Resme bak: ${e('It is a ___.')}`, art: plane('Kanatları mavi, gövdesi sarı bir oyuncak'), opts: ['train', 'van', 'plane'], ok: 2, why: 'plane = uçak. train = tren, van = kamyonet.' },
  { q: `“O kim?” sorusu hangisi? (Iman)`, opts: ['Who is he?', 'Where is he?', 'What is it?'], ok: 0, why: 'who = kim, where = nerede, what = ne.' },
  { q: `“Dondurma arabası nerede?” → ${e('___ is the ice cream van?')}`, opts: ['Who', 'Where', 'What'], ok: 1, why: 'Yer sorusu: where = nerede.' },
  { q: `“Unutma!” hangisi?`, opts: ['Don’t eat!', 'Don’t say!', 'Don’t forget!'], ok: 2, why: 'forget = unut, don’t forget = unutma.' },
  { q: 'Hangisi bir oyuncak değildir?', opts: ['day', 'robot', 'train'], ok: 0, why: 'day = gün.' },
  { q: e('Iman is a good friend. He is ___.'), opts: ['slow', 'kind', 'bad'], ok: 1, why: 'İyi bir arkadaş: kind = iyi kalpli.' },
  { q: e('We are not sad. The robot is amazing! We are ___.'), opts: ['excited', 'old', 'slow'], ok: 0, why: 'Robot harika, üzgün değiller: excited = heyecanlı.' },
  { q: 'Bir baba “O benim oğlum.” diyor. “Oğul” hangisi?', opts: ['boy', 'family', 'son'], ok: 2, why: 'son = birinin oğlu. boy = erkek çocuk, family = aile.' },
  { q: `${e('“Today is a beautiful day. The ice cream is strawberry. It is good!”')}<br>Hangisi doğru?`, opts: ['The ice cream is chocolate.', 'The ice cream is strawberry.', 'The ice cream is vanilla.'], ok: 1, why: 'Metinde strawberry (çilek) yazıyor.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı */
export const open = [
  { q: 'İngilizcesini yaz.', items: ['aile', 'oyuncak', 'çikolata', 'heyecanlı', 'harika'], lines: 1, answers: ['family', 'toy', 'chocolate', 'excited', 'amazing'], points: 5 },
  { q: 'İngilizceye çevir.', items: ['Tren nerede?', 'O (Iman) kim?', 'Dondurma arabası yavaş.'], lines: 1,
    answers: ['Where is the train? / Where’s the train?', 'Who is he? / Who’s he?', 'The ice cream van is slow.'], points: 3 },
  { q: 'Resme bak. Bu iki arkadaş hakkında iki cümle yaz. Bir cümlede “değil” olsun.', art: toons([['tablet', 'excited'], ['wudu', 'excited']], 'Heyecanlı iki arkadaş: bir tablet ve yeşil bir arkadaş'), items: [''], lines: 2,
    answers: ['They are excited. They are not sad.'], points: 4, rubric: 'Her cümle 2 puan. They are friends / They are happy de kabul edilir. Olumsuz cümle yoksa 2 puan kır.' },
  { q: `Dondurma sahnesini altyazısız yeniden izle (${sceneLink({ id: EP4, from: 171, to: 204, text: 'YouTube’da aç' })}). Sonra en az dört cümle yaz: gün nasıl, dondurmalar hangi tatta, arkadaşlar nasıl, sen bugün nasılsın.`, items: [''], lines: 6,
    answers: ['Today is a beautiful day. The ice cream is chocolate, vanilla and strawberry. The friends are happy. I am happy, too.'], points: 6,
    rubric: 'Dört cümlenin her biri 1, doğru am/is/are 1, büyük harf ve nokta 1 puan. Videoyu açamadıysa derste okunan metne göre yazabilir.' },
];

export const mistakes = [
  ['Who is the train?', 'Where is the train?', 'who (kim) ve where (nerede) yazılışça yakındır. Kişi ve yer resmi göstererek art arda sorun.'],
  ['He is my boy. (oğlum anlamında)', 'He is my son.', 'Türkçede ikisi de “oğlan / oğul” olabilir. boy herhangi bir erkek çocuk, son birinin oğludur.'],
  ['The van slow.', 'The van is slow.', 'is yine atlanıyor; Türkçede “Kamyonet yavaş” derken ek görünmez. Pembe parçayı sorun.'],
  ['Plane is not new.', 'The plane is not new.', 'Türkçede the yoktur, bu yüzden unutulur. Hangi uçak olduğu belliyse the gerekir.'],
  ['He is amazing. (robot için)', 'It is amazing.', 'Eşya için it. Çizgi filmde Popon gibi konuşan kişilerde adını kullanmak en kolayıdır.'],
];
