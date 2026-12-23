import * as A from '../../src/lib/art/etkinlikler.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* ok: doğru seçeneğin sırası (0-2). 8, 9 ve 10. sorular eski derslerin tekrarıdır. */
export const mc = [
  { q: e('Look! It ___ outside.'), opts: ['raining', 'is raining', 'is rain'], ok: 1, why: 'İki parça birlikte gelir: is + raining.' },
  { q: e('They ___ for the bus now.'), opts: ['are waiting', 'is waiting', 'waiting'], ok: 0, why: 'They ile are kullanılır, fiil -ing alır: are waiting.' },
  { q: `${e('<b>make</b>')} fiilinin -ing hâli nasıl yazılır?`, opts: ['makeing', 'makking', 'making'], ok: 2, why: 'Sondaki okunmayan e düşer: making.' },
  { q: e('He is ___ on a chair.'), opts: ['siting', 'sit', 'sitting'], ok: 2, why: 'Tek ünlü + tek ünsüzle biten kısa fiilde son harf çiftlenir: sitting.' },
  { q: e('“Are you listening to music?” “No, ___.”'), opts: ['I’m not', 'I don’t', 'I can’t'], ok: 0, why: 'Soru are ile başladı, kısa cevap am ile biter: No, I’m not.' },
  { q: `Resme bak: ${e('He is ___.')}`, art: A.laughing('can', 'Ağzı açık, sesli gülen bir adam'), opts: ['crying', 'laughing', 'sleeping'], ok: 1, why: 'laugh = sesli gülmek, cry = ağlamak, sleep = uyumak.' },
  { q: e('“Zeynep is standing near the window. She is wearing a coat. She is waiting for her brother.”') + '<br>Zeynep için hangisi doğru?', opts: ['She isn’t sitting.', 'She is wearing a hat.', 'She is waiting for the bus.'], ok: 0, why: 'Zeynep ayakta duruyor (standing), yani oturmuyor. Palto giyiyor ve ağabeyini bekliyor.' },
  { q: e('She can ___ the piano very well.'), opts: ['plays', 'playing', 'play'], ok: 2, why: 'Can’dan sonra fiil yalın kalır: can play.' },
  { q: e('We don’t have ___ milk in the fridge.'), opts: ['some', 'any', 'a'], ok: 1, why: 'Olumsuz cümlede any kullanılır. Milk sayılmaz, a almaz.' },
  { q: e('I ___ coffee with milk every morning.'), opts: ['drink', 'drinks', 'am drink'], ok: 0, why: 'Her sabah yapılan iş geniş zamandır. I ile fiil yalın kalır: drink.' },
];

/* items: ayrı cevap satırları; lines: PDF'teki satır sayısı. 4. görev eski ders tekrarıdır. */
export const open = [
  { q: `Fiili şu anda oluyormuş gibi yaz. Örnek: ${e('I (read) am reading.')}`, items: [e('She (dance) ___.'), e('They (run) ___ in the park.'), e('I (wear) ___ a hat.')], lines: 1,
    answers: ['She is dancing. / She’s dancing.', 'They are running in the park. / They’re running in the park.', 'I am wearing a hat. / I’m wearing a hat.'], points: 3 },
  { q: 'Cümleyi parantezdeki gibi değiştir.', items: [`${e('He is sleeping.')} (olumsuz)`, `${e('You are waiting.')} (soru)`, `${e('We are watching TV.')} (olumsuz)`, `${e('She is crying.')} (soru)`], lines: 1,
    answers: ['He is not sleeping. / He isn’t sleeping.', 'Are you waiting?', 'We are not watching TV. / We aren’t watching TV.', 'Is she crying?'], points: 4 },
  { q: 'Resme bak. Bu adam şu anda ne yapıyor, ne giyiyor? İki cümle yaz. (Elindeki: ' + e('a box') + ')', art: A.rainWait('kerem', 'Yağmurda paltolu, şapkalı, elinde kutu olan bir adam'), items: [''], lines: 2,
    answers: ['He is holding a box. He is wearing a coat and a hat.'], points: 3, rubric: 'Her cümle 1,5 puan. He is carrying a box da doğrudur. Am/is/are ya da -ing eksikse 0,5 puan kır.' },
  { q: 'Eski derslerden: İngilizcesini yaz.', items: ['Ben araba kullanamam.', 'Biraz ekmeğe ihtiyacımız var.', 'O (Ali) erken kalkar.'], lines: 1,
    answers: ['I can’t drive. / I cannot drive.', 'We need some bread.', 'He gets up early.'], points: 3 },
  { q: 'Şu anda evinde neler oluyor? En az beş cümle yaz. Sen ve ailen ne yapıyorsunuz, ne giyiyorsun, hava nasıl? En az bir cümle olumsuz olsun.', items: [''], lines: 6,
    answers: ['I am sitting in my bedroom. I am writing in my notebook. I am wearing glasses. My mother is cooking dinner. My brother is not studying. He is watching TV. It is raining outside.'], points: 7,
    rubric: 'Beş cümle 2, am/is/are ve -ing birlikte 2, olumsuz cümle 1, -ing yazımı 1, büyük harf ve nokta 1 puan. Öğrencinin anlattıkları farklı olabilir.' },
];

export const mistakes = [
  ['I drinking tea.', 'I am drinking tea.', 'Türkçedeki -yor tek ektir, öğrenci -ing’i yeterli sanır. İki parçayı iki parmakla göster: am ve -ing.'],
  ['He is drink tea.', 'He is drinking tea.', 'Bu kez ikinci parça eksik. “is” görünce fiilin sonunu kontrol ettir.'],
  ['I am wanting tea.', 'I want tea.', '“İstiyorum” Türkçede -yor alır. Want, like, love ve need -ing almaz.'],
  ['He is makeing a cake.', 'He is making a cake.', 'Sondaki e düşer. Run, sit, swim gibi kısa fiillerde ise son harf çiftlenir.'],
];
