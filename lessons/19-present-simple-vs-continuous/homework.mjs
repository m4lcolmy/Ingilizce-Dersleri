import { pair, place, fridge } from '../../src/lib/art/yiyecekler.mjs';
import { cast } from '../01-am-is-are/lesson.mjs';
const e = (s) => `<span lang="en">${s}</span>`;

export const intro = 'Yaklaşık 20 dakika sürer. Önce testi çöz, sonra yazma görevlerini tamamla.';

/* 8. ve 9. sorular eski konulardandır (Ders 17 ve 14). */
export const mc = [
  { q: e('Murat ___ tea every morning.'), opts: ['is drinking', 'drinks', 'drink'], ok: 1, why: 'Every morning alışkanlık anlatır: drinks. Murat = he, fiil -s alır.' },
  { q: e('Look! Can ___ in the park.'), opts: ['runs', 'run', 'is running'], ok: 2, why: '“Look!” şu anda olan bir şeyi gösterir: is running.' },
  { q: e('I ___ some water now.'), opts: ['want', 'am wanting', 'am want'], ok: 0, why: 'Want istek fiilidir; now olsa da -ing almaz.' },
  { q: `Bugünkü resme bak: ${e('Today Can ___.')}`, art: pair({ ...cast.can, mood: 'happy' }, 'ride', 'walk', 'Genelde bisiklete binen genç bugün yürüyor'), opts: ['is riding a bike', 'rides a bike', 'is walking'], ok: 2, why: 'Soldaki resim her zamanki durumdur. Bugün yürüyor: is walking.' },
  { q: e('We ___ at a hotel this week.'), opts: ['are staying', 'staying', 'are stay'], ok: 0, why: 'Bu hafta geçici bir dönemdir: are + staying.' },
  { q: e('What ___ on Sundays?'), opts: ['are you doing usually', 'do you usually do', 'you usually do'], ok: 1, why: 'Alışkanlık sorusu do ile kurulur: What do you usually do?' },
  { q: `Resme bak: ${e('This is a ___.')}`, art: place('suit', 'Askıda bir ceket, gömlek ve kravat'), opts: ['boss', 'suit', 'beach'], ok: 1, why: 'suit = takım elbise. Boss: patron, beach: plaj.' },
  { q: `Resme bak: ${e('There isn’t ___ milk in the fridge.')}`, art: fridge(['butter', 'egg', 'cheese'], 'milkBottle', 'Buzdolabında sütün yeri boş'), opts: ['any', 'some', 'a'], ok: 0, why: 'Olumsuz cümlede any kullanılır.' },
  { q: e('There ___ three bedrooms in our flat.'), opts: ['is', 'has', 'are'], ok: 2, why: 'Three bedrooms çoğuldur: there are.' },
  { q: `${e('“Anna usually works in a hospital in Germany, but this week she is on holiday. She is visiting Elif in İstanbul.”')}<br>Anna bu hafta ne yapıyor?`, opts: ['Hastanede çalışıyor.', 'Elif’i ziyaret ediyor.', 'Almanya’da dinleniyor.'].map((x) => `<span lang="tr">${x}</span>`), ok: 1, why: '“She is visiting Elif” bu haftayı anlatır. Works in a hospital her zamanki işidir.' },
];

/* 4. görev eski konudandır (Ders 17: some/any). */
export const open = [
  { q: 'Ayraçtaki fiili doğru biçimde yaz.', items: [e('My boss ___ to work by train every day. (go)'), e('They ___ dinner at the moment. (cook)'), e('She ___ the answer. (know)'), e('He usually ___ a suit. (wear)')], lines: 1,
    answers: ['goes', 'are cooking', 'knows', 'wears'], points: 4 },
  { q: `Cümleyi ${e('now')} ile yeniden yaz. Örnek: ${e('He drinks tea every day. He is drinking tea now.')}`, items: [e('I read a book every day.'), e('She plays the piano every day.'), e('We walk in the park every day.')], lines: 1,
    answers: ['I am reading a book now.', 'She is playing the piano now.', 'We are walking in the park now.'], points: 3 },
  { q: 'İki resme bak. İki cümle yaz: genelde ne yapıyor, bugün ne yapıyor?', art: pair(cast.kerem, 'bus', 'sunbathe', 'Genelde otobüs kullanan adam bugün plajda dinleniyor'), items: [''], lines: 2,
    answers: ['He usually drives a bus. Today he is relaxing on the beach.'], points: 4, rubric: 'Her cümle 2 puan: doğru fiil 1, doğru biçim 1.' },
  { q: 'Buzdolabını anlat. Bir olumlu, bir olumsuz cümle yaz.', items: [`${e('some')} ile:`, `${e('any')} ile:`], lines: 1,
    answers: ['There is some cheese in my fridge. / I have some cheese.', 'There aren’t any eggs in my fridge. / I don’t have any eggs.'], points: 4, rubric: 'Her cümle 2 puan. Eşya öğrenciye göre değişir.' },
  { q: 'Tatildesin. Arkadaşına bir mesaj yaz. En az beş cümle: neredesin, hava nasıl, şu anda ne yapıyorsun, genelde bu saatte ne yaparsın?', items: [''], lines: 6,
    answers: ['Hello! I am on holiday in Antalya. I am staying at a hotel near the beach. The weather is sunny. At the moment I am relaxing and drinking juice. I usually work in the afternoon, but today I am not working!'], points: 5,
    rubric: 'Beş cümle 1, en az iki doğru -ing cümlesi 2, usually ile doğru bir cümle 1, büyük harf ve nokta 1 puan.' },
];

export const mistakes = [
  ['I am usually drink tea.', 'I usually drink tea.', 'İki yapı karışıyor. Am varsa -ing gerekir; alışkanlıkta am yoktur.'],
  ['I am drinking tea every day.', 'I drink tea every day.', 'Türkçede “her gün içiyorum” denir. -iyor ekine değil zaman sözcüğüne baktırın.'],
  ['I drink tea now.', 'I am drinking tea now.', 'Now ve at the moment şu anı gösterir: am + -ing.'],
  ['I am wanting a coffee.', 'I want a coffee.', 'Like, love, want, know, need ve sahiplik anlamındaki have -ing almaz.'],
  ['He working today.', 'He is working today.', 'Am/is/are atlanıyor. İki pembe parçayı birlikte gösterin.'],
];
