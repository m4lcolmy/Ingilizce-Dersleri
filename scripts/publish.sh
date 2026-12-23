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
want=$(sha256sum docs/index.html docs/dersler/*/index.html docs/ogretmen/*.html | awk '{print $1}')
for _ in $(seq 60); do
  have=$(for f in docs/index.html docs/dersler/*/index.html docs/ogretmen/*.html; do curl -fsS "$SITE${f#docs/}?t=$(date +%s)" 2>/dev/null | sha256sum | awk '{print $1}' || true; done)
  [ "$want" = "$have" ] && { echo "Canlı site güncel."; node scripts/test.mjs "$SITE"; exit; }
  sleep 10
done
echo "Site 10 dakikada güncellenmedi. GitHub Pages durumunu kontrol et."; exit 1
