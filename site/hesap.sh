#!/usr/bin/env bash
# "İlerlemeni koru"yu açar: Google ve Apple ile giriş. Site site/kur.sh ile kurulduktan ve https ile açıldıktan sonra:
#   sudo bash site/hesap.sh
# Anahtarları sorar, Google'a ve Apple'a sorup doğrular, sunucuda /etc/germ-gang-hesap.json dosyasında saklar (yalnızca yönetici ve hizmet okur) ve siteyi yeniler. Anahtarlar başka hiçbir yere yazılmaz.
# Bir değer değişecekse ya da sonradan Apple eklenecekse yeniden çalıştır; boş bırakılan soruda eski değer kalır. Neyin nereden alınacağı: site/README.md
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; AYAR=/etc/germ-gang.ayar
say(){ printf '\n%s\n' "$*"; }; stop(){ printf '\nDURDU: %s\n' "$*" >&2; exit 1; }
. "$HERE/sunucu/hizmet.sh"
[ "$(id -u)" = 0 ] || stop "Yönetici yetkisi gerekiyor: sudo bash site/hesap.sh"
[ -f "$AYAR" ] || stop "Önce siteyi kur: sudo bash site/kur.sh germgang.ornek.com destek@ornek.com"
AD="$(sed -n 1p "$AYAR")"; [ "$(curl -s -m 15 -o /dev/null -w '%{http_code}' "https://$AD/" || true)" = 200 ] || stop "https://$AD açılmıyor. Giriş için site https ile açık olmalı. Önce: sudo bash site/kur.sh"
node_kur; mapfile -t V < <("$NODE" "$HERE/sunucu/ayar.js" goster "$GIZLI")
sor(){ local a; read -r -p "$1${2:+ [$2]}: " a || stop "Yanıt gelmedi, hiçbir şey değişmedi."; printf -v "$3" %s "$a"; }
gizli(){ local a; read -r -s -p "$1${2:+ [kayıtlı, değişmeyecekse boş bırak]}: " a || stop "Yanıt gelmedi, hiçbir şey değişmedi."; printf '\n'; printf -v "$3" %s "$a"; }
acik(){ local a; while :; do read -r -p "$1 (e/h)${2:+ [$2]}: " a || stop "Yanıt gelmedi, hiçbir şey değişmedi."; a="${a:-$2}"; case "$a" in e|E) printf -v "$3" e; return ;; h|H) printf -v "$3" h; return ;; esac; done; }
var(){ case " ${V[0]:-} " in *" $1 "*) echo e ;; *) [ -z "${V[0]:-}" ] || echo h ;; esac; }

say "GİZLİLİK SAYFASI. Bunlar sayfada herkese görünür."
sor "Yayıncının adı (kişi ya da şirket)" "${V[4]:-}" GG_YAYINCI
sor "Bu sunucunun bulunduğu ülkenin iki harfli kodu (Almanya DE, Türkiye TR)" "${V[5]:-}" GG_ULKE
say "GOOGLE. Google Cloud'da 'Web application' türünde bir istemci. Dönüş adresi (Authorized redirect URI) tam olarak şu olmalı:"; printf '  https://%s/api/donus/google\n' "$AD"
acik "Google ile giriş açılsın mı?" "$(var google)" GG_GOOGLE; GG_GOOGLE_KIMLIK= GG_GOOGLE_GIZLI=
if [ "$GG_GOOGLE" = e ]; then sor "İstemci kimliği (Client ID)" "${V[6]:-}" GG_GOOGLE_KIMLIK; gizli "İstemci gizli anahtarı (Client secret), yazarken görünmez" "${V[6]:-}" GG_GOOGLE_GIZLI; fi
say "APPLE. Ücretli Apple Developer hesabı ister. Services ID içinde alan adı ve dönüş adresi:"; printf '  %s\n  https://%s/api/donus/apple\n' "$AD" "$AD"
acik "Apple ile giriş açılsın mı?" "$(var apple)" GG_APPLE; GG_APPLE_KIMLIK= GG_APPLE_TAKIM= GG_APPLE_ANAHTAR_NO= GG_APPLE_ANAHTAR=
if [ "$GG_APPLE" = e ]; then sor "Services ID" "${V[7]:-}" GG_APPLE_KIMLIK; sor "Team ID" "${V[8]:-}" GG_APPLE_TAKIM; sor "Key ID" "${V[9]:-}" GG_APPLE_ANAHTAR_NO
  echo ".p8 dosyasının içini yapıştır, BEGIN ve END satırlarıyla. Yapıştırdığın görünmez."; [ -z "${V[7]:-}" ] || echo "Kayıtlı anahtar kalacaksa yalnızca Enter tuşuna bas."; trap 'stty echo 2>/dev/null || true' EXIT; stty -echo 2>/dev/null || true; while IFS= read -r -s satir; do satir="${satir%$'\r'}"; [ -n "$satir" ] || { [ -z "$GG_APPLE_ANAHTAR" ] && [ -n "${V[7]:-}" ] && break; continue; }; GG_APPLE_ANAHTAR+="$satir"$'\n'; case "$satir" in *"END PRIVATE KEY"*) break ;; esac; done; stty echo 2>/dev/null || true; fi

kisi_kur; say "Anahtarlar denetleniyor."; export GG_YAYINCI GG_ULKE GG_GOOGLE GG_GOOGLE_KIMLIK GG_GOOGLE_GIZLI GG_APPLE GG_APPLE_KIMLIK GG_APPLE_TAKIM GG_APPLE_ANAHTAR_NO GG_APPLE_ANAHTAR; GG_ADRES="https://$AD" "$NODE" "$HERE/sunucu/ayar.js" yaz "$GIZLI" || stop "Ayarlar kaydedilmedi (nedeni yukarıda). Aynı komutu yeniden çalıştırabilirsin."
unset GG_GOOGLE_GIZLI GG_APPLE_ANAHTAR; bash "$HERE/kur.sh"
say "GİRİŞ AÇIK. Oyunda Ayarlar, İlerlemeni koru ile dene."; printf 'Hesapların yedeği için iki yer birlikte saklanır, biri olmadan öteki işe yaramaz:\n  sudo tar czf germ-gang-yedek.tar.gz %s /var/lib/germ-gang\n' "$GIZLI"
