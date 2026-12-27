# Germ Gang sitesi

Oyunu, gizlilik ve destek sayfalarıyla birlikte herhangi bir web sunucusuna konacak hâle getirir. Oyunun kaynağı `deneme/isik-surusu/`, sayfaların metni ve görünümü bu klasördedir.

```bash
node tools/site.js --taslak   # eksik bilgilerle deneme sürümü
node tools/site.js            # canlıya çıkacak sürüm
```

Çıktı `site/yayin/` klasörüdür ve repoya girmez. İçindekilerin hepsi sitenin kök klasörüne yüklenir (`.htaccess` ve `_headers` dahil).

## Yayıncı bilgileri

Yayıncının adı ve destek adresi sitede herkese açıktır ama repoya yazılmaz. `site/ayar.yerel.json` dosyasına konur (git yok sayar) ya da `SITE_YAYINCI`, `SITE_ILETISIM`, `SITE_ADRES` değişkenleriyle verilir:

```json
{ "yayinci": "…", "iletisim": "destek@…", "adres": "https://…" }
```

`yayinci` ve `iletisim` yoksa canlı sürüm kurulmaz. `adres` (alan adı) yoksa kurulur, ama paylaşım resmi ve `sitemap.xml` eksik kalır. `ayar.json` içindeki `tarih`, gizlilik sayfasındaki "Son güncelleme" günüdür; metin değişince yenilenir.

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
| `htaccess.txt`, `_headers` | Sunucu ayarları: ilki Apache/cPanel, ikincisi Cloudflare Pages ve Netlify için |
| `simge-*.png`, `paylasim.jpg` | Uygulama simgeleri ve paylaşılan bağlantının resmi. Logo ya da karakterler değişirse `node tools/site-resim.js` yeniden çizer |

**Gizlilik metni oyunla aynı kalmalı.** Bugünkü oyun dışarıya hiçbir şey göndermez; metin bunu söyler. Reklam ağı, ödeme, istatistik ya da sunucu bağlanmadan önce `sayfalar.js` içindeki iki gizlilik metni değişir.
