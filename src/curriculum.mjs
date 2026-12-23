// 20 derslik müfredat. Ana sayfa, ders başlıkları ve kontroller buradan beslenir.
// sentence: dersin sonunda kurulabilen örnek cümle. Roller: s=özne v=fiil n=olumsuz c=geri kalan
export const curriculum = [
  { n: 1, slug: '01-am-is-are', grammar: 'Subject Pronouns & Am/Is/Are', vocab: 'İnsanlar, meslekler, duygular', sentence: [['s', 'I'], ['v', 'am'], ['c', 'a teacher']] },
  { n: 2, slug: '02-am-is-are-negative', grammar: 'Am/Is/Are — Negative', vocab: 'Sıfatlar ve zıt anlamları', sentence: [['s', 'I'], ['v', 'am not'], ['c', 'tired']] },
  { n: 3, slug: '03-am-is-are-questions', grammar: 'Am/Is/Are — Questions', vocab: 'Ülkeler, milliyetler, tanışma', sentence: [['v', 'Are'], ['s', 'you'], ['c', 'from Japan']], end: '?' },
  { n: 4, slug: '04-a-an-plural', grammar: 'A/An, Singular & Plural', vocab: 'Günlük eşyalar', sentence: [['s', 'It'], ['v', 'is'], ['c', 'an umbrella']] },
  { n: 5, slug: '05-this-that-these-those', grammar: 'This/That/These/Those', vocab: 'Ev ve sınıf eşyaları', sentence: [['s', 'These'], ['v', 'are'], ['c', 'new chairs']] },
  { n: 6, slug: '06-possessive-adjectives', grammar: 'Possessive Adjectives', vocab: 'Aile', sentence: [['s', 'My brother'], ['v', 'is'], ['c', 'a chef']] },
  { n: 7, slug: '07-have-has', grammar: 'Have/Has', vocab: 'Fiziksel özellikler', sentence: [['s', 'He'], ['v', 'has'], ['c', 'short black hair']] },
  { n: 8, slug: '08-simple-present', grammar: 'Simple Present — Affirmative', vocab: 'Günlük rutinler', sentence: [['s', 'I'], ['v', 'get up'], ['c', 'at seven o’clock']] },
  { n: 9, slug: '09-simple-present-he-she-it', grammar: 'Simple Present — He/She/It', vocab: 'Hobiler ve aktiviteler', sentence: [['s', 'He'], ['v', 'plays'], ['c', 'football on Sundays']] },
  { n: 10, slug: '10-dont-doesnt', grammar: 'Don’t/Doesn’t', vocab: 'Yiyecekler ve tercihler', sentence: [['s', 'I'], ['v', 'don’t like'], ['c', 'coffee with milk']] },
  { n: 11, slug: '11-do-does', grammar: 'Do/Does', vocab: 'Günlük alışkanlıklar', sentence: [['v', 'Do'], ['s', 'you'], ['v', 'drink'], ['c', 'tea in the morning']], end: '?' },
  { n: 12, slug: '12-wh-questions', grammar: 'WH-Questions', vocab: 'Günlük iletişim', sentence: [['c', 'What time'], ['v', 'do'], ['s', 'you'], ['v', 'go'], ['c', 'to work']], end: '?' },
  { n: 13, slug: '13-adverbs-of-frequency', grammar: 'Adverbs of Frequency', vocab: 'Zaman ve sıklık', sentence: [['s', 'I'], ['c', 'usually'], ['v', 'go'], ['c', 'to bed at eleven']] },
  { n: 14, slug: '14-there-is-there-are', grammar: 'There Is/There Are', vocab: 'Ev, odalar ve mobilyalar', sentence: [['s', 'There'], ['v', 'are'], ['c', 'two beds in my room']] },
  { n: 15, slug: '15-prepositions-of-place', grammar: 'Prepositions of Place', vocab: 'Şehir ve konumlar', sentence: [['s', 'The bank'], ['v', 'is'], ['c', 'next to the supermarket']] },
  { n: 16, slug: '16-can-cant', grammar: 'Can/Can’t', vocab: 'Yetenekler', sentence: [['s', 'I'], ['v', 'can swim'], ['c', 'but'], ['s', 'I'], ['v', 'can’t drive']] },
  { n: 17, slug: '17-some-any', grammar: 'Some/Any, Countable/Uncountable Nouns', vocab: 'Alışveriş ve yemek', sentence: [['s', 'We'], ['v', 'need'], ['c', 'some milk and two tomatoes']] },
  { n: 18, slug: '18-present-continuous', grammar: 'Present Continuous', vocab: 'Şu anda yapılan aktiviteler', sentence: [['s', 'I'], ['v', 'am cooking'], ['c', 'dinner in the kitchen now']] },
  { n: 19, slug: '19-present-simple-vs-continuous', grammar: 'Simple Present vs. Present Continuous', vocab: 'Günlük yaşam', sentence: [['s', 'I'], ['c', 'usually'], ['v', 'drink'], ['c', 'tea but today'], ['s', 'I'], ['v', 'am drinking'], ['c', 'coffee']] },
  { n: 20, slug: '20-general-revision', grammar: 'General Revision & Speaking', vocab: 'Öğrenilen tüm kelimeler', sentence: [['s', 'I'], ['v', 'can talk'], ['c', 'about my family, my job and my day in English']] },
];
export const sections = [
  { key: 'grammar', name: 'Grammar' }, { key: 'vocabulary', name: 'Vocabulary' }, { key: 'reading', name: 'Reading' }, { key: 'speaking', name: 'Speaking' }, { key: 'practice', name: 'Practice' },
];
