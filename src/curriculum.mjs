// Tek müfredat burasıdır: 20 ders ve ara dersler (name, tag, review). CLAUDE.md ve PROGRESS.md tabloları bununla aynı kalır (test denetler).
// sentence: dersin sonunda kurulabilen örnek cümle. Roller: s=özne v=fiil n=olumsuz c=geri kalan
// ep: "Assalamualaikum Iman" bölümü. words: ders yenilenene kadar geçerli kelime planı.
// old: ders henüz yenilenmedi; sitede duran eski dersin bilgileri. Ders yenilenince old ve words satırları silinir.
export const curriculum = [
  { n: 1, slug: '01-am-is-are', ep: [6], grammar: 'Subject Pronouns & Am/Is/Are', vocab: 'Arkadaşlar, oyuncaklar, duygular', sentence: [['s', 'The robot'], ['v', 'is'], ['c', 'amazing']] },
  { n: 2, slug: '02-am-is-are-negative', ep: [4], grammar: 'Am/Is/Are — Negative', vocab: 'Dondurma günü, sıfatlar', sentence: [['s', 'The van'], ['v', 'is not'], ['c', 'slow']],
    words: ['not', "isn't", "aren't", 'plane', 'ice cream', 'van', 'day', 'beautiful', 'slow', 'good', 'easy', 'big', 'old'],
    old: { slug: '02-am-is-are-negative', grammar: 'Am/Is/Are — Negative', vocab: 'Sıfatlar ve zıt anlamları', sentence: [['s', 'I'], ['v', 'am not'], ['c', 'tired']] } },
  { n: 3, slug: '03-am-is-are-questions', ep: [6, 4], grammar: 'Am/Is/Are — Questions, Who/Where', vocab: 'Dondurma çeşitleri, soru kelimeleri', sentence: [['c', 'Where'], ['v', 'is'], ['s', 'the robot']], end: '?',
    words: ['yes', 'no', 'who', 'where', 'chocolate', 'vanilla', 'strawberry', 'son', 'okay', 'say', 'eat', 'forget'],
    old: { slug: '03-am-is-are-questions', grammar: 'Am/Is/Are — Questions', vocab: 'Ülkeler, milliyetler, tanışma', sentence: [['v', 'Are'], ['s', 'you'], ['c', 'from Japan']], end: '?' } },
  // Ara ders: 2026 öğrencisi 1-3'ü eski kelimelerle gördü. Yeni 1-3'ün kelimelerini tek derste verir; yeni öğrenci atlar.
  { n: 3.5, name: 'Kelime tekrarı 1–3', tag: '1–3', review: true, ep: [6, 4], slug: '03b-kelime-tekrari', grammar: 'Word Review: Lessons 1–3', vocab: 'Oyuncaklar, dondurma, soru kelimeleri', sentence: [['c', 'Where'], ['v', 'is'], ['s', 'the robot']], end: '?' },
  { n: 4, slug: '04-a-an-plural', ep: [6], grammar: 'A/An, Singular & Plural', vocab: 'Oyuncaklar', sentence: [['s', 'They'], ['v', 'are'], ['c', 'new toys']],
    old: { slug: '04-a-an-plural', grammar: 'A/An, Singular & Plural', vocab: 'Günlük eşyalar', sentence: [['s', 'It'], ['v', 'is'], ['c', 'an umbrella']] } },
  { n: 5, slug: '05-this-that-these-those', ep: [6], grammar: 'This/That/These/Those', vocab: 'Oyuncaklar, ödünç alma', sentence: [['s', 'This'], ['v', 'is'], ['c', 'a new robot']],
    old: { slug: '05-this-that-these-those', grammar: 'This/That/These/Those', vocab: 'Ev ve sınıf eşyaları', sentence: [['s', 'These'], ['v', 'are'], ['c', 'new chairs']] } },
  { n: 6, slug: '06-my-your-have-has', ep: [4], grammar: 'My/Your/His/Her, Have/Has', vocab: 'Sahip olunan şeyler, aile', sentence: [['s', 'He'], ['v', 'has'], ['c', 'my robot']],
    old: { slug: '06-possessive-adjectives', grammar: 'Possessive Adjectives', vocab: 'Aile', sentence: [['s', 'My brother'], ['v', 'is'], ['c', 'a chef']] } },
  { n: 7, slug: '07-lets-dont', ep: [2], grammar: 'Let’s, Don’t', vocab: 'Temizlik', sentence: [['v', 'Don’t forget']],
    old: { slug: '07-have-has', grammar: 'Have/Has', vocab: 'Fiziksel özellikler', sentence: [['s', 'He'], ['v', 'has'], ['c', 'short black hair']] } },
  { n: 8, slug: '08-simple-present', ep: [2], grammar: 'Simple Present — I/You/We/They', vocab: 'Temizlik, her gün yapılanlar', sentence: [['s', 'We'], ['v', 'eat'], ['c', 'ice cream every day']],
    old: { slug: '08-simple-present', grammar: 'Simple Present — Affirmative', vocab: 'Günlük rutinler', sentence: [['s', 'I'], ['v', 'get up'], ['c', 'at seven o’clock']] } },
  { n: 9, slug: '09-simple-present-he-she-it', ep: [5], grammar: 'Simple Present — He/She/It, Always/Never', vocab: 'Bilmek, görmek', sentence: [['s', 'He'], ['c', 'always'], ['v', 'says'], ['c', 'Bismillah']],
    old: { slug: '09-simple-present-he-she-it', grammar: 'Simple Present — He/She/It', vocab: 'Hobiler ve aktiviteler', sentence: [['s', 'He'], ['v', 'plays'], ['c', 'football on Sundays']] } },
  { n: 10, slug: '10-dont-doesnt', ep: [5], grammar: 'Don’t/Doesn’t', vocab: 'Doğru ve yanlış davranışlar', sentence: [['s', 'He'], ['v', 'doesn’t forget']],
    old: { slug: '10-dont-doesnt', grammar: 'Don’t/Doesn’t', vocab: 'Yiyecekler ve tercihler', sentence: [['s', 'I'], ['v', 'don’t like'], ['c', 'coffee with milk']] } },
  { n: 11, slug: '11-do-does', ep: [3], grammar: 'Do/Does', vocab: 'Uyku, günün zamanları', sentence: [['v', 'Do'], ['s', 'you'], ['v', 'eat'], ['c', 'ice cream']], end: '?',
    old: { slug: '11-do-does', grammar: 'Do/Does', vocab: 'Günlük alışkanlıklar', sentence: [['v', 'Do'], ['s', 'you'], ['v', 'drink'], ['c', 'tea in the morning']], end: '?' } },
  { n: 12, slug: '12-wh-questions', ep: [3], grammar: 'WH-Questions', vocab: 'Uyku, nedenler', sentence: [['c', 'What'], ['v', 'do'], ['s', 'you'], ['v', 'say']], end: '?',
    old: { slug: '12-wh-questions', grammar: 'WH-Questions', vocab: 'Günlük iletişim', sentence: [['c', 'What time'], ['v', 'do'], ['s', 'you'], ['v', 'go'], ['c', 'to work']], end: '?' } },
  { n: 13, slug: '13-can-object-pronouns', ep: [7], grammar: 'Can/Can’t, Me/Us/Them', vocab: 'Yarış, hareketler', sentence: [['s', 'I'], ['v', 'can help'], ['c', 'them']],
    old: { slug: '13-adverbs-of-frequency', grammar: 'Adverbs of Frequency', vocab: 'Zaman ve sıklık', sentence: [['s', 'I'], ['c', 'usually'], ['v', 'go'], ['c', 'to bed at eleven']] } },
  { n: 14, slug: '14-must-should', ep: [1], grammar: 'Must/Should', vocab: 'Oruç, yemek vakitleri', sentence: [['s', 'We'], ['v', 'should say'], ['c', 'Bismillah']],
    old: { slug: '14-there-is-there-are', grammar: 'There Is/There Are', vocab: 'Ev, odalar ve mobilyalar', sentence: [['s', 'There'], ['v', 'are'], ['c', 'two beds in my room']] } },
  { n: 15, slug: '15-there-is-place', ep: [10], grammar: 'There Is/There Are, Some/Any, Prepositions of Place', vocab: 'Karanlık, evin yerleri', sentence: [['s', 'There'], ['v', 'is'], ['c', 'some light in the room']],
    old: { slug: '15-prepositions-of-place', grammar: 'Prepositions of Place', vocab: 'Şehir ve konumlar', sentence: [['s', 'The bank'], ['v', 'is'], ['c', 'next to the supermarket']] } },
  { n: 16, slug: '16-present-continuous', ep: [9], grammar: 'Present Continuous', vocab: 'Abdest, vücut', sentence: [['s', 'He'], ['v', 'is washing'], ['c', 'his hands']],
    old: { slug: '16-can-cant', grammar: 'Can/Can’t', vocab: 'Yetenekler', sentence: [['s', 'I'], ['v', 'can swim'], ['c', 'but'], ['s', 'I'], ['v', 'can’t drive']] } },
  { n: 17, slug: '17-past-be', ep: [8], grammar: 'Past — Was/Were', vocab: 'Yemek', sentence: [['s', 'The food'], ['v', 'was'], ['c', 'good']],
    old: { slug: '17-some-any', grammar: 'Some/Any, Countable/Uncountable Nouns', vocab: 'Alışveriş ve yemek', sentence: [['s', 'We'], ['v', 'need'], ['c', 'some milk and two tomatoes']] } },
  { n: 18, slug: '18-past-verbs', ep: [8], grammar: 'Past — Did, Made, Said', vocab: 'Yemek, yapılan işler', sentence: [['s', 'He'], ['v', 'said'], ['c', 'Bismillah']],
    old: { slug: '18-present-continuous', grammar: 'Present Continuous', vocab: 'Şu anda yapılan aktiviteler', sentence: [['s', 'I'], ['v', 'am cooking'], ['c', 'dinner in the kitchen now']] } },
  { n: 19, slug: '19-will-if', ep: [13, 12], grammar: 'Will, If', vocab: 'Yağmur, nimetler', sentence: [['c', 'If it rains'], ['s', 'we'], ['v', 'will stay'], ['c', 'at home']],
    old: { slug: '19-present-simple-vs-continuous', grammar: 'Simple Present vs. Present Continuous', vocab: 'Günlük yaşam', sentence: [['s', 'I'], ['c', 'usually'], ['v', 'drink'], ['c', 'tea but today'], ['s', 'I'], ['v', 'am drinking'], ['c', 'coffee']] } },
  { n: 20, slug: '20-general-revision', ep: [11], grammar: 'General Revision & Speaking', vocab: 'Öğrenilen tüm kelimeler', sentence: [['s', 'I'], ['v', 'can understand'], ['c', 'the cartoon']],
    old: { slug: '20-general-revision', grammar: 'General Revision & Speaking', vocab: 'Öğrenilen tüm kelimeler', sentence: [['s', 'I'], ['v', 'can talk'], ['c', 'about my family, my job and my day in English']] } },
];
/** Sitede şu an duran ders: yenilenmemişse eski dersin adı ve klasörü, yenilenmişse planın kendisi. */
export const published = curriculum.map((c) => (c.old ? { ...c, end: undefined, ...c.old } : c));
/** Yazılacak sıradaki ders. 2 ve 3 gelecek yılın öğrencileri içindir, 20'den sonra yazılır. */
export const nextLesson = curriculum.find((c) => c.old && c.n > 3) || curriculum.find((c) => c.old);
export const sections = [
  { key: 'grammar', name: 'Grammar' }, { key: 'vocabulary', name: 'Vocabulary' }, { key: 'reading', name: 'Reading' }, { key: 'speaking', name: 'Speaking' }, { key: 'practice', name: 'Practice' },
];
