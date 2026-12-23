import { man } from '../../src/lib/art.mjs';
import { thing, room, item, pic } from '../../src/lib/art/esyalar.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. ve 9. sorular Ders 12 ve 13 tekrarıdır. */
export const mc = [
  { q: e('There ___ a sofa in the living room.'), opts: ['is', 'are', 'has'], ok: 0, why: 'Bir tane kanepe var: there is.' },
  { q: `Resme bak: ${e('There ___ two beds in the room.')}`, art: room([item('bed', 2, .6), item('bed', 134, .6)], 'İki yataklı bir oda'), opts: ['is', 'have', 'are'], ok: 2, why: 'İki yatak var, çoğul: there are.' },
  { q: '“Odamda bir ayna var.” cümlesinin İngilizcesi hangisi?', opts: ['In my room has a mirror.', 'There is a mirror in my room.', 'My room there is a mirror.'], ok: 1, why: 'Bir yerde bulunan şey there is ile söylenir. Yer sona gider: in my room.' },
  { q: `${e('Is there a balcony?')} Doğru kısa cevap hangisi?`, opts: ['Yes, it is.', 'Yes, there is.', 'Yes, there are.'], ok: 1, why: 'Is there … sorusuna there ile cevap verilir: Yes, there is.' },
  { q: e('How many ___ are there in the house?'), opts: ['bedroom', 'a bedroom', 'bedrooms'], ok: 2, why: 'How many’den sonra isim çoğul olur: bedrooms.' },
  { q: 'Hangisi mutfakta durur?', opts: ['fridge', 'wardrobe', 'garden'], ok: 0, why: 'fridge = buzdolabı. wardrobe = gardırop, garden = bahçe.' },
  { q: 'Hangi cümle doğru?', opts: ['Kerem there is a cat.', 'Kerem has a cat.', 'There has a cat.'], ok: 1, why: 'Sahip olan bir kişi (Kerem) var: has.' },
  { q: e('Murat ___ TV in the morning.'), opts: ['never watches', 'watches never', 'never watch'], ok: 0, why: 'Never fiilden önce gelir, Murat = he olduğu için fiil -es alır: never watches.' },
  { q: `${e('___ does Can live? In İstanbul.')}`, opts: ['When', 'Who', 'Where'], ok: 2, why: 'Cevap bir yer: where = nerede.' },
  { q: `${e('“I live in a small flat. There are two rooms. There isn’t a balcony, but there is a garden.”')}<br>Hangisi doğru?`, opts: ['Balkon var.', 'Bahçe yok.', 'İki oda var.'], ok: 2, why: 'There are two rooms = iki oda var. Balkon yok, bahçe var.', optLang: 'tr' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 12 ve 13 tekrarıdır. */
export const open = [
  { q: 'Soru yap.', items: [e('There is an oven.'), e('There are three windows.'), `${e('There are <b>five</b> chairs.')} (Kaç?)`], lines: 1,
    answers: ['Is there an oven?', 'Are there three windows?', 'How many chairs are there?'], points: 3 },
  { q: `Resme bak. Üç cümle yaz: iki cümle ${e('There is')}, bir cümle ${e('There isn’t')} ile başlasın.`, art: pic('bedroom', 'Yatak, gardırop ve duvarda resim olan bir oda'), items: [''], lines: 3,
    answers: ['There is a bed. There is a wardrobe. There isn’t a mirror.'], points: 3, rubric: 'Her doğru cümle 1 puan. Resimde yatak, gardırop ve resim var; olmayan herhangi bir eşya kabul edilir.' },
  { q: 'İngilizceye çevir.', items: ['Bahçede iki kedi var.', 'Banyoda buzdolabı yok.', 'Benim bir kanepem var.'], lines: 1,
    answers: ['There are two cats in the garden.', 'There isn’t a fridge in the bathroom. / There is not a fridge in the bathroom.', 'I have a sofa.'], points: 4, rubric: 'İlk iki cümle 1,5’er puan, son cümle 1 puan. Son cümlede there is kullanıldıysa puan verme.' },
  { q: 'Kelimeyi doğru yere koyup cümleyi yeniden yaz.', items: [`${e('Ali gets up early.')} (${e('always')})`, `${e('I am late.')} (${e('never')})`, `${e('Do you cook?')} (${e('often')})`], lines: 1,
    answers: ['Ali always gets up early.', 'I am never late. / I’m never late.', 'Do you often cook?'], points: 3 },
  { q: `Evini anlat. Altı cümle yaz: kaç oda var, ne var, ne yok? Sonra öğretmenine evi hakkında bir soru sor.`, items: [''], lines: 6,
    answers: ['I live in a flat in Ankara. There are four rooms. There is a big sofa in the living room. There are two beds in my bedroom. There isn’t a garden, but there is a balcony. I like my kitchen. Is there a garden in your house?'], points: 7,
    rubric: 'Altı cümle 2, doğru is/are 2, olumsuz cümle 1, yer bilgisi (in the …) 1, soru 1 puan. Öğrencinin gerçek bilgileri farklı olabilir.' },
];

export const mistakes = [
  ['In my room has a bed.', 'There is a bed in my room.', '“Odamda var” birebir çevrilir. Sor: Sahip olan bir kişi var mı? Yoksa there ile başla.'],
  ['There is two chairs.', 'There are two chairs.', 'Türkçede “var” tekil ve çoğulda aynıdır. Is/are seçimi için hemen arkadaki isme baktırın.'],
  ['Is there a garden? Yes, it is.', 'Yes, there is.', 'Ders 3’teki kısa cevap kalıbı buraya taşınır. Sorudaki there cevapta kalır.'],
  ['How many chair are there?', 'How many chairs are there?', '“Kaç sandalye” Türkçede tekildir. Two chairs, how many chairs diye birlikte söyletin.'],
  ['There isn’t balcony.', 'There isn’t a balcony.', '“Balkon yok” derken bir kullanılmaz. İngilizcede tek eşyanın önüne a/an gelir.'],
];
