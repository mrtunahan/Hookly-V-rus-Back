# Germ Gang: harita, arayüz ve karakter görselleri

Oyunun eski adı Işık Sürüsü. Klasör adları aynı kaldı.

Bu klasör, `deneme/isik-surusu/` altındaki oynanabilir denemenin bugünkü görünümünü gösterir. Sürü Avı'nın kendi ekranları değildir.

Karakterler, logo ve Bulut Adaları tablosu proje sahibinin verdiği yeni arayüz paketinden gelir (`deneme/isik-surusu/resim/`). Haritalar, bitkiler, yavru mikroplar ve ışık kodla çizilir. Buradaki dosyalar bakmak içindir, oyun bunları yüklemez.

![Karakterler ve ikiz renkleri](karakterler/karakterler-tumu.webp)

## Klasörler

| Klasör | İçinde |
|---|---|
| `haritalar/` | 5 harita, her biri 4 resim: `-harita` (kuşbakışı) ve `-yakin`, aynısının sürü geçmemiş hâli `-uykuda-harita` ve `-uykuda-yakin` |
| `arayuz/` | Telefon ekranları (390×844): `ana-ekran-*` (oyundaki ana ekran; `2` ikinci adım: mod ve harita), `oyun-*`, `giris-1`, `giris-2`, `giris-3`, `giris-yatay` (giriş filmi), `evrim-secimi`, `duraklatma` (Mercan Derinliği), `duraklatma-haritalar` (diğer dört harita), `tur-sonu`, `tuslari-yerlestir`, `kamera-secimi`, `kamera-acilari` (dört açı yan yana). `taslak-*`: sekmelerin dolu hâli (örnek veri, henüz oyunda değil). Diğer boyutlar: `kucuk-360x640-*`, `yatay-844x390-*`, `tablet-768x1024-*`, `genis-1280x800-tur-sonu` |
| `arayuz/ikonlar/` | 23 ikon, SVG: `guc-*` (6 güç), `evrim-*` (12 evrim), `dugme-*` (5 düğme). Oyunda rengi `currentColor` belirler |
| `karakterler/` | `karakterler-tumu`: 6 karakter, altta Gece ve Çimen renkli ikizleri. `suru-*-ucarken`, `suru-*-toplanmis`: sürünün dizilişi. `guc-*`: güç kullanılırken |

Kuşbakışı uyanık ve uyuyan resimler aynı açıdandır, ama ağaç ve ev gibi süsler her turda yeniden dağıldığı için birebir örtüşmez.

## Karakterler, güçleri ve renkleri

Renk karaktere aittir; oyuncu seçtiği karakterin rengini giyer. Turda 8 sürü olduğu için iki karakter iki kez çıkar, ikincisi Gece ya da Çimen rengini alır. Beş ton: derin gölge, gölge, ana renk, ışık, ikinci renk (`sanat.js`, `TONE`).

| Karakter | Kodda | Güç | Yavruların dizilişi | Derin | Gölge | Ana | Işık | İkinci |
|---|---|---|---|---|---|---|---|---|
| Fişek | `kirlangic` | Kuyruklu yıldız | Kuyruklu yıldız | `#4a0d28` | `#b3222c` | `#f5483a` | `#ffc49c` | `#ffe07a` |
| Şıpır | `balina` | Işık dalgası | Üç dalga | `#171862` | `#1f62cc` | `#2cb0f0` | `#c4f7ff` | `#ffa6dc` |
| Puf | `baykus` | Görünmezlik | Etekli hayalet | `#2b0a56` | `#6826b6` | `#a058f0` | `#efccff` | `#ffcf6e` |
| Lümen | `kaplumbaga` | Fener | Lamba ve ışınları | `#4a1a40` | `#c9631c` | `#ffb824` | `#fff2a6` | `#ff7da8` |
| Çekçek | `deniz` | Çekim | Mıknatıs | `#0a2550` | `#0b7c84` | `#1fcb98` | `#c0ffcd` | `#fff08a` |
| Kıvıl | `ejder` | Çember | Halka | `#430e50` | `#b01f78` | `#f552a4` | `#ffc8e2` | `#fff39a` |
| Gece (ikiz) | | | | `#1b0c4e` | `#3832b8` | `#5566f2` | `#c0ceff` | `#7ff5ff` |
| Çimen (ikiz) | | | | `#0d3246` | `#2c833c` | `#8ccf2b` | `#f4ffa2` | `#ff9a6b` |

Arayüz: koyu zemin `#170c33`, panel `#23143f`, kenar `#7f6db4`, yazı `#fffaf4`, soluk yazı `#cfc4ea`, altın düğme `#ffe765` → `#ffb01c`, düğme altı `#d9760d`, düğme yazısı `#3a1730`. Yazı tipi Fredoka, eksik Türkçe harfleri eklenmiş hâliyle (`yazi.css`, lisansı `deneme/isik-surusu/OFL.txt`).

## Görünümü değiştirmek için nereye bakmalı

| Ne | Dosya (`deneme/isik-surusu/`) |
|---|---|
| Ana ekran, pencereler, sekmeler | `index.html`, `ana.js`, `lobi.css` |
| Düğmeler, tur ekranı, kartlar, sonuç | `index.html`, `stil.css` |
| Yarış çubuğu, mini harita, saat | `gosterge.js` |
| Kamera açıları | `oyun.js` (`ANGLE`, `HIGH`, `camera`), `cizim.js` (`aim`), seçim kartı `index.html` ve `stil.css` (`#bakis`) |
| Yön kolu, tuşların yeri | `tuslar.js` (kolun çizimi: `cizim.js`, `stick`) |
| Tur sonu sayfası ve resmi | `sonuc.js`, `stil.css` |
| Duraklatma sayfası | `ara.js`, `stil.css` |
| Güç ve evrim ikonları | `oyun.js`, `ICON` |
| Karakter resimleri, logo, ana ekranın arkası | `resim/` |
| Yavrular, dizilişler, bitkiler, evler, zemin, paletler | `sanat.js` (`baby`, `HERD`, `TONE`) |
| Lider, ışık, gölge, parlama, sürü gövdesi | `cizim.js` |
| Metinler, haritalar, sayılar | `veri.js` |

Oyunu açmak için `deneme/isik-surusu/` klasörünü bir statik sunucuyla sun.

## Bilinen eksikler

- Giriş filminde karakterler oyundakinden biraz farklı: Şıpır'ın balık kuyruğu, Lümen'in ampulü, Kıvıl'ın halesi var. Filmin sağ altında Gemini'nin yıldız işareti duruyor.
- Seviye, can, VirusGem, çevrimiçi oyun ve dört sekmenin içi henüz yok; ana ekranda yalnızca yerleri var.
- Liderler tek pozlu resimdir: sallanır, esner, eğilir, ama göz kırpmaz ve yüzü değişmez.
- Gerçek telefonda akıcılık ölçülmedi.
- Metinler yalnızca Türkçe. Ana oyuna alınırsa `AGENTS.md` içindeki 6 dil, kayıt ve akıcılık kuralları uygulanmalı.
