# İngilizce Dersleri: proje kılavuzu

A0 seviyesindeki Türkçe konuşan bir öğrenciyi 20 derste A1'e taşıyan, ekran paylaşımıyla canlı anlatılan ders seti. Öğretmen grafik tablet kullanır. Çıktılar GitHub Pages'te yayınlanır ve her ders tek HTML dosyası olarak internetsiz çalışır.

- Site: https://m4lcolmy.github.io/Ingilizce-Dersleri/
- Depo: https://github.com/m4lcolmy/Ingilizce-Dersleri (`main` dalı, `/docs` klasörü yayınlanır)

## "Devam et" denince

Soru sormadan şu adımları uygula:

1. Bu dosyayı ve `PROGRESS.md`'yi oku. Sıradaki ders, tabloda "Tamamlandı" olmayan ilk derstir.
2. Son dersin `lessons/NN-.../lesson.mjs` ve `homework.mjs` dosyalarını örnek al. Frontend design skill'ini yalnızca yeni bir görsel öğe gerekiyorsa kullan; tasarım dili hazırdır.
3. `lessons/<slug>/lesson.mjs` ve `homework.mjs` dosyalarını yaz (slug: `src/curriculum.mjs`).
4. `node scripts/build.mjs` ve `node scripts/test.mjs` çalıştır (testler paralel koşar; tek ders için `--ders=N`). Yeni slaytların ekran görüntüsüne gözle bak.
5. `PROGRESS.md`'yi güncelle: tablo satırı, tarih, "Sıradaki ders" ve "Öğretilenler".
6. Bitmiş işi bir kez denetçi gözüyle kendin incele (aşağıda), geçerli bulguları düzelt, testleri yeniden çalıştır.
7. `scripts/publish.sh "Ders N: konu"` ile commit, push ve canlı site testini yap.
8. Kullanıcıya kısa rapor ver: yapılanlar, test sonucu, ders bağlantısı.

Bir seferde tek ders hazırla.

## Müfredat

Tek kaynak `src/curriculum.mjs` dosyasıdır; bu tablo onunla aynı kalmalıdır.

| Ders | Grammar | Vocabulary |
|---|---|---|
| 1 | Subject Pronouns & Am/Is/Are | İnsanlar, meslekler, duygular |
| 2 | Am/Is/Are — Negative | Sıfatlar ve zıt anlamları |
| 3 | Am/Is/Are — Questions | Ülkeler, milliyetler, tanışma |
| 4 | A/An, Singular & Plural | Günlük eşyalar |
| 5 | This/That/These/Those | Ev ve sınıf eşyaları |
| 6 | Possessive Adjectives | Aile |
| 7 | Have/Has | Fiziksel özellikler |
| 8 | Simple Present — Affirmative | Günlük rutinler |
| 9 | Simple Present — He/She/It | Hobiler ve aktiviteler |
| 10 | Don't/Doesn't | Yiyecekler ve tercihler |
| 11 | Do/Does | Günlük alışkanlıklar |
| 12 | WH-Questions | Günlük iletişim |
| 13 | Adverbs of Frequency | Zaman ve sıklık |
| 14 | There Is/There Are | Ev, odalar ve mobilyalar |
| 15 | Prepositions of Place | Şehir ve konumlar |
| 16 | Can/Can't | Yetenekler |
| 17 | Some/Any, Countable/Uncountable Nouns | Alışveriş ve yemek |
| 18 | Present Continuous | Şu anda yapılan aktiviteler |
| 19 | Simple Present vs. Present Continuous | Günlük yaşam |
| 20 | General Revision & Speaking | Öğrenilen tüm kelimeler |

## Pedagoji

Öğrenci derslere yalnızca I, you, we, he, she, it zamirlerini bilerek başladı.

- **Ders 50 dakika:** Grammar, Vocabulary, Reading, Speaking, Practice; her biri 10 dakika. Slaytlardaki `min` değerleri her bölümde 10 etmelidir.
- **Önce tahmin, sonra cevap.** Cevaplar kapalı gelir; öğrenci söyler, sonra dokunup kontrol eder. Uzun anlatım slaydı yapma.
- **Türkçeyle karşılaştır.** Hatanın kaynağı çoğu zaman Türkçedir (ek/ayrı kelime, tek "o", sıra). Yönerge Türkçe, örnekler İngilizcedir.
- **Seviye sınırı.** İngilizce metinde yalnızca öğretilmiş ya da o derste tanıtılan kelime ve yapı kullanılır. Bir ders 10–14 hedef kelime (`words.vocabulary`) getirir. Metnin akması için en çok 8 destek kelimesi (`words.support`: and, today, sınıf dili gibi) eklenebilir; bunlar ezberletilmez. Test ikisini de denetler; listeyi testi susturmak için şişirme.
- **Henüz öğretilmemiş gramer kullanma.** Zorunluysa kalıp olarak ver ve notta hangi derste açıklanacağını yaz.
- **Sarmal tekrar.** 2. dersten itibaren her ders 1–2 dakikalık bir ısınmayla (son iki dersten) başlar. Okuma, konuşma ve pratik bölümleri eski gramer ile eski kelimelerden en az 8'ini kullanır. Ödevde en az 2 test sorusu ve 1 yazma görevi eski konulardandır.
- **Konuşma kademeli zorlaşır:** bakarak, sonra fiiller gizliyken. Ezberden söyletme yok.
- **Okuma metni** 40–60 kelimeyle başlar, 20. derse doğru 120–150 kelimeye çıkar. Okumadan önce kısa tahmin, sonra doğru/yanlış vardır.
- **Hafıza ölçülmez.** Metinle ilgili soru sorulan her slaytta metin de görünür (`withText()`); öğrenci hatırlamaz, metinde bulur. Aynı bilgiyi ikinci kez soran etkinlik ekleme.
- **Dolgu etkinlik yok.** Sessiz sinema, canlandırma, yüz ifadesi yapma, oyun, "ne öğrendin" işaretleme listesi gibi slaytlar eklenmez. Her slayt doğrudan gramer, kelime, okuma, konuşma ya da yazma çalıştırır. Süre artarsa var olan alıştırmaya ayrılır.
- **Ödev** yaklaşık 20 dakikadır: 10 çoktan seçmeli, 5 açık uçlu. Cevap anahtarında açıklama, puanlama, sık hatalar ve ders akışı bulunur.
- Kişiler (Murat, Can, Ali, Kerem, Elif, Zeynep) dersler boyunca sürer; bilgileri `PROGRESS.md`'dedir ve çelişmemelidir.

## Tasarım

- **Renk dil bilgisidir:** mavi `s` = özne, pembe `v`/`n` = fiil ve olumsuzluk, sarı `c` = cümlenin geri kalanı, soluk `x` = nötr. Bu üç rengi başka anlamda kullanma. Doğru cevap yeşildir (`--ok`).
- **İmza öğe** birbirine geçen cümle parçalarıdır (`sent()`). Geri kalan her şey sakin kalır: beyaz zemin, düz renk, gölge ve geçiş rengi yok.
- **Font:** Ubuntu Sans Dersler (dar ve kalın başlık, normal gövde). Gömülüdür; dış font bağlantısı ekleme. Font alt kümesinde ok işareti ve emoji yoktur, simgeleri SVG çiz.
- **Görseller:** `src/lib/art.mjs` içinde kodla çizilir; hareket eden insan `figure(kişi, poz)`, konu çizimleri `src/lib/art/` altındadır (yeni çizmeden önce oraya bak). **Kadın resmi kullanılmaz;** kadın kişiler `nameTag()` ile, zamirler piyonlarla gösterilir. Fotoğraf ve emoji kullanma.
- **Slayt** 1600×900 sahnedir. Başlık solda üstte, içerik onun altında başlar; altta kalan boşluk kalemle yazmak içindir. Slayt başına tek iş. En küçük metin yaklaşık 25 px; okuma slaytlarında bu tabanı `lesson.css` korur.
- Başlıklar normal cümle düzenindedir: tamamı büyük harf, süs etiketi ve numara eki yok.

## Teknik

```
src/curriculum.mjs      müfredat ve ana sayfa cümleleri
src/engine/             ortak CSS ve JS (ink.js çizim, pointer.js işaretçi, lesson.js ders motoru)
src/lib/                html.mjs içerik yardımcıları, art.mjs çizimler, art/ konu çizimleri
src/templates/          ders, ödev, cevap anahtarı ve ana sayfa şablonları
lessons/NN-konu/        dersin kaynağı: lesson.mjs + homework.mjs
scripts/                build.mjs, test.mjs, publish.sh, chrome.mjs
docs/                   ÜRETİLEN site; elle düzenleme
```

- Bağımlılık yoktur: Node 22+ ve Chrome yeterlidir. `npm install` gerekmez.
- `docs/dersler/<slug>/index.html` tek dosyadır: slaytlar, ödev (`#odev`), font ve ödev PDF'i içindedir. Dış istek yapamaz.
- `lesson.mjs` şunları dışa aktarır: `words`, `meta`, `slides`, isteğe bağlı `distractors` (bilerek yanlış yazılan seçenekler) ve `cast`. `homework.mjs`: `intro`, `mc`, `open`, `mistakes`.
- Etkinlik yardımcıları: `wordCard`, `choice`, `trueFalse`, `order`, `match`, `reveal`, `passage`, `withText`; ham HTML ile `builder`, `machine`, `fade`. Yeni etkinlik türünü `lesson.js` içindeki `W` nesnesine ekle ki bütün dersler kullanabilsin.
- İngilizce metin `lang="en"` taşımalıdır (`en()` yardımcısı); kelime denetimi ve seslendirme buna dayanır.
- Seslendirme önce cihazdaki İngilizce sesi, o yoksa ve internet varsa tarayıcının çevrimiçi sesini kullanır; hiç ses yoksa düğmeler gizlenir. Çalan düğmeye yeniden basmak durdurur; slayt değişince ses kesilir. Ders sesi olmadan da tam çalışmalıdır.
- **Kalem ve işaretçi** (`ink.js`, `pointer.js`): düğmeye dokunmak basar, üstünden sürüklemek çizer; bu her araçta geçerlidir. Az önce yazılan yerin yanındaki dokunuş yazıdır. Ne olacağına `ink.aim()` karar verir, işaretçi aynı karardan şekil alır; ikisini ayrı hesaplama. Sistem imleci gizlidir, CSS'te `cursor` ile şekil verme. Araç, slayt ya da mod değiştiren her yol önce `ink.finish()` çağırır. Yeni tıklanabilir öğe `button`, `a`, `label` ya da form alanı olmalıdır (`TAPPABLE`). Kalem, fosforlu ve silgide işaretçi yalnızca noktadır; kalem resmi ekleme, yazarken dikkat dağıtıyor. Tam ekran katmanlar (`.ink`, `.trail`) boşken `hidden` olmalıdır, yoksa her işaretçi hareketi bütün ekranı yeniden çizdirir ve takılır. Testte `isaretci` parçası bunları denetler.
- Çizimler sekme kapanınca silinir (`sessionStorage`), ödev cevapları cihazda kalır (`localStorage`).
- Motoru değiştirirsen bütün dersleri yeniden üret ve testleri çalıştır.

## Yayın ve gizlilik

- `scripts/publish.sh "mesaj"` testleri çalıştırır, commit ve push yapar, sonra canlı siteyi sınar.
- Commit'ler GitHub'ın `noreply` adresiyle atılır (yerel git ayarı). Gerçek e-posta, anahtar, kişisel yol ya da öğrenci bilgisi depoya girmez.
- Site herkese açıktır; cevap anahtarı `docs/ogretmen/` altındadır, öğrenci sayfalarından yalnızca ana sayfanın altındaki bağlantıyla erişilir.

## Son denetim

Teslimden önce bir kez, kendin yap. ChatGPT'ye (Codex) sorma: kullanıcı 2026-12-23'te kapattı.

Ölçüt: "Bu çalışmayı bağımsız bir denetçi olarak incele. Öznel tasarım tercihlerine, önemsiz ayrıntılara ve gereksiz optimizasyonlara takılma. Yalnızca gerçek pedagojik hataları, işlevsel sorunları, teknik hataları ve gereksinim eksikliklerini bildir. Önemli bir sorun yoksa bunu açıkça belirt."

Yalnızca geçerli bulguları düzelt; ikinci turu sadece önemli bir düzeltmeyi doğrulamak için yap.
