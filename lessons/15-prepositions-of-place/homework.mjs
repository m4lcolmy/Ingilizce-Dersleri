import { position, place, cityMap } from '../../src/lib/art/yerler.mjs';
const e = (s) => `<span lang="en">${s}</span>`;
/* Harita, küçük resim kutusuna sığmadığı için sorunun içine geniş olarak konur. */
const map = cityMap({ top: ['library', 'bank', 'cinema'], bottom: ['hotel', 'café', 'pharmacy'] }, 'Üstte kütüphane, banka, sinema. Altta otel, kafe, eczane.').replace('class="art"', 'style="display:block;width:100%;max-width:520px;height:auto;margin:.6em 0"');

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. soru Ders 14, 9. soru Ders 13 tekrarıdır. */
export const mc = [
  { q: `Resme bak: ${e('The cat is ___ the box.')}`, art: position('behind', 'Kutunun arkasından bakan kedi'), opts: ['in front of', 'on', 'behind'], ok: 2, why: 'Kutu önde, kedi arkada: behind = arkasında.' },
  { q: `Resme bak: ${e('The cat is ___ the table.')}`, art: position('under', 'Masanın altındaki kedi'), opts: ['under', 'on', 'between'], ok: 0, why: 'Kedi masanın altında: under = altında.' },
  { q: '“Eczane bankanın yanında.” cümlesinin İngilizcesi hangisi?', opts: ['The pharmacy is the bank next to.', 'The pharmacy is next to the bank.', 'The pharmacy is next the bank.'], ok: 1, why: 'Edat isimden önce gelir ve iki kelimedir: next to the bank.' },
  { q: e('The café is ___ the bank and the hotel.'), opts: ['between', 'next', 'on'], ok: 0, why: 'İki yer adı ve and var: between … and … = ikisinin arasında.' },
  { q: e('The bus is in front ___ the station.'), opts: ['to', 'the', 'of'], ok: 2, why: 'Kalıp üç kelimedir: in front of.' },
  { q: 'Bu yer neresi?', art: place('library', 'Çatısında açık kitap olan bina'), opts: ['hospital', 'library', 'cinema'], ok: 1, why: 'İçinde kitaplar var: library = kütüphane.' },
  { q: '“Affedersiniz, istasyon nerede?” sorusunun İngilizcesi hangisi?', opts: ['Excuse me, where the station is?', 'Thank you, where is the station?', 'Excuse me, where is the station?'], ok: 2, why: 'Birine seslenirken Excuse me denir. Soruda is, the station’dan önce gelir.' },
  { q: e('___ two hotels in my street.'), opts: ['There are', 'There is', 'They are'], ok: 0, why: 'Two hotels çoğul, bu yüzden there are.' },
  { q: '“Ali her zaman erken kalkar.” cümlesinin İngilizcesi hangisi?', opts: ['Ali gets up always early.', 'Ali always gets up early.', 'Ali never gets up early.'], ok: 1, why: 'Always fiilden önce gelir. Never “hiçbir zaman” demektir.' },
  { q: `${e('“The cinema is opposite the museum. The restaurant is next to the cinema.”')}<br>${e('What is next to the restaurant?')}`, opts: ['The museum.', 'The cinema.', 'The hotel.'], ok: 1, why: 'Restoran sinemanın yanında; öyleyse sinema da restoranın yanında.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 12 ve 14 tekrarıdır. */
export const open = [
  { q: `Haritaya bak ve tam cümleyle cevap ver.${map}`, items: [e('Where is the bank?'), e('Where is the café? (opposite)'), e('Where is the pharmacy? (next to)')], lines: 1,
    answers: ['It is between the library and the cinema. / It is next to the library. / It is opposite the café.', 'It is opposite the bank.', 'It is next to the café.'], points: 3 },
  { q: 'Kelimeleri sıraya koy ve cümleyi yaz.', items: [e('is / the chair / under / the bag'), e('the museum / the bus / in front of / is'), e('my house / there / a park / near / is')], lines: 1,
    answers: ['The bag is under the chair.', 'The bus is in front of the museum.', 'There is a park near my house.'], points: 3, rubric: 'Birinci maddede “The chair is under the bag.” dil olarak doğrudur ama anlamca tuhaftır; tam puan ver ve konuş.' },
  { q: 'İngilizcesini yaz.', items: ['Telefon masanın üstünde.', 'Kediler kutunun içinde.', 'Affedersiniz, hastane nerede?'], lines: 1,
    answers: ['The phone is on the table.', 'The cats are in the box.', 'Excuse me, where is the hospital?'], points: 3 },
  { q: `Cevaba uygun soruyu yaz. Örnek: ${e('She lives in Ankara. Where does she live?')}`, items: [e('Kenji lives in İstanbul.'), e('He calls Can because he is tired.'), e('Yes, there is a bank in this street.')], lines: 1,
    answers: ['Where does Kenji live?', 'Why does he call Can?', 'Is there a bank in this street?'], points: 4, rubric: 'İlk iki soru 1,5’er, üçüncü 1 puan. Do/does eksikse 0,5 puan kır.' },
  { q: 'Bir sokak anlat. En az altı cümle yaz. En az dört farklı edat ve beş yer adı kullan.', items: [''], lines: 7,
    answers: ['I live in a small street in Ankara. There is a café near my house. The café is between the bank and the pharmacy. The supermarket is opposite the café. There are two old chairs in front of the café. The library is next to the supermarket.'], points: 7,
    rubric: 'Altı cümle 2, dört farklı edat 2, beş yer adı 1, doğru sıra (edat + isim) 1, büyük harf ve nokta 1 puan.' },
];

export const mistakes = [
  ['The bank is the hotel next to.', 'The bank is next to the hotel.', 'Türkçede “yanında” isimden sonra gelir. İngilizcede edat isimden önce durur.'],
  ['The bus is in front the bank.', 'The bus is in front of the bank.', 'In front of tek anlam taşıyan üç kelimedir. Next to da iki kelimedir; parçaları birlikte öğretin.'],
  ['The phone on the table.', 'The phone is on the table.', 'Türkçede “Telefon masada” cümlesinde fiil görünmez. İngilizcede is gerekir.'],
  ['The café is opposite of the bank.', 'The café is opposite the bank.', 'In front of ile karışır. Opposite yer anlatırken arkasından of gelmez.'],
  ['The cat is between the box.', 'The cat is in the box. / The cat is between the box and the chair.', 'Between için iki şey gerekir.'],
];
