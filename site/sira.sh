#!/usr/bin/env bash
# Aylık sıralamaya bakmak ve kupası inandırıcı olmayan birini çıkarmak için. Sunucuda, deponun içinde:
#   sudo bash site/sira.sh              bu ayın ilk otuzu
#   sudo bash site/sira.sh cikar 3      üçüncü sıradakini çıkarır
#   sudo bash site/sira.sh geri 1       çıkarılanlardan birincisini geri alır
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; NODE=/opt/germ-gang/node/bin/node
[ "$(id -u)" = 0 ] || { echo "Yönetici yetkisi gerekiyor: sudo bash site/sira.sh" >&2; exit 1; }
[ -x "$NODE" ] && [ -d /var/lib/germ-gang ] || { echo "Hesap hizmeti kurulu değil. Sıralama, giriş açılınca (site/hesap.sh) başlar." >&2; exit 1; }
case "${1:-liste}" in liste) ;; cikar|geri) [[ "${2:-}" =~ ^[1-9][0-9]{0,5}$ ]] || { echo "Sıra numarasını da yaz. Örnek: sudo bash site/sira.sh $1 3" >&2; exit 1; } ;; *) echo "Bilinmeyen komut: $1. Kullanılabilenler: liste, cikar, geri" >&2; exit 1 ;; esac
exec "$NODE" "$HERE/sunucu/sira.js" "$@"
