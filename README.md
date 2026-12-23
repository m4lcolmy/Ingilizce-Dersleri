# İngilizce Dersleri

A0'dan A1'e 20 derslik İngilizce programı. Her ders 50 dakikadır: Grammar, Vocabulary, Reading, Speaking, Practice.

**Site:** https://m4lcolmy.github.io/Ingilizce-Dersleri/

- Slaytların her yerine kalemle yazılabilir (grafik tablet basıncı desteklenir). Kalem seçiliyken de düğmeye dokununca basılır, sürükleyince çizilir.
- Lazer işaretçi (L) sönen bir iz bırakır, slayta yazmaz.
- Her dersin ödevi sayfada çözülür ve test bölümü kendiliğinden değerlendirilir; PDF olarak da indirilir.
- Her ders tek HTML dosyasıdır ve internetsiz çalışır.

## Geliştirme

Node 22+ ve Google Chrome gerekir.

```bash
node scripts/build.mjs
node scripts/test.mjs
```

Kurallar `CLAUDE.md`, ilerleme `PROGRESS.md` dosyasındadır. Gömülü font Ubuntu Font Licence 1.0 ile dağıtılır (`src/fonts/`).
