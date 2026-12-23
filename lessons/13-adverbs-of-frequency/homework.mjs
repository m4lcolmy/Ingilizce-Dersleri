import { act } from '../../src/lib/art/rutinler.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8. ve 9. sorular Ders 11-12 tekrarıdır. */
export const mc = [
  { q: '“Ben her zaman erken kalkarım.” cümlesinin İngilizcesi hangisi?', opts: ['I get up always early.', 'I always get up early.', 'I am always get up early.'], ok: 1, why: 'Always özne ile fiilin arasına girer. Fiil olduğu için am kullanılmaz.' },
  { q: e('Kerem ___ late.'), opts: ['is never', 'never is', 'isn’t never'], ok: 0, why: 'Never, is’ten sonra gelir. Never zaten olumsuz olduğu için isn’t kullanılmaz.' },
  { q: '“Ben asla kahve içmem.” cümlesinin İngilizcesi hangisi?', opts: ['I don’t never drink coffee.', 'I never don’t drink coffee.', 'I never drink coffee.'], ok: 2, why: 'Türkçede iki, İngilizcede bir olumsuz vardır. Never yeterlidir.' },
  { q: e('I start work at nine ___ Monday.'), opts: ['on', 'in', 'at'], ok: 0, why: 'Günlerden önce on kullanılır: on Monday.' },
  { q: e('We usually watch TV ___ weekend.'), opts: ['in the', 'at', 'at the'], ok: 2, why: 'Hafta sonu kalıbı: at the weekend.' },
  { q: e('Can plays football on Tuesday and Friday. He plays football ___ a week.'), opts: ['once', 'twice', 'two'], ok: 1, why: 'Haftada iki gün: twice a week. Once bir kez demektir.' },
  { q: `“Anneni ne sıklıkta ararsın?” ${e('How ___ do you call your mother?')}`, opts: ['time', 'often', 'always'], ok: 1, why: 'Ne sıklıkta = How often.' },
  { q: `${e('“___ do you live?” “In İstanbul.”')}`, opts: ['Where', 'When', 'Who'], ok: 0, why: 'Cevap bir yer: Where = nerede.' },
  { q: e('___ she work on Friday?'), opts: ['Is', 'Do', 'Does'], ok: 2, why: 'She ile does kullanılır ve fiil yalın kalır: Does she work?' },
  { q: `${e('“I work on Monday, Tuesday and Wednesday. I usually study on Thursday. I am always free on Friday.”')}<br>Hangisi doğru?`, opts: ['He never works on Friday.', 'He works twice a week.', 'He is free on Monday.'], ok: 0, why: 'Cuma günü her zaman boş: He never works on Friday. Haftada üç gün çalışıyor.' },
];

/* 4. görev Ders 11 tekrarıdır. */
export const open = [
  { q: 'Parantezdeki kelimeyi doğru yere koy ve cümleyi yeniden yaz.', items: [e('He walks to school. (often)'), e('They are late. (never)'), e('We cook dinner. (usually)')], lines: 1,
    answers: ['He often walks to school.', 'They are never late. / They’re never late.', 'We usually cook dinner.'], points: 3 },
  { q: `Boşluğa ${e('on, at')} ya da ${e('in')} yaz.`, items: [e('I have free time ___ Wednesday.'), e('She studies ___ the afternoon.'), e('They play chess ___ the weekend.')], lines: 1,
    answers: ['on', 'in', 'at'], points: 3 },
  { q: 'İngilizcesini yaz.', items: ['Ben hafta sonu asla çalışmam.', 'O (Elif) genellikle yorgun.', 'Biz ayda bir kez balık yeriz.'], lines: 1,
    answers: ['I never work at the weekend.', 'She is usually tired. / She’s usually tired.', 'We eat fish once a month.'], points: 3 },
  { q: `Resme bak. Bu kişi hakkında ${e('Does he…?')} ile bir soru yaz, sonra kısa cevap ver.`, art: act('take the bus', 'Durakta otobüse binen bir adam'), items: [''], lines: 2,
    answers: ['Does he take the bus? Yes, he does.'], points: 4, rubric: 'Soru 2 puan, kısa cevap 2 puan. “Does he takes” yazılırsa 1 puan kır. “Does he walk to work? No, he doesn’t.” da doğrudur.' },
  { q: `Haftanı anlat. En az altı cümle yaz. En az dört farklı sıklık kelimesi, iki gün adı ve bir de ${e('once')} ya da ${e('twice')} kullan.`, items: [''], lines: 7,
    answers: ['I always get up at seven o’clock on Monday. I usually take the bus to work. I am often tired in the evening. I sometimes play chess on Friday. I never cook. I call my mother twice a week.'], points: 7,
    rubric: 'Altı cümle 2, dört sıklık kelimesi 2, doğru yer 1, iki gün adı ve once/twice 1, büyük harf ve nokta 1 puan. Öğrencinin gerçek haftası farklı olabilir.' },
];

export const mistakes = [
  ['I don’t never go.', 'I never go.', 'Türkçede “asla gitmem” iki kez olumsuzdur. Never varsa don’t’un üstünü çizdir.'],
  ['She always is tired.', 'She is always tired.', 'Am/is/are’dan sonra, öbür fiillerden önce. İki cümleyi alt alta yazıp yeri işaretle.'],
  ['I go always to school.', 'I always go to school.', 'Sıklık kelimesi özne ile fiilin arasına girer.'],
  ['I work Monday.', 'I work on Monday.', 'Türkçede gün adı ek almaz. Gün = on, saat = at, günün bölümü = in the.'],
];
