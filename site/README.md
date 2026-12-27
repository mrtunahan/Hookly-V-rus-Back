# Germ Gang sitesi

Oyunu, gizlilik ve destek sayfalarıyla birlikte web sunucusuna konacak hâle getirir. Oyunun kaynağı `deneme/isik-surusu/`, sayfaların metni ve görünümü bu klasördedir.

## Sunucuya kurmak

Sunucuda, depo GitHub'dan çekildikten sonra:

```bash
git clone --depth 1 https://github.com/mrtunahan/Hookly-V-rus-Back.git germ-gang
cd germ-gang
sudo bash site/kur.sh germgang.ornek.com destek@ornek.com
```

Sonraki güncellemelerde:

```bash
git pull && sudo bash site/kur.sh
```

`kur.sh` dosyaları `/var/www/germ-gang` klasörüne koyar, nginx ya da Apache için ayrı bir site ayarı yazar ve Let's Encrypt sertifikası alır (Let's Encrypt'in kullanım şartları kabul edilmiş olur). Adres ve destek e-postası sunucuda `/etc/germ-gang.ayar` içinde kalır. Bir önceki sürüm `/var/www/germ-gang.eski` klasöründedir. Başka sitelere dokunmaz; yönetim paneli, Docker ya da başka bir web sunucusu görürse hiçbir şeyi değiştirmeden durur.

## Derlemek

```bash
node tools/site.js          # site/yayin: repoda durur, sunucu bunu kullanır
node tools/site.js --dolu   # site/dolu: adres ve e-posta dolu, elle yüklenen yerler için (cPanel, Cloudflare Pages)
```

`site/yayin/` **derlenmiş çıktıdır**: elle düzenleme. Oyun ya da sayfalar değişince ilk komutu çalıştır ve çıktıyı da commit et; `tests/site.test.js` eski kalırsa uyarır.

Destek e-postası sitede herkese açıktır ama repoya yazılmaz. `--dolu` onu `site/ayar.yerel.json` dosyasından (git yok sayar) ya da `SITE_ILETISIM` ve `SITE_ADRES` değişkenlerinden alır. `ayar.json` içindeki `yayinci`, gizlilik sayfasında görünecek addır, boşsa o cümle çıkmaz. `tarih` "Son güncelleme" günüdür, metin değişince yenilenir.

## Sayfalar

| Adres | İçinde |
|---|---|
| `/` | Oyun. Ayarlar penceresinde Gizlilik ve Destek bağlantıları yalnızca sitede görünür |
| `/gizlilik/`, `/destek/` | Türkçe |
| `/privacy/`, `/support/` | İngilizce. App Store ve Google Play'in istediği adresler |
| `404.html` | Bulunamayan sayfa |

![Sayfalar](../docs/inceleme/isik-surusu/arayuz/site-sayfalari.webp)

## Dosyalar

| Dosya | İçinde |
|---|---|
| `sayfalar.js` | Sayfaların metni |
| `site.css` | Sayfaların görünümü (oyunun kendisi `deneme/isik-surusu/` içindeki stilleri kullanır) |
| `kur.sh` | Sunucuda kurar ve günceller |
| `htaccess.txt`, `_headers` | Sunucu ayarları: ilki Apache/cPanel, ikincisi Cloudflare Pages ve Netlify için |
| `simge-*.png`, `paylasim.jpg` | Uygulama simgeleri ve paylaşılan bağlantının resmi. Logo ya da karakterler değişirse `node tools/site-resim.js` yeniden çizer |

**Gizlilik metni oyunla aynı kalmalı.** Bugünkü oyun dışarıya hiçbir şey göndermez; metin bunu söyler. Reklam ağı, ödeme, istatistik ya da sunucu bağlanmadan önce `sayfalar.js` içindeki iki gizlilik metni değişir.
