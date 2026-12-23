import { scene, doing } from '../../src/lib/art/insanlar.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Bu ödev 20 dersin tekrarıdır. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). Bütün sorular eski konuların tekrarıdır. */
export const mc = [
  { q: `“Ablam bir ofiste çalışır.” ${e('My sister ___ in an office.')}`, opts: ['work', 'works', 'is work'], ok: 1, why: 'My sister = she. Geniş zamanda fiile -s gelir: works.' },
  { q: e('Take your umbrella. It ___ now.'), opts: ['is raining', 'rains', 'rain'], ok: 0, why: 'Now şu anı gösterir: is + raining.' },
  { q: e('There ___ two banks in this street.'), opts: ['is', 'have', 'are'], ok: 2, why: 'Two banks çoğuldur: there are. “Var” burada have değildir, çünkü sahip yok.' },
  { q: e('Kerem ___ like milk.'), opts: ['don’t', 'doesn’t', 'isn’t'], ok: 1, why: 'Kerem = he ve fiil like: doesn’t like. Isn’t’ten sonra yalın fiil gelmez.' },
  { q: e('“___ do you live?” “In Ankara.”'), opts: ['What', 'When', 'Where'], ok: 2, why: 'Cevap bir yer: where = nerede.' },
  { q: e('We need ___ bread. We don’t have any.'), opts: ['some', 'any', 'a'], ok: 0, why: 'Olumlu cümlede some kullanılır. Bread sayılamaz, a almaz.' },
  { q: e('Can has a sister. ___ sister can sing.'), opts: ['Her', 'His', 'He'], ok: 1, why: 'Sahibi Can’dır ve erkektir: his sister. Kardeşin kadın olması seçimi değiştirmez.' },
  { q: e('I ___ late at the weekend.'), opts: ['usually get up', 'get up usually', 'am usually get up'], ok: 0, why: 'Usually fiilden önce gelir. Get up varken ayrıca am kullanılmaz.' },
  { q: `Resme bak: ${e('He can ___ the guitar.')}`, art: doing('guitar', 'Gitar çalan bir adam'), opts: ['plays', 'playing', 'play'], ok: 2, why: 'Can’den sonra fiil yalın kalır: can play.' },
  { q: `${e('“Anna is from Germany. She has a flat near the hospital because she is a doctor. She doesn’t drive; she walks to work.”')}<br>Anna için hangisi doğru?`, opts: ['She is German.', 'She drives to work.', 'She lives in a hotel.'], ok: 0, why: 'From Germany = German. İşe yürüyor ve bir dairede yaşıyor.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı */
export const open = [
  { q: 'Cümleyi soruya çevir.', items: [e('You like fish.'), e('Zeynep works at the weekend.'), e('They are sleeping.')], lines: 1,
    answers: ['Do you like fish?', 'Does Zeynep work at the weekend?', 'Are they sleeping?'], points: 3 },
  { q: 'İngilizcesini yaz.', items: ['Kardeşimin kısa siyah saçı var.', 'Mutfakta bir masa var.', 'Yüzebilirim ama araba kullanamam.'], lines: 1,
    answers: ['My brother has short black hair. / My sister has short black hair.', 'There is a table in the kitchen.', 'I can swim but I can’t drive.'], points: 3 },
  { q: 'Yanlışı düzelt ve cümleyi yeniden yaz.', items: [e('She don’t have a computer.'), e('I am live in İstanbul.'), e('He is wear a suit today.')], lines: 1,
    answers: ['She doesn’t have a computer.', 'I live in İstanbul.', 'He is wearing a suit today.'], points: 3 },
  { q: 'Resme bak. Dört cümle yaz: hava nasıl, plajda neler var, şemsiye nerede, burada ne yapabilirsin?', art: scene('beach', 'Güneşli bir plaj, büyük bir şemsiye ve bir sandalye'), items: [''], lines: 4,
    answers: ['It is sunny. There is an umbrella and a chair on the beach. The umbrella is near the chair. I can swim here.'], points: 4, rubric: 'Her cümle 1 puan: it is, there is / are, yer edatı, can. Anlaşılır başka cümleler de doğrudur.' },
  { q: `Konuşmanı yaz: ${e('<b>My story</b>')}. En az on cümle kur ve şu sırayı izle: 1. Adın ve yaşadığın yer. 2. Ailen. 3. İşin ya da okulun. 4. Günün (${e('usually')}). 5. Hafta sonun. 6. Yapabildiğin bir şey (${e('can')}). 7. Şu anda ne yaptığın (${e('now')}).`, items: [''], lines: 10,
    answers: ['My name is Deniz. I live in Ankara with my family. I have a brother. He is tall and he has brown hair. My mother is a doctor. I work in an office. I usually get up at seven o’clock and have breakfast. I don’t work at the weekend. On Saturday I play chess with my friends. I can speak English. Now I am sitting in my room and writing this story.'], points: 7,
    rubric: 'On cümle 2, yedi konunun tamamı 2, geniş zaman ile şimdiki zamanın doğru yerde kullanılması 2, büyük harf ve nokta 1 puan. Öğrencinin gerçek bilgileri farklı olabilir.' },
];

export const mistakes = [
  ['I am live in İstanbul.', 'I live in İstanbul.', 'Öğrenci her cümleye am/is/are ekler. Cümlede başka fiil varsa ve -ing yoksa am gerekmez.'],
  ['I am studying every day.', 'I study every day.', 'Türkçede “her gün çalışıyorum” denir. Every day, usually görülünce geniş zaman kullanılır.'],
  ['In my room has a sofa.', 'There is a sofa in my room.', '“Var” iki yapıya ayrılır: sahibi varsa have, yeri varsa there is.'],
  ['Where you live?', 'Where do you live?', 'Soru kelimesi tek başına yetmez; do / does öznenin önüne gelir.'],
  ['He can speaks English.', 'He can speak English.', 'Can kişiye göre değişmez ve arkasından yalın fiil ister.'],
];
