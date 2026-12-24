# Germ Gang: harita, arayüz ve karakter görselleri

Oyunun eski adı Işık Sürüsü. Klasör adları aynı kaldı.

Bu klasör, `deneme/isik-surusu/` altındaki oynanabilir denemenin bugünkü görünümünü gösterir. Sürü Avı'nın kendi ekranları değildir.

Görüntülerin hepsi oyunun kendi çizimidir. Oyun resim dosyası kullanmaz: haritalar, bitkiler ve karakterler kodla çizilir. Buradaki dosyalar bakmak içindir, oyun bunları yüklemez.

![Bütün yüzler](karakterler/yuzler-tumu.webp)

## Klasörler

| Klasör | İçinde |
|---|---|
| `haritalar/` | 5 harita, her biri 4 resim: `-harita` (kuşbakışı) ve `-yakin`, aynısının sürü geçmemiş hâli `-uykuda-harita` ve `-uykuda-yakin` |
| `arayuz/` | Telefon ekranları (390×844): `menu-*`, `oyun-*`, `evrim-secimi`, `tur-sonu`. Diğer boyutlar: `kucuk-360x640-*`, `yatay-844x390-*`, `tablet-768x1024-*` |
| `arayuz/ikonlar/` | 22 ikon, SVG: `guc-*` (6 güç), `evrim-*` (12 evrim), `dugme-*` (4 düğme). Oyunda rengi `currentColor` belirler |
| `karakterler/yuz/` | 6 ruh × 8 renk, 504×504, saydam zemin: `<ruh>-<renk>.webp` |
| `karakterler/` | `suru-*-ucarken`, `suru-*-toplanmis`: sürünün hayvan biçimi. `guc-*`: güç kullanılırken |

Kuşbakışı uyanık ve uyuyan resimler aynı açıdandır, ama ağaç ve ev gibi süsler her turda yeniden dağıldığı için birebir örtüşmez.

## Ruhlar ve güçleri

| Dosya adı | Ruh | Güç |
|---|---|---|
| `kirlangic` | Kırlangıç | Kuyruklu yıldız |
| `balina` | Balina | Işık dalgası |
| `baykus` | Baykuş | Görünmezlik |
| `kaplumbaga` | Kaplumbağa | Fener |
| `denizanasi` (kodda `deniz`) | Denizanası | Çekim |
| `ejder` | Ejder | Çember |

## Renkler

Her sürünün beş tonu vardır: derin gölge, gölge, ana renk, ışık, ikinci renk (`sanat.js`, `TONE`). Oyuncu her zaman sarıdır.

| Dosya adı | Oyundaki ad | Derin | Gölge | Ana | Işık | İkinci |
|---|---|---|---|---|---|---|
| `sari` | Sen | `#4a1a40` | `#c9631c` | `#ffb824` | `#fff2a6` | `#ff7da8` |
| `mercan` | Mercan | `#3a0b40` | `#b51d50` | `#ff5550` | `#ffc59c` | `#ffe07a` |
| `nane` | Nane | `#0a2550` | `#0b7c84` | `#1fcb98` | `#c0ffcd` | `#fff08a` |
| `buz` | Buz | `#171862` | `#1f62cc` | `#2cb0f0` | `#c4f7ff` | `#ffa6dc` |
| `gece` | Gece | `#1b0c4e` | `#3832b8` | `#5566f2` | `#c0ceff` | `#7ff5ff` |
| `menekse` | Menekşe | `#2b0a56` | `#6826b6` | `#a058f0` | `#efccff` | `#ffcf6e` |
| `gul` | Gül | `#430e50` | `#ae2488` | `#f552ac` | `#ffc8e2` | `#fff39a` |
| `cimen` | Çimen | `#0d3246` | `#2c833c` | `#8ccf2b` | `#f4ffa2` | `#ff9a6b` |

Arayüz: koyu zemin `#12121e`, yazı `#fffaf0`, soluk yazı `#c9cce0`, ana düğme `#ffc93c`, düğme altı `#b6750c`, düğme yazısı `#3a2207`. Yazı tipi Fredoka (lisansı `deneme/isik-surusu/OFL.txt`).

## Görünümü değiştirmek için nereye bakmalı

| Ne | Dosya (`deneme/isik-surusu/`) |
|---|---|
| Menü, düğmeler, kartlar, yerleşim | `index.html`, `stil.css` |
| Güç ve evrim ikonları | `oyun.js`, `ICON` |
| Yüzler, bitkiler, evler, zemin, sürü paletleri | `sanat.js` (`FACE`, `TONE`) |
| Işık, gölge, parlama, sürü gövdesi | `cizim.js` |
| Metinler, haritalar, sayılar | `veri.js` |

Oyunu açmak için `deneme/isik-surusu/` klasörünü bir statik sunucuyla sun.

## Bilinen eksikler

- Hızlı uçarken bazı hayvanlar, özellikle kırlangıç ve ejder, biçimini yitirip boncuk gibi dağılıyor (`suru-kirlangic-ucarken`, `suru-ejder-ucarken`).
- Güç düğmesi dolarken beyaz yazı sarı zeminde zor okunuyor (`oyun-1-cayir`).
- Tablette menü ve kart yazıları ekrana göre küçük kalıyor (`tablet-768x1024-*`).
- Gerçek telefonda akıcılık ölçülmedi.
- Metinler yalnızca Türkçe. Ana oyuna alınırsa `AGENTS.md` içindeki 6 dil, kayıt ve akıcılık kuralları uygulanmalı.
