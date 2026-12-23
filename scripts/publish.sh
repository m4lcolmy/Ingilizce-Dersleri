#!/usr/bin/env bash
# Kullanım: scripts/publish.sh "Ders 2: Am/Is/Are olumsuz"
set -euo pipefail
cd "$(dirname "$0")/.."
SITE="https://m4lcolmy.github.io/Ingilizce-Dersleri/"
case "$(git config user.email)" in *@users.noreply.github.com) ;; *) echo "Yerel git e-postası noreply adresi olmalı."; exit 1 ;; esac
node scripts/build.mjs
node scripts/test.mjs
git add -A
git diff --cached --quiet || git commit -m "${1:?Commit mesajı gerekli}" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git push origin main
echo "Yayın bekleniyor..."
same() { [ "$(curl -fsS "$1${2#docs/}?t=$RANDOM$RANDOM" 2>/dev/null | sha256sum)" = "$(sha256sum < "$2")" ] || { echo "$2"; }; }
export -f same
for _ in $(seq 100); do
  # Bütün sayfalar yerel dosyayla birebir aynı olana kadar bekle (dosyalar paralel denetlenir).
  old=$(find docs -type f ! -name .nojekyll -print0 | xargs -0 -P 6 -I{} bash -c 'same "$0" "$1"' "$SITE" {} || true)
  [ -z "$old" ] && { echo "Canlı site güncel."; node scripts/test.mjs "$SITE"; exit; }
  sleep 6
done
echo "Site 10 dakikada güncellenmedi. GitHub Pages durumunu kontrol et."; exit 1
