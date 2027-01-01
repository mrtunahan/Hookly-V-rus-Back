#!/usr/bin/env bash
# Germ Gang sitesini bir Linux sunucusuna kurar ya da günceller. Depo sunucuya çekildikten sonra:
#   ilk kurulum:  sudo bash site/kur.sh germgang.ornek.com destek@ornek.com
#   güncelleme:   git pull && sudo bash site/kur.sh
#   Google ve Apple ile giriş: sudo bash site/hesap.sh (isteğe bağlı). Ondan sonra bu betik kayıt hizmetini de yeniler
#   canlı maç kendiliğinden kurulur. Kapatmak için: sudo CANLI=0 bash site/kur.sh, yeniden açmak için: sudo CANLI=1 bash site/kur.sh (seçim hatırlanır)
#   reklamlar: sudo bash site/reklam.sh (isteğe bağlı, seçim hatırlanır)
# Adres ve destek e-postası /etc/germ-gang.ayar dosyasında kalır. Bunlardan biri değişecekse ikisi yeniden yazılır.
# Yalnızca kendi klasörünü (/var/www/germ-gang) ve kendi ayar dosyalarını yazar, hizmetlerin yerlerini de (site/sunucu/hizmet.sh ve canli.sh). Sunucudaki başka sitelere dokunmaz.
# Tanımadığı bir düzen görürse hiçbir şeyi değiştirmeden durur ve ne yapılacağını söyler.
set -euo pipefail
AD="${1:-}"; POSTA="${2:-}"; HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; SRC="$HERE/yayin"; ROOT=/var/www/germ-gang; AYAR=/etc/germ-gang.ayar; MARK=.germ-gang; YER=adres.germ-gang.invalid
say(){ printf '\n%s\n' "$*"; }; stop(){ printf '\nDURDU: %s\n' "$*" >&2; exit 1; }; kac(){ printf %s "$1" | sed 's/[&|\\]/\\&/g'; }
. "$HERE/sunucu/hizmet.sh"; . "$HERE/sunucu/canli.sh"; . "$HERE/sunucu/reklam.sh"

if [ -f "$AYAR" ]; then [ -n "$AD" ] || AD="$(sed -n 1p "$AYAR")"; [ -n "$POSTA" ] || POSTA="$(sed -n 2p "$AYAR")"; [ -n "${CANLI:-}" ] || CANLI="$(sed -n 3p "$AYAR")"; [ -n "${REKLAM:-}" ] || REKLAM="$(sed -n 4p "$AYAR")"; fi; [ "${CANLI:-}" = 0 ] || CANLI=1; REKLAM="${REKLAM:-0}"; reklam_gecerli "$REKLAM" || stop "Reklam ayarı okunamadı. Yeniden seç: sudo bash site/reklam.sh"
AD="${AD#http://}"; AD="${AD#https://}"; AD="${AD%%/*}"; AD="$(printf %s "$AD" | tr 'A-Z' 'a-z')"
[[ "$AD" =~ ^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$ ]] || stop "Sitenin tam adresini yaz. Örnek: sudo bash site/kur.sh germgang.ornek.com destek@ornek.com"
[[ "$POSTA" =~ ^[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$ ]] || stop "Destek e-postasını da yaz; Destek sayfasında görünür. Örnek: sudo bash site/kur.sh $AD destek@ornek.com"
[ "$(id -u)" = 0 ] || stop "Yönetici yetkisi gerekiyor: sudo bash site/kur.sh $AD $POSTA"
[ -f "$SRC/index.html" ] || stop "site/yayin klasörü yok. Depoyu yeniden çek."
if [ -e "$ROOT" ] && [ ! -f "$ROOT/$MARK" ]; then stop "$ROOT klasörü zaten var ve bu kurulumun değil. Ona dokunmadım."; fi

# --- hangi web sunucusu çalışıyor?
for p in /usr/local/cpanel /usr/local/psa /usr/local/CyberCP /www/server/panel /usr/local/directadmin /usr/local/hestia /usr/local/vesta /home/clp; do
  [ -d "$p" ] && stop "Sunucuda bir yönetim paneli var ($p). Panelden $AD için bir site aç, SSL'i oradan ver ve site/yayin klasörünün içindekileri o sitenin klasörüne yükle."; done
command -v ss >/dev/null || stop "ss komutu bulunamadı (iproute2 paketi)."
BUSY="$(ss -Hltnp '( sport = :80 or sport = :443 )' 2>/dev/null | grep -oE '\(\("[^"]+"' | tr -d '("' | sort -u | tr '\n' ' ' || true)"; BUSY="${BUSY% }"
OPEN="$(ss -Hltn '( sport = :80 or sport = :443 )' 2>/dev/null | wc -l)"
case "$BUSY" in
  nginx) WEB=nginx; command -v nginx >/dev/null && [ -d /etc/nginx ] || stop "nginx bir kabın (Docker) içinde çalışıyor gibi görünüyor. Bu betik ona dokunmaz." ;;
  apache2) WEB=apache2; command -v a2ensite >/dev/null || stop "Apache bir kabın (Docker) içinde çalışıyor gibi görünüyor. Bu betik ona dokunmaz." ;;
  '') [ "$OPEN" = 0 ] || stop "80 ya da 443 numaralı kapı dolu ama hangi programın kullandığı görünmüyor."; WEB=yeni ;;
  *) stop "80 ya da 443 numaralı kapıyı şu program kullanıyor: $BUSY. Bu betik yalnızca nginx ve Apache ile çalışır." ;;
esac
if [ "$WEB" = yeni ]; then command -v apt-get >/dev/null || stop "Çalışan bir web sunucusu yok ve bu sistemde apt-get bulunmuyor. Önce nginx kur."
  say "Web sunucusu yok, nginx kuruluyor."; apt-get update -q >/dev/null; DEBIAN_FRONTEND=noninteractive apt-get install -y -q nginx >/dev/null; WEB=nginx; systemctl enable --now nginx >/dev/null 2>&1 || nginx 2>/dev/null || true; fi
if [ "$WEB" = nginx ]; then if [ -d /etc/nginx/sites-enabled ]; then CONF=/etc/nginx/sites-available/germ-gang; LINK=/etc/nginx/sites-enabled/germ-gang; else CONF=/etc/nginx/conf.d/germ-gang.conf; LINK=; fi; else CONF=/etc/apache2/sites-available/germ-gang.conf; LINK=; fi
test_(){ if [ "$WEB" = nginx ]; then nginx -t; else apache2ctl configtest; fi; }
reload_(){ if [ "$WEB" = nginx ]; then systemctl reload nginx 2>/dev/null || nginx -s reload; else systemctl reload apache2 2>/dev/null || apache2ctl graceful; fi; }
test_ >/dev/null 2>&1 || { test_ || true; stop "Sunucunun bugünkü ayarlarında zaten bir hata var (yukarıda). Önce o düzelmeli."; }
if [ ! -f "$CONF" ] && grep -RqsE "(server_name|ServerName|ServerAlias)[^;#]*[[:space:]]${AD//./\\.}([[:space:];]|$)" /etc/nginx /etc/apache2; then stop "$AD için sunucuda başka bir ayar dosyası var. Ona dokunmadım."; fi
if [ -f "$CONF" ] && ! grep -qE "[[:space:]]${AD//./\\.}([[:space:];]|$)" "$CONF"; then stop "Site daha önce başka bir adresle kurulmuş ($CONF). Adresi değiştirmek için önce o dosyayı kaldır."; fi

# --- giriş açıksa (site/hesap.sh) önce kayıt hizmeti yenilenir. O açılmadan sitede hiçbir şey değişmez
HESAPLI=; if [ -f "$GIZLI" ]; then hizmet_kur "$HERE/sunucu"; mapfile -t HESAPLI < <("$NODE" "$HERE/sunucu/ayar.js" goster "$GIZLI"); [ -n "${HESAPLI[0]:-}" ] || stop "$GIZLI okunamadı. Site eski hâliyle açık."; fi

# --- canlı maç hizmeti. Açılmazsa site onsuz sürer
CANLIDA=; if [ "$CANLI" = 1 ]; then if canli_kur "$HERE/sunucu" "$SRC" "$AD"; then CANLIDA=1; fi; else canli_kapat; say "Canlı maç kapalı (CANLI=0)."; fi

# --- dosyalar: önce yana kopyalanır, sonra tek adımda yer değiştirir. Bir önceki sürüm $ROOT.eski içinde kalır
mkdir -p /var/www; NEW="$(mktemp -d /var/www/.germ-gang.XXXXXX)"; trap 'rm -rf "$NEW"' EXIT
cp -R "$SRC/." "$NEW/"; if [ -n "${HESAPLI[0]}" ]; then cp -R "$SRC-hesap/." "$NEW/"; grep -rlE 'data-hesap=""|germ-gang\.invalid' "$NEW" | while IFS= read -r f; do sed -i "s|data-hesap=\"\"|data-hesap=\"${HESAPLI[0]}\"|; s|yayinci\.germ-gang\.invalid|$(kac "${HESAPLI[1]}")|g; s|ulke-tr\.germ-gang\.invalid|$(kac "${HESAPLI[2]}")|g; s|ulke-en\.germ-gang\.invalid|$(kac "${HESAPLI[3]}")|g" "$f"; done; fi; [ -z "$CANLIDA" ] || sed -i 's|data-canli=""|data-canli="1"|' "$NEW/index.html"; reklam_yaz "$NEW" "$REKLAM"; touch "$NEW/$MARK"; rm -f "$NEW/_headers"; [ "$WEB" = apache2 ] || rm -f "$NEW/.htaccess"
grep -rlF "$YER" "$NEW" | while IFS= read -r f; do sed -i "s/destek@${YER//./\\.}/$POSTA/g; s/${YER//./\\.}/$AD/g" "$f"; done
find "$NEW" -type d -exec chmod 755 {} +; find "$NEW" -type f -exec chmod 644 {} +
if [ -d "$ROOT" ]; then rm -rf "$ROOT.eski"; mv "$ROOT" "$ROOT.eski"; fi; mv "$NEW" "$ROOT"; printf '%s\n%s\n%s\n%s\n' "$AD" "$POSTA" "$CANLI" "$REKLAM" > "$AYAR"; chmod 600 "$AYAR"; say "Dosyalar yerinde: $ROOT"

# --- ayar dosyası: yalnızca ilk kurulumda yazılır, sonraki güncellemeler sertifikayı bozmaz
if [ ! -f "$CONF" ]; then
  if [ "$WEB" = nginx ]; then V6=; [ -f /proc/net/if_inet6 ] && V6='listen [::]:80;'
    cat > "$CONF" <<N
# Germ Gang ($AD). kur.sh yazdı.
server {
    listen 80;
    $V6
    server_name $AD;
    root $ROOT;
    index index.html;
    charset utf-8;
    error_page 404 /404.html;
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/css text/javascript application/javascript application/manifest+json image/svg+xml;
    add_header X-Content-Type-Options nosniff;
    add_header Referrer-Policy strict-origin-when-cross-origin;
    add_header Cache-Control no-cache;
    location / { try_files \$uri \$uri/ =404; }
    location = /oyun.webmanifest { types { } default_type application/manifest+json; }
    location ~ \.(js|css)\$ {
        add_header X-Content-Type-Options nosniff;
        add_header Cache-Control "public, max-age=31536000";
    }
    location ~ \.(webp|svg|png|jpg|mp4)\$ {
        add_header X-Content-Type-Options nosniff;
        add_header Cache-Control "public, max-age=86400";
    }
    location ~ /\.(?!well-known) { deny all; }
}
N
    [ -z "$LINK" ] || ln -s "$CONF" "$LINK"
  else cat > "$CONF" <<N
# Germ Gang ($AD). kur.sh yazdı.
<VirtualHost *:80>
    ServerName $AD
    DocumentRoot $ROOT
    <Directory $ROOT>
        Options -Indexes
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
N
    a2enmod -q headers deflate mime dir >/dev/null; a2ensite -q germ-gang >/dev/null; fi
  if ! test_ >/dev/null 2>&1; then test_ || true; [ "$WEB" = nginx ] || a2dissite -q germ-gang >/dev/null || true; rm -f "$CONF" ${LINK:+"$LINK"}; stop "Yeni ayar sunucuya uymadı, geri aldım. Başka siteler etkilenmedi."; fi
  reload_; sleep 1; say "$WEB ayarı eklendi: $CONF"; fi
[ -z "${HESAPLI[0]}" ] || kapi_ac hesap "$KAPI"
if [ -n "$CANLIDA" ]; then ( kapi_ac canli "$CANLI_KAPI" ) || CANLIDA=; fi; [ "$CANLI$CANLIDA" != 1 ] || canli_yok
IN="$(curl -s -m 10 -o /dev/null -w '%{http_code}' --noproxy '*' -H "Host: $AD" http://127.0.0.1/gizlilik/ || true)"; [[ "$IN" =~ ^(200|301|302|308)$ ]] || stop "Site sunucunun içinden açılmadı (yanıt: $IN)."

# --- güvenli bağlantı (https). Let's Encrypt sertifikası, kendiliğinden yenilenir
[ "${SSL:-1}" = 0 ] && { say "https adımı atlandı. Site: http://$AD"; exit 0; }
if ! grep -qE 'ssl_certificate|SSLCertificateFile' "$CONF" ${LINK:+"$LINK"} /etc/apache2/sites-available/germ-gang-le-ssl.conf 2>/dev/null; then
  if [ "$(curl -s -m 15 "http://$AD/oyun.webmanifest" | grep -c '"Germ Gang"' || true)" = 0 ]; then stop "Site kuruldu ama http://$AD dışarıdan açılmıyor. Alan adının A kaydı bu sunucuyu göstermeli ve güvenlik duvarında 80 ile 443 açık olmalı. Kayıt yeniyse biraz bekleyip aynı komutu yeniden çalıştır."; fi
  P=python3-certbot-$([ "$WEB" = nginx ] && echo nginx || echo apache)
  if ! command -v certbot >/dev/null || ! certbot plugins 2>/dev/null | grep -q "^\* ${WEB%2}"; then command -v apt-get >/dev/null || stop "Site http ile açık. https için certbot kur ve aynı komutu yeniden çalıştır."; say "Sertifika aracı (certbot) kuruluyor."; apt-get update -q >/dev/null; DEBIAN_FRONTEND=noninteractive apt-get install -y -q certbot "$P" >/dev/null; fi
  certbot --"${WEB%2}" -d "$AD" --non-interactive --agree-tos --register-unsafely-without-email --redirect || stop "Site http ile açık ama sertifika alınamadı (nedeni yukarıda). Düzelince aynı komutu yeniden çalıştır."; fi
OUT="$(curl -s -m 15 -o /dev/null -w '%{http_code}' "https://$AD/" || true)"; [ "$OUT" = 200 ] || stop "https://$AD yanıtı beklenen gibi değil: $OUT"
acildi(){ local i; for i in $(seq 1 20); do curl -s -m 10 "https://$AD/$1/durum" | grep -q '"tamam":true' && return 0; sleep .5; done; return 1; } # web sunucusu yeni ayarı birkaç saniyede devralır
[ -z "${HESAPLI[0]}" ] || acildi api || stop "Site açık ama giriş hizmetine dışarıdan ulaşılamıyor (https://$AD/api/durum). Bu çıktıyı Claude'a göster."
if [ -n "$CANLIDA" ] && ! acildi canli; then say "https://$AD/canli/durum dışarıdan açılmıyor."; canli_yok; fi
say "BİTTİ. Germ Gang canlıda: https://$AD"
printf 'Gizlilik: https://%s/gizlilik/  Destek: https://%s/destek/\nİngilizce: https://%s/privacy/  https://%s/support/\n' "$AD" "$AD" "$AD" "$AD"
