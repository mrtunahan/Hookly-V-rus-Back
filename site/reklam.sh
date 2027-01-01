#!/usr/bin/env bash
# Sitedeki reklamları açar ya da kapatır (Google AdSense, H5 Games Ads). Site site/kur.sh ile kurulduktan sonra:
#   sudo bash site/reklam.sh
# Yayıncı numarasını ve aşamayı sorar, /etc/germ-gang.ayar içinde saklar ve siteyi yeniler. Yayıncı numarası gizli değildir; şifre ya da anahtar istenmez. Google'da yapılacaklar: site/README.md
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; AYAR="${GG_AYAR:-/etc/germ-gang.ayar}"; KUR="${GG_KUR:-$HERE/kur.sh}"
say(){ printf '\n%s\n' "$*"; }; stop(){ printf '\nDURDU: %s\n' "$*" >&2; exit 1; }
. "$HERE/sunucu/reklam.sh"
[ "$(id -u)" = 0 ] || stop "Yönetici yetkisi gerekiyor: sudo bash site/reklam.sh"
[ -f "$AYAR" ] || stop "Önce siteyi kur: sudo bash site/kur.sh germgang.ornek.com destek@ornek.com"
AD="$(sed -n 1p "$AYAR")"; ESKI="$(sed -n 4p "$AYAR")"; reklam_gecerli "$ESKI" || ESKI=0; PUB=; NE=kapali; [ "$ESKI" = 0 ] || { PUB="${ESKI% *}"; NE="${ESKI#* }"; }
sor(){ local a; read -r -p "$1${2:+ [$2]}: " a || stop "Yanıt gelmedi, hiçbir şey değişmedi."; a="${a:-$2}"; printf -v "$3" %s "$a"; }

say "REKLAMLAR. Şu an: $NE"
printf '  1  Başvuru: numara siteye yazılır, oyunda hiçbir şey değişmez. Google onaylayana kadar bunda kal\n  2  Deneme: Google’ın deneme reklamları çıkar, para kazandırmaz\n  3  Açık: gerçek reklamlar\n  0  Kapalı\n'
sor "Hangisi" "" SEC
case "$SEC" in 1) NE=basvuru ;; 2) NE=deneme ;; 3) NE=acik ;; 0) NE=kapali ;; *) stop "0, 1, 2 ya da 3 yaz. Hiçbir şey değişmedi." ;; esac
if [ "$NE" = kapali ]; then YENI=0; else
  sor "AdSense yayıncı numarası (pub- ile başlar)" "$PUB" PUB; PUB="${PUB//[[:space:]]/}"; PUB="${PUB#ca-}"; YENI="$PUB $NE"; reklam_gecerli "$YENI" || stop "Numara pub-1234567890123456 biçiminde olmalı. AdSense'te Hesap, Hesap bilgileri altında yazar. Hiçbir şey değişmedi."
  if [ "$NE" != basvuru ]; then say "Gizlilik sayfası, Avrupa'daki oyunculara reklamdan önce izin sorulduğunu söyleyecek. Bu pencere AdSense'te, Gizlilik ve mesajlaşma altında hazırlanır."; sor "Avrupa izin mesajını AdSense'te yayınladın mı? (e/h)" "" IZIN; case "$IZIN" in e|E) ;; *) stop "Önce o mesajı yayınla, sonra bu komutu yeniden çalıştır. Hiçbir şey değişmedi." ;; esac; fi; fi
REKLAM="$YENI" bash "$KUR"
case "$NE" in
  basvuru) say "Numara sitede. Google ana alan adındaki dosyaya bakar: $AD bir alt alan adıysa şu satırı ana alan adının ads.txt dosyasına da koy."; sed -n 1p "${GG_KOK:-/var/www/germ-gang}/ads.txt" ;;
  deneme) say "DENEME REKLAMLARI AÇIK. Herkes onları görür. Denedikten sonra aynı komutla 3'ü ya da 1'i seç." ;;
  acik) say "REKLAMLAR AÇIK. Kendi reklamlarına tıklama, Google hesabı kapatabilir." ;;
  *) say "Reklamlar kapalı." ;;
esac
