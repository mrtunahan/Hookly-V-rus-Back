# Germ Gang: harita, arayüz ve karakter görselleri

Oyunun eski adı Işık Sürüsü. Klasör adları aynı kaldı.

Bu klasör, `deneme/isik-surusu/` altındaki oynanabilir denemenin bugünkü görünümünü gösterir. Sürü Avı'nın kendi ekranları değildir.

Karakterler ve Bulut Adaları tablosu proje sahibinin verdiği yeni arayüz paketinden gelir (`deneme/isik-surusu/resim/`). Logo (Ortak G) bu oyun için çizilmiş bir vektördür, önerileri `docs/inceleme/logo-ve-giris/` içindedir. Haritalar, bitkiler, yavru mikroplar ve ışık kodla çizilir. Buradaki dosyalar bakmak içindir, oyun bunları yüklemez.

![Karakterler ve ikiz renkleri](karakterler/karakterler-tumu.webp)

## Klasörler

| Klasör | İçinde |
|---|---|
| `haritalar/` | 5 harita, her biri 4 resim: `-harita` (kuşbakışı) ve `-yakin`, aynısının sürü geçmemiş hâli `-uykuda-harita` ve `-uykuda-yakin` |
| `arayuz/` | Telefon ekranları (390×844): `ana-ekran-1..5` (açılış, mod ve harita, profil, ayarlar, karakterler), `ana-ekran-sise` (şişenin açılması ve koloninin yayılması), `ana-ekran-gucler` (altı güç gösterisi), `ana-ekran-renkler` (altı karakter, Gece ve Çimen renkleri), `sivi-gecisler`, `sivi-toprak`, `sivi-parcalar` ve `sivi-guc` (sıvı virüs teması), `sekme-1..4` (sıralama, çevrimiçi, atölye, etkinlikler), `duello-dort-adim` (kod gönderme, bekleme, arkadaşın telefonu, sonuç), `oyun-*` (beş harita), `evrim-secimi`, `duraklatma`, `tur-sonu`, `tuslari-yerlestir`, `kamera-secimi`, `kamera-acilari` (dört açı yan yana), `giris-1`, `giris-2`, `giris-3`, `giris-yatay` (giriş filmi). Diğer boyutlar: `kucuk-360x640-*`, `yatay-844x390-*`, `tablet-768x1024-*`, `genis-1280x800-tur-sonu` |
| `arayuz/ikonlar/` | 11 ikon, SVG: `guc-*` (6 güç), `dugme-*` (5 düğme). Oyunda rengi `currentColor` belirler |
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

Arayüz, "Kendi Rengin": ana ekran krem kâğıttır, karakterin rengi şişesinde ve sayfaya yayılan kolonisindedir. Öteki sayfaların zemini karakterin ana rengi, yazılar ve büyük düğme onun derin tonu, kartlar beyaz, satırlar ana rengin %14'ü. Kalıp hep aynıdır: üstte tabak, altta beyaz sayfa, tek büyük düğme. Oyuna götüren düğmeler altın, dört sekme turuncu, mavi, mor ve pembe sıvıyla doludur; bu renkler karakterle değişmez. Zemin canlı bir sıvıdır: topuzlu kenarı beyaz sayfaya sarkar, yeni renk karakterden yayılır, tura girerken ekranı kaplayıp ortadan açılır. Düğmeler, satırlar, çubuklar ve seçim işareti de aynı sıvıdandır: ana düğme parmağın altında esner ve damlar, seçim bir damla gibi akar, güç düğmesi alttan sıvıyla dolar. Yazı tipi Fredoka, eksik Türkçe harfleri eklenmiş hâliyle (`yazi.css`, lisansı `deneme/isik-surusu/OFL.txt`).

![Tıpa fırlar, karakter şişeden çıkar, kolonisi sayfaya yayılır](arayuz/ana-ekran-sise.webp)

![Şişeden çıkan karakter süper gücünü gösterir](arayuz/ana-ekran-gucler.webp)

![Aynı kalıp, her karakterin kendi rengi](arayuz/ana-ekran-renkler.webp)

![Sıvı parçalar: seçim akıyor, düğme parmağın altında esniyor](arayuz/sivi-parcalar.webp)

![Güç düğmesi alttan sıvıyla doluyor](arayuz/sivi-guc.webp)

![Sıvı: renk karakterden yayılıyor, tura girerken ekranı kaplıyor ve açılıyor](arayuz/sivi-gecisler.webp)

![Turda uyanan toprak sıvı gibi yayılıyor](arayuz/sivi-toprak.webp)

`haritalar/` ve `karakterler/` içindeki resimler sıvı kenardan önce çekildi; oradaki toprağın kenarı daha düzdür.

## Görünümü değiştirmek için nereye bakmalı

| Ne | Dosya (`deneme/isik-surusu/`) |
|---|---|
| Sayfa renkleri | `ana.js` (`Tema`), tonlar `sanat.js` (`TONE`) |
| Sıvı düğme, akan seçim | `jole.js`; malzemeler `stil.css` (`--jole`, `--inci`, `--sulu`, `--isik`) |
| Sıvı zemin, topuzlar, geçişler | `sivi.js`; turdaki toprağın kenarı `cizim.js` (`GS`) |
| Şişe, tıpa, koloni, göz kırpma | `sise.js` (`NET`, `plan`, `blow`) |
| Ana ekrandaki güç gösterileri | `guc.js` |
| Ana ekran, mod ve harita, profil, ayarlar, sekmelerin renkleri | `index.html`, `ana.js`, `lobi.css` |
| Dört sekme ve Karakterler | `sekmeler.js`, `lobi.css`; sayıları `ilerleme.js` ve `veri.js` |
| Tabak, beyaz sayfa, düğmeler, tur ekranı, kartlar | `index.html`, `stil.css` |
| Yarış çubuğu, mini harita, saat | `gosterge.js` |
| Kamera açıları | `oyun.js` (`ANGLE`, `HIGH`, `camera`), `cizim.js` (`aim`), seçim kartı `index.html` ve `stil.css` (`#bakis`) |
| Yön kolu, tuşların yeri | `tuslar.js` (kolun çizimi: `cizim.js`, `stick`) |
| Tur sonu sayfası ve resmi | `sonuc.js`, `stil.css` |
| Duraklatma sayfası | `index.html`, `stil.css` (`#ara`) |
| Güç ikonları | `oyun.js`, `ICON` |
| Evrim resimleri | `resim/evrimler.webp` (12 kare, `EVOS` sırasıyla), `stil.css` (`#cards i`) |
| Karakter resimleri ve renkleri, logo | `resim/` |
| Yavrular, dizilişler, bitkiler, evler, zemin, paletler | `sanat.js` (`baby`, `HERD`, `TONE`) |
| Lider, ışık, gölge, parlama, sürü gövdesi | `cizim.js` |
| Metinler, haritalar, sayılar | `veri.js` |

Oyunu açmak için `deneme/isik-surusu/` klasörünü bir statik sunucuyla sun.

## Bilinen eksikler

- Giriş filminde karakterler oyundakinden biraz farklı: Şıpır'ın balık kuyruğu, Lümen'in ampulü, Kıvıl'ın halesi var. Filmin sağ altında Gemini'nin yıldız işareti duruyor.
- Sıralamadaki rakipler bilgisayardır. Gerçek oyuncuların tablosu ve aynı anda birlikte oynamak için sunucu gerekir; bugün arkadaşla yalnızca kodla düello yapılır.
- İlerleme telefonda saklanır, hesaba bağlı değildir. Kod elle değiştirilirse yanlış yazılan yakalanır, ama bilerek uydurulmuş bir pay ayırt edilemez.
- 3v3 ve müzik henüz yok, yerleri "Yakında" der.
- Gece ve Çimen renkli büyük resimler, özgün resimlerin rengi çevrilerek üretildi.
- Turdaki liderler tek pozlu resimdir: sallanır, esner, eğilir, ama göz kırpmaz. Ana ekranda göz kırpar ve parçaları oynar, yüz ifadesi orada da değişmez.
- Gerçek telefonda akıcılık ölçülmedi.
- Metinler yalnızca Türkçe. Ana oyuna alınırsa `AGENTS.md` içindeki 6 dil, kayıt ve akıcılık kuralları uygulanmalı.
