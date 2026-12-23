import * as A from '../../src/lib/art/etkinlikler.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8, 9 ve 10. sorular eski derslerin tekrarıdır. */
export const mc = [
  { q: e('She can ___ very well.'), opts: ['sings', 'to sing', 'sing'], ok: 2, why: 'Can’dan sonra fiil yalın kalır: -s de to da almaz.' },
  { q: e('“___ drive?” “Yes, I can.”'), opts: ['Can you', 'Do you can', 'You can do'], ok: 0, why: 'Soruda can başa geçer. Can varken do kullanılmaz.' },
  { q: e('The box is very heavy. I ___ carry it.'), opts: ['can', 'can’t', 'don’t can'], ok: 1, why: 'Kutu çok ağır, yani taşıyamam: I can’t carry it.' },
  { q: e('“Can Zeynep play the guitar?” “No, ___.”'), opts: ['she can’t', 'she isn’t', 'she doesn’t'], ok: 0, why: 'Soru can ile başladı, kısa cevap da can’t ile biter.' },
  { q: `Resme bak: ${e('He can ___ a bike.')}`, art: A.fix('can', 'Elinde anahtarla bisiklet tamir eden bir adam'), opts: ['carry', 'climb', 'fix'], ok: 2, why: 'fix = tamir etmek, carry = taşımak, climb = tırmanmak.' },
  { q: e('Murat is a good driver. He can drive ___.'), opts: ['good', 'well', 'heavy'], ok: 1, why: 'Good kişiyi ya da eşyayı, well işin nasıl yapıldığını anlatır.' },
  { q: e('“Ali can cook very well. He is strong, but he can’t swim.”') + '<br>Ali için hangisi doğru?', opts: ['He can swim.', 'He can cook.', 'He isn’t strong.'], ok: 1, why: 'Metinde “Ali can cook very well” yazıyor. Yüzemez ama güçlüdür.' },
  { q: e('___ two bedrooms in the flat.'), opts: ['There are', 'There is', 'They are'], ok: 0, why: 'İki yatak odası çoğuldur: There are. Var demek için there kullanılır.' },
  { q: `Resme bak: ${e('The cat is ___ the table.')}`, art: A.catUnderTable('Masanın altında oturan bir kedi'), opts: ['behind', 'between', 'under'], ok: 2, why: 'under = altında, behind = arkasında, between = arasında.' },
  { q: e('Kerem ___ to bed late.'), opts: ['usually goes', 'goes usually', 'usually go'], ok: 0, why: 'Sıklık kelimesi fiilden önce gelir, he ile fiil -s alır: usually goes.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev eski ders tekrarıdır. */
export const open = [
  { q: `Cümleyi ${e('can')} ile yeniden yaz. Örnek: ${e('He runs fast. He can run fast.')}`, items: [e('She speaks English.'), e('He drives a bus.'), e('They play chess.')], lines: 1,
    answers: ['She can speak English.', 'He can drive a bus.', 'They can play chess.'], points: 3 },
  { q: 'Cümleyi önce olumsuz yap, sonra soruya çevir.', items: [`${e('He can swim.')} (olumsuz)`, `${e('He can swim.')} (soru)`, `${e('You can fix the computer.')} (olumsuz)`, `${e('You can fix the computer.')} (soru)`], lines: 1,
    answers: ['He can’t swim. / He cannot swim.', 'Can he swim?', 'You can’t fix the computer. / You cannot fix the computer.', 'Can you fix the computer?'], points: 4 },
  { q: 'Resme bak. Bu adam hakkında iki cümle yaz: biri nasıl biri olduğunu, öbürü ne yapabildiğini anlatsın.', art: A.strong('aliSade', 'Ağırlık kaldıran güçlü bir adam'), items: [''], lines: 2,
    answers: ['He is strong. He can carry heavy boxes.'], points: 3, rubric: 'Her cümle 1,5 puan. Can’dan sonra fiil yalın değilse 0,5 puan kır.' },
  { q: 'Eski derslerden: İngilizcesini yaz.', items: ['Banka otelin yanında.', 'Mutfakta iki sandalye var.', 'Ben et sevmem.'], lines: 1,
    answers: ['The bank is next to the hotel.', 'There are two chairs in the kitchen.', 'I don’t like meat.'], points: 3 },
  { q: `Kendini ve bir arkadaşını anlat. En az beş cümle yaz. ${e('Can, can’t')} ve ${e('very well')} ya da ${e('a little')} kullan.`, items: [''], lines: 6,
    answers: ['I can swim very well. I can speak English a little. I can’t drive. My friend Deniz can play the piano. She can’t cook, but she can sing.'], points: 7,
    rubric: 'Beş cümle 2, doğru can ve can’t 2, yalın fiil 1, very well ya da a little 1, büyük harf ve nokta 1 puan.' },
];

export const mistakes = [
  ['He can swims.', 'He can swim.', 'Öğrenci he görünce s ekler. Can bu işi üstlenir: ondan sonra fiil hiç değişmez.'],
  ['I can to swim.', 'I can swim.', '“Yüzmek” sözünü “to swim” diye düşünür. Can ile fiil arasına hiçbir şey girmez.'],
  ['Do you can drive?', 'Can you drive?', 'Geniş zaman sorusundaki do buraya taşınır. Can kendi sorusunu kendisi kurar.'],
  ['I can play good the piano.', 'I can play the piano well.', 'Türkçede “iyi” fiilden önce gelir. İngilizcede işi well anlatır ve sona gelir.'],
];
