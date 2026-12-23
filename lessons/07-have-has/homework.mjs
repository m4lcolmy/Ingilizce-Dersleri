import { man } from '../../src/lib/art.mjs';
import { people, look } from '../../src/lib/art/insanlar.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8., 9. ve 10. sorular eski konuların tekrarıdır. */
export const mc = [
  { q: e('Murat ___ glasses.'), opts: ['have', 'has', 'is'], ok: 1, why: 'Murat = he. He, she, it ile has kullanılır.' },
  { q: `“Kahverengi gözlerim var.” ${e('I ___ brown eyes.')}`, opts: ['have', 'has', 'am'], ok: 0, why: 'I ile have kullanılır. “I am brown eyes” ise “ben kahverengi gözüm” demek olur.' },
  { q: e('Zeynep ___ two brothers.'), opts: ['is', 'have', 'has'], ok: 2, why: 'Zeynep = she, öyleyse has. “İki erkek kardeşi var” sahipliktir, is olmaz.' },
  { q: '“Onun siyah saçı var.” Hangisi doğru?', opts: ['He is black hair.', 'He has black hair.', 'He has a black hair.'], ok: 1, why: '“Var” = has. Hair a almaz; “a black hair” tek bir saç teli demektir.' },
  { q: '“uzun siyah saç” nasıl söylenir?', opts: ['black long hair', 'hair long black', 'long black hair'], ok: 2, why: 'Önce uzunluk, sonra renk, en sonda isim gelir.' },
  { q: `Resme bak: ${e('He has a ___.')}`, art: look('moustache', 'Bıyıklı bir adam'), opts: ['moustache', 'beard', 'glasses'], ok: 0, why: 'moustache = bıyık, beard = sakal. Glasses çoğuldur, a almaz.' },
  { q: e('My parents ___ three children.'), opts: ['has', 'have', 'are'], ok: 1, why: 'My parents = they. They ile have kullanılır.' },
  { q: e('My brother ___ tall.'), opts: ['has', 'have', 'is'], ok: 2, why: 'Tall sıfattır: kişinin kendisi nasıl? Bu yüzden is.' },
  { q: e('This is Elif. ___ husband has glasses.'), opts: ['Her', 'His', 'She'], ok: 0, why: 'Sahibi Elif’tir: her husband. Kocanın erkek olması seçimi değiştirmez.' },
  { q: `Gözlük elinde. ${e('___ are my glasses.')}`, opts: ['This', 'These', 'That'], ok: 1, why: 'Glasses çoğuldur ve yakındadır: these are.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev Ders 2 ve 6 tekrarını da içerir. */
export const open = [
  { q: `Boşluğa ${e('have')} ya da ${e('has')} yaz.`, items: [e('She ___ a big family.'), e('We ___ a new computer.'), e('My cat ___ green eyes.')], lines: 1,
    answers: ['has', 'have', 'has'], points: 3 },
  { q: 'İngilizcesini yaz.', items: ['Kerem’in kısa siyah saçı var.', 'Mavi gözlerim var.', 'Ninemin gözlüğü var.'], lines: 1,
    answers: ['Kerem has short black hair.', 'I have blue eyes.', 'My grandmother has glasses.'], points: 3 },
  { q: 'Yanlışı düzelt ve cümleyi yeniden yaz.', items: [e('She have brown eyes.'), e('He is a beard.'), e('I have a curly hair.')], lines: 1,
    answers: ['She has brown eyes.', 'He has a beard.', 'I have curly hair.'], points: 3 },
  { q: 'Bu kişi Can’ın dedesi Halil. Resme bak ve dört cümle yaz: adı, yaşlı mı genç mi, sakalı, gözlüğü.', art: man(people.halil, 'Gri sakallı, gözlüklü yaşlı bir adam'), items: [''], lines: 4,
    answers: ['His name is Halil. He is old. He has a grey beard. He has glasses.'], points: 4, rubric: 'Her cümle 1 puan. His yerine he, has yerine is yazılırsa 0,5 puan kır. “White beard” da doğrudur.' },
  { q: 'Ailenden ya da arkadaşlarından birini tarif et. En az beş cümle yaz: kim, boyu, saçı, gözleri ve bir bilgi daha.', items: [''], lines: 6,
    answers: ['This is my sister. Her name is Defne. She is tall. She has long brown hair. She has green eyes. She is a student.'], points: 7,
    rubric: 'Beş cümle 2, doğru has 2, doğru is 1, sıfat sırası 1, büyük harf ve nokta 1 puan. Öğrencinin gerçek bilgileri farklı olabilir.' },
];

export const mistakes = [
  ['He have a beard.', 'He has a beard.', 'Türkçede “var” kişiye göre değişmez. Önce zamiri söylet: he, she, it → has.'],
  ['He is black hair.', 'He has black hair.', '“Saçı siyah” cümlesinde “var” görünmediği için is seçilir. “Siyah saçı var” diye çevirterek düşündür.'],
  ['She has a black hair.', 'She has black hair.', 'Hair bütün olarak düşünülür ve a almaz. A beard, a nose ile yan yana göster.'],
  ['My have a cat.', 'I have a cat.', '“Benim bir kedim var” cümlesindeki “benim” my diye çevrilir. Fiilden önce I gelir.'],
  ['He has long. (boy için)', 'He is tall.', 'Türkçede ikisi de “uzun”dur. Long saç ve eşya, tall insan boyu içindir.'],
];
