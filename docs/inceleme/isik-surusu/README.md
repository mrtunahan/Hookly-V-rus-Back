# Germ Gang: harita, arayüz ve karakter görselleri

Oyunun eski adı Işık Sürüsü. Klasör adları aynı kaldı.

Bu klasör, `deneme/isik-surusu/` altındaki oynanabilir denemenin bugünkü görünümünü gösterir.

İlk altı karakter ve Bulut Adaları tablosu proje sahibinin verdiği yeni arayüz paketinden gelir (`deneme/isik-surusu/resim/`). Logo (Ortak G) bu oyun için çizilmiş bir vektördür, önerileri `docs/inceleme/logo-ve-giris/` içindedir. Haritalar, bitkiler, yavru mikroplar ve ışık kodla çizilir. Buradaki dosyalar bakmak içindir, oyun bunları yüklemez.

![Karakterler ve ikiz renkleri](karakterler/karakterler-tumu.webp)

## Klasörler

| Klasör | İçinde |
|---|---|
| `haritalar/` | `on-harita`: on haritanın oyundaki resimleri yan yana. Ayrıca her harita için iki kuşbakışı resim: `-harita` (tur sonuna doğru) ve `-uykuda` (sürü geçmemiş hâli) |
| `arayuz/` | Telefon ekranları (390×844): `canli-mac` (sıradaki maç, arkadaş odası, 3v3 odası, tur, tur sonu), `aylik-siralama` (Oyuncular sayfası: listede, listede değil, bekleyen ödüller, listenin sonu), `genis-oyuncular` (aynı sayfa web'de), `ana-ekran-1..5` (açılış, mod ve harita, profil, ayarlar, karakterler), `ana-ekran-sise` (şişenin açılması ve koloninin yayılması), `ana-ekran-gucler` (ilk on karakter ve güç gösterileri), `magaza-son-dort` (Zıpır, Leke, Tıkır ve Faj'ın Mağaza'daki gösterileri), `genis-son-dort` (aynı raf web'de, sekiz karakterle), `genis-sezon` (sezon yolu web'de), `arkadaslar` (istek ve liste, ekleme, odaya çağırma), `hayatta-kal` (Hayatta Kal modu: başlangıç, uyarı, küçülen harita, yutulma, sonuç), `karanlik-mod` (Karanlık Mod: seçimi, fener ışığı, işaret fişeği, fişek tuşu, atılınca aydınlanan dünya), `rulo-gecisi` ("Mod ve harita"ya basınca ekranın boyanması ve açılması), `harita-gecisi` ve `mod-gecisi` (damardan yeni kaba akan, sonra dünyaya koloni koloni yayılan virüs), `harita-kapali` ve `yatay-844x390-harita-kapali` (turda kapanan harita), `sivi-toprak` ve `sivi-guc` (sıvı virüs teması), `sekme-1..5` (sıralama, çevrimiçi, atölye, mağaza, etkinlikler; `sekme-1-siralama-rutben` rütbe yolu, `sekme-1-siralama-sezon` sezon yolu, `sekme-5-etkinlikler-adimlar` Işık Sarmalı'nda görevin bitmesi ve ödülün alınması), `rutbe-yolu` (tur sonunda yeni rütbe, sıvının yükselmesi, sarmalın dönmesi, son hâli ve en üstteki Efsane), `rutbe-yildizlari` (Efsane'den sonra her 200 kupada bir yıldız: tur sonu, sıvının yükselmesi, yıldızın parlaması, sıradaki yıldız), `canlar` (tepedeki kalp, canlar penceresi, reklamın yeri), `magaza-raflari` (üç raf), `genis-magaza-maddeler` (geniş ekranda madde rafı), `paketler` (Premium, Başlangıç paketi, Reklamsız; yalnızca ödeme mağazası bağlıyken görünen dördüncü raf), `sinirsiz-can` (can paketleri ve sınırsız can sürerken), `premium-hediyesi`, `hesap-giris` ve `hesap-durumlar` (isteğe bağlı giriş) (hediyenin başı ve sonu, tur arası reklam, geri yükleme), `desenler` (satılan dört desen ve Petek turda), `ay-desenleri` (on iki ayın desenleri), `sezon-karti` (sezon yolunda ödül almak), `buyume` (karakterin on basamağı), `ana-ekran-2-uyuyan-harita`, `ilk-virus` (ilk açılışta iki virüsten birini seçmek), `laboratuvar-adimlari` (atölyede maddelerin konması, karıştırma, virüsün yayılması ve kilidin açılması), `nadir-madde` (turda bulunan iksir ve madde, ikisinin tur sonunda görünüşü), `oyun-*` (on harita), `evrim-secimi`, `duraklatma`, `tur-sonu`, `tur-sonu-3v3`, `tuslari-yerlestir`, `kamera-secimi`, `kamera-acilari` (dört açı yan yana), `giris-1`, `giris-2`, `giris-3`, `giris-yatay` (giriş filmi). `site-sayfalari`: sitedeki gizlilik ve destek sayfaları, Türkçe ve İngilizce. Diğer boyutlar: `kucuk-360x640-*`, `yatay-844x390-*`, `tablet-768x1024-*`, `genis-1280x800-tur-sonu` |
| `arayuz/ikonlar/` | SVG ikonlar: `guc-*` (10 güç), `dugme-*` (5 düğme). Oyunda rengi `currentColor` belirler |
| `karakterler/` | `magaza-karakterleri`: mağazadaki sekiz karakter, altta Gece ve Çimen renkleri. `son-dort-gucler`: Zıpır, Leke, Tıkır ve Faj güçlerini kullanırken. `karakterler-tumu`: ilk 6 karakter, altta Gece ve Çimen renkli ikizleri. `suru-*-ucarken`, `suru-*-toplanmis`: sürünün dizilişi. `guc-*`: güç kullanılırken |

Kuşbakışı uyanık ve uyuyan resimler aynı açıdandır, ama ağaç ve ev gibi süsler her turda yeniden dağıldığı için birebir örtüşmez.

## Karakterler, güçleri ve renkleri

Renk karaktere aittir; oyuncu seçtiği karakterin rengini giyer. Hiçbir turda iki sürü aynı renkte olmaz. Beş ton: derin gölge, gölge, ana renk, ışık, ikinci renk (`sanat.js`, `TONE`).

| Karakter | Kodda | Güç | Yavruların dizilişi | Hız, Yayılım, Mıknatıs, Direnç | Derin | Gölge | Ana | Işık | İkinci |
|---|---|---|---|---|---|---|---|---|---|
| Fişek | `kirlangic` | Kuyruklu yıldız | Kuyruklu yıldız | 4, 3, 2, 3 | `#4a0d28` | `#b3222c` | `#f5483a` | `#ffc49c` | `#ffe07a` |
| Şıpır | `balina` | Işık dalgası | Üç dalga | 2, 5, 3, 2 | `#171862` | `#1f62cc` | `#2cb0f0` | `#c4f7ff` | `#ffa6dc` |
| Puf | `baykus` | Görünmezlik | Etekli hayalet | 4, 2, 4, 2 | `#2b0a56` | `#6826b6` | `#a058f0` | `#efccff` | `#ffcf6e` |
| Lümen | `kaplumbaga` | Fener | Lamba ve ışınları | 2, 4, 2, 4 | `#4a1a40` | `#c9631c` | `#ffb824` | `#fff2a6` | `#ff7da8` |
| Çekçek | `deniz` | Çekim | Mıknatıs | 2, 2, 5, 3 | `#0a2550` | `#0b7c84` | `#1fcb98` | `#c0ffcd` | `#fff08a` |
| Kıvıl | `ejder` | Çember | Halka | 3, 3, 3, 3 | `#430e50` | `#b01f78` | `#f552a4` | `#ffc8e2` | `#fff39a` |
| Ayaz (500 iksir) | `ayaz` | Buz nefesi | Kar tanesi | 2, 3, 3, 4 | `#123a63` | `#4f94c9` | `#bdeaff` | `#f4fdff` | `#c9b8ff` |
| Diken (800 iksir) | `diken` | Diken zırhı | Dikenli top | 2, 2, 3, 5 | `#3a1608` | `#74401c` | `#a2643a` | `#ffd9a8` | `#e879e0` |
| Pıtır (1200 iksir) | `pitir` | Spor yağmuru | Mantar | 3, 4, 4, 1 | `#3a0420` | `#74123a` | `#a81f50` | `#ffd3cf` | `#ffe2a0` |
| Volt (1800 iksir) | `volt` | Zincir şimşek | Şimşek | 5, 2, 3, 2 | `#2b1650` | `#7d9208` | `#e3f22a` | `#fbffc2` | `#59f0ff` |
| Zıpır (2500 iksir) | `zipir` | Büyük sıçrayış | Nilüfer yaprağı | 5, 3, 2, 2 | `#06341c` | `#0f5f34` | `#1d8a52` | `#d8ffb0` | `#ff8fc4` |
| Leke (3000 iksir) | `leke` | Boya topu | Boya lekesi | 3, 5, 1, 3 | `#5c1a00` | `#bf4a08` | `#ff8420` | `#ffe6a0` | `#18b8e8` |
| Tıkır (3500 iksir) | `tikir` | Geri sarma | Çark | 3, 2, 3, 4 | `#04303c` | `#0a5a6c` | `#12899c` | `#a8f4f0` | `#ffc23a` |
| Faj (4000 iksir) | `faj` | Ele geçirme | Bacaklı faj | 2, 3, 4, 3 | `#3a2490` | `#8468e0` | `#c3adff` | `#f6f0ff` | `#4af0e0` |
| Gece (ikiz) | | | | | `#1b0c4e` | `#3832b8` | `#5566f2` | `#c0ceff` | `#7ff5ff` |
| Çimen (ikiz) | | | | | `#0d3246` | `#2c833c` | `#8ccf2b` | `#f4ffa2` | `#ff9a6b` |

Arayüz, "Kendi Rengin": ana ekran krem kâğıttır, karakterin rengi şişesinde ve sayfaya yayılan kolonisindedir. Tepeden bir sıvı sarkar; ana ekranda, beş sekmede ve Karakterler'de aynı yüksekliktedir ve üç açık katmanla incelerek kâğıda karışır. Ana ekranda karakterin koyu tonundadır; canlı logo ile üst simgeler onun içinde durur (oyuncu kapsülü, canların kalbi, tıpalı şişeli iksir kapsülü, kendi kabında dişli), karakterin gösterisi hep altında kalır. Sekmelerde kendi sıvısının, Karakterler ve tur sayfalarında karakterin rengidir; yazılar ve büyük düğme o rengin derin tonu, satırlar %14'ü. Kalıp hep aynıdır: üstte sıvı, altta krem kâğıt, tek büyük düğme. Alt sekmelerin üstünde ad, geri düğmesi ve iksir yazmaz; açık sekmeye yeniden dokununca ana ekrana dönülür. Pencereler sağ üstteki mantar tıpayla kapanır; "Mod ve harita" ile Karakterler'de geri tuşu, dişlinin sıvılı cam kabındaki oktur. Basılan parçalar giriş ekranındaki şişe gibi mürekkep çizgili camdır. Akış karakter, mod ve harita, "Salgını Başlat" sırasındadır. Ana ekrandaki düğme karakterin renginde bir boya rulosudur; basılınca rulo ekranı virüslü boyayla kaplar ve boya mikrop biçimli deliklerle mod ve haritaya açılır. Orada haritalar ve modlar, karakterin rengindeki bir damara dizili petri kaplarıdır. "Salgını Başlat" bütün sayfalarda aynıdır: karakterin rengindeki virüsün kendisi. Beş sekme ekranın dibinde yan yana akan turuncu, mavi, mor, yeşil ve pembe sıvılardır; bu renkler karakterle değişmez. Sekmelerin simgeleri krem kenarlı çıkartmalardır, içlerindeki sıvı da çalkalanır. Yeni renk dokunulan sekmeden yayılır; tura girerken sıvı ekranı kaplayıp ortadan açılır. Düğmeler, satırlar, çubuklar ve seçim işareti de aynı sıvıdandır: ana düğme parmağın altında esner ve damlar, seçim bir damla gibi akar, güç düğmesi alttan sıvıyla dolar. Yazı tipi Fredoka, eksik Türkçe harfleri eklenmiş hâliyle (`yazi.css`, lisansı `deneme/isik-surusu/OFL.txt`).

![Tıpa fırlar, karakter şişeden çıkar, kolonisi sayfaya yayılır](arayuz/ana-ekran-sise.webp)

![Şişeden çıkan karakter süper gücünü gösterir](arayuz/ana-ekran-gucler.webp)

![Harita değişirken virüs damardan yeni kaba akar, oradan dünyaya yayılır](arayuz/harita-gecisi.webp)

![Mod değişirken aynı yayılma modun kabından başlar](arayuz/mod-gecisi.webp)

![Turda harita sola kaydırılınca kapanır, saat, sıra ve evrim kenarda kalır](arayuz/harita-kapali.webp)

![Mağaza'nın dört rafı: karakterler, desenler, maddeler ve günün hediyesi, parayla alınanlar](arayuz/magaza-raflari.webp)

![Geniş ekranda madde rafı: cam kavanoz, beş madde, ortalı sağ sütun](arayuz/genis-magaza-maddeler.webp)

![Geniş ekranda parayla alınanlar rafı](arayuz/genis-magaza-paketler.webp)

![Paketler: Premium, Başlangıç paketi, Reklamsız](arayuz/paketler.webp)

![On sekiz desen turda, zemini ve arkada bıraktığı izle: Puantiye'nin üç türü (Damla, Canlı, Mikrop), mağazanın üçü ve ayların on ikisi](arayuz/desenler.webp)

![On iki ayın Sezon Kartı desenleri ve izleri, Ocak'tan Aralık'a](arayuz/ay-desenleri.webp)

![Sezon yolu: kartsız, kartlı, ödül uçarken, alındıktan sonra](arayuz/sezon-karti.webp)

![Canın bitti: üç sınırsız can paketi; sınırsız can sürerken ana ekran ve pencere](arayuz/sinirsiz-can.webp)

![Premium hediyesinin başı ve sonu, tur arası reklamın örnek penceresi, Ayarlar'da geri yükleme](arayuz/premium-hediyesi.webp)

Google ya da Apple ile isteğe bağlı giriş. Sunucuda `site/hesap.sh` çalıştırılana kadar oyunda görünmez; resimler taklit bir Google ve Apple ile çekildi.

![Kilitli Şişe: profildeki "Giriş yap" satırı, boş açılan doğum yılı, giriş ekranı, onaylanmış hesap](arayuz/hesap-giris.webp)

![İlk satın almadan sonraki hatırlatma, iki telefonda ayrı ilerleme, yaşı küçük olana gösterilen, hesabı silme](arayuz/hesap-durumlar.webp)

![Sitede: gizlilik bağlantılı giriş penceresi, sunucuya kaydedilmiş hesap, hesap silme sayfası ve son soru](arayuz/hesap-sitede.webp)

![Arkadaşlar: istek ve liste, kodla ekleme, odadan çağırma, çağrılanın ekranı](arayuz/arkadaslar.webp)

![Bilgisayarda Atölye: açık karakterde sıradaki basamağın kartı, kilitli karakterde istenen maddeler](arayuz/genis-atolye.webp)

![Karakter büyür: yeni doğmuş, beşinci ve onuncu basamak; Atölye'de bir basamak](arayuz/buyume.webp)

![Uyuyan harita: hangi rütbede açılacağı ve kaç kupa kaldığı yazar](arayuz/ana-ekran-2-uyuyan-harita.webp)

![Canlar: tepedeki kalp, "Canların" penceresi, örnek reklam yeri, gelen can](arayuz/canlar.webp)

![Işık Sarmalı: bağlar görevle renklenir, biten görev yeşile döner, iksirler Mağaza sekmesine uçar](arayuz/sekme-5-etkinlikler-adimlar.webp)

![Güç düğmesi alttan sıvıyla doluyor](arayuz/sivi-guc.webp)

![Turda uyanan toprak sıvı gibi yayılıyor](arayuz/sivi-toprak.webp)

![On harita](haritalar/on-harita.webp)

`karakterler/` içindeki `suru-*` ve `guc-*` resimleri ile `sivi-guc`, `kamera-*` ve `tuslari-yerlestir` haritalar yenilenmeden önce çekildi; anlattıkları şey değişmedi.

## Görünümü değiştirmek için nereye bakmalı

| Ne | Dosya (`deneme/isik-surusu/`) |
|---|---|
| Sayfa renkleri | `ana.js` (`Tema`), tonlar `sanat.js` (`TONE`) |
| Petri kapları ve damar (harita ve mod seçimi) | `damar.js`; ölçüleri `lobi.css` (`#kur`, `--kap`, `--kip`) |
| "Salgını Başlat" düğmesi | `jole.js` (`outbreak`), `ana.js` (`Home.outbreak`), `lobi.css` (`.salgin`) |
| Sıvı düğme, dolan tüp, akan seçim | `jole.js`; malzemeler `stil.css` (`--jole`, `--inci`, `--sulu`, `--isik`) |
| Mod ve harita ile tur sonunun sıvısı, geçişler | `sivi.js`; turdaki toprağın kenarı `cizim.js` (`GS`) |
| Bütün sayfaların tepesindeki sıvı, canlı logo | `logo.js` (`BODY`, `FILMS`); yüksekliği `lobi.css` (`--ust`, `--sis`, `.tavan`) |
| Reklamın ve ödemenin yeri | `kasa.js`, uygulamadaki bağlantısı `kopru.js` (`KIMLIK`); paketler `veri.js` (`PAKET`, `UZUN`, `PREMIUM`, `BASLA`), örnek fiyatlar `FIYAT` |
| Premium penceresi ve hediyesi | `premium.js`; süreleri `veri.js` (`PREMIUM`), görünümü `lobi.css` (`.premium`) |
| Arkadaşlar | `arkadas.js`; görünümü `lobi.css` (`.dostlar`), sunucusu `site/sunucu/sunucu.js` |
| Mağazanın desen, madde ve paket rafları | `raflar.js`; desenlerin çizimi `desen.js` (`TILE`, izleri `IZ`), Puantiye'nin türleri `BENEK`, fiyatları `veri.js` (`DESENLER`, `GRAM`), hangi ayın hangi deseni olduğu `AYDESEN` |
| Sezon yolu ve Sezon Kartı | `sezon.js`; ödülleri `veri.js` (`BAG`) |
| Karakterin büyümesi, uyuyan haritalar | `veri.js` (`YAS`, `ACAR`), `lab.js`, `damar.js` |
| Canlar | `can.js`; sayıları `veri.js` (`CAN`), görünümü `lobi.css` (`#can`, `.canlar`) |
| Boya rulosu ve ekranı boyayan geçiş | `rulo.js`; yazısı ve yeri `lobi.css` (`#go`) |
| Oyuncu ve iksir kapsülü, dişlinin kabı | `lobi.css` (`.hap`, `#prof`, `.elmas`, `#cark`); tepedeki şişe `index.html` (`y-iksir`). Ödül ve fiyatlardaki küçük şişe `i-gem`; turda ve mini haritada aynı biçim `sanat.js` (`FLASK`) |
| Alttaki beş sıvı sekme | `taban.js` (`SEA`); simgeleri `index.html` (`y-kupa`, `y-cevrim`, `y-atolye`, `y-magaza`, `y-etkin`), yazıları `lobi.css` (`#sekme`) |
| Şişe, tıpa, koloni, göz kırpma | `sise.js` (`NET`, `plan`, `blow`) |
| Ana ekrandaki güç gösterileri | `guc.js` |
| Ana ekran, mod ve harita, profil, ayarlar, sekmelerin renkleri | `index.html`, `ana.js`, `lobi.css` |
| Rütbe yolu (DNA sarmalı), rütbe işaretleri | `rutbe.js` (`HUES`, `sign`, `draw`), `lobi.css` (`.yol`, `.rutbem`); basamaklar ve Efsane yıldızları `veri.js` (`RANKS`, `YOL`, `YILDIZ`, `SEZON`) |
| Beş sekme ve Karakterler | `sekmeler.js`, `lobi.css`; sayıları `ilerleme.js` ve `veri.js` |
| Tabak, beyaz sayfa, düğmeler, tur ekranı, kartlar | `index.html`, `stil.css` |
| Petri kabı: harita, yarış halkası, saat, sıra, evrim | `gosterge.js` (damlaların yeri: `stil.css`, `#petri`) |
| Kamera açıları | `oyun.js` (`ANGLE`, `HIGH`, `camera`), `cizim.js` (`aim`), seçim kartı `index.html` ve `stil.css` (`#bakis`) |
| Yön kolu, tuşların yeri, kapanan harita | `tuslar.js` (kolun çizimi: `cizim.js`, `stick`) |
| Tur sonu sayfası ve resmi | `sonuc.js`, `stil.css` |
| Duraklatma sayfası | `index.html`, `stil.css` (`#ara`) |
| Mod ve harita sayfasının canlı dünyası | `oyun.js` (`preview`, `stage`), kıyısı `sivi.js` (`land`) |
| Güç ikonları | `oyun.js`, `ICON` |
| Evrim resimleri | `resim/evrimler.webp` (12 kare, `EVOS` sırasıyla), `stil.css` (`#cards i`) |
| Karakter resimleri ve renkleri, logo | `resim/` |
| Yavrular, dizilişler, bitkiler, evler, zemin, paletler | `sanat.js` (`baby`, `HERD`, `TONE`) |
| Lider, ışık, gölge, parlama, sürü gövdesi | `cizim.js` |
| Metinler, haritalar, sayılar | `veri.js` |

Oyunu açmak için `deneme/isik-surusu/` klasörünü bir statik sunucuyla sun.

## Bilinen eksikler

- Giriş filminde karakterler oyundakinden biraz farklı: Şıpır'ın balık kuyruğu, Lümen'in ampulü, Kıvıl'ın halesi var. Filmin sağ altında Gemini'nin yıldız işareti duruyor.
- Gerçek oyuncuların aylık tablosu, canlı maç ve arkadaş odası sitedeki sunucuyla çalışır; sunucusuz sürümde haftanın hedefleri ve kodla düello vardır.
- İlerleme telefonda saklanır, hesaba bağlı değildir. Kod elle değiştirilirse yanlış yazılan yakalanır, ama bilerek uydurulmuş bir pay ayırt edilemez.
- İksir ödülleri sonradan yarıya indi. Çok kareli resimlerde (`rutbe-yolu`, `rutbe-yildizlari`, `sekme-5-etkinlikler-adimlar`, `nadir-madde`, `hayatta-kal`) eski miktarlar görünür; geçerli sayılar `veri.js` içindedir.
- Reklam ağı ve ödeme bağlı değildir: reklamın yerinde 5 saniyelik bir örnek pencere, ödemenin yerinde "para alınmaz" yazan bir pencere açılır. Fiyatlar örnektir. Canlar ve iksir telefonda sayılır.
- Müzik henüz yok, yeri "Yakında" der.
- 3v3'te takım arkadaşlarını da bilgisayar yönetir.
- Gece ve Çimen renkli büyük resimler, özgün resimlerin rengi çevrilerek üretildi. Mağazadaki sekiz karakter bu oyun için kodla modellenip çizildi, paketten gelmez.
- Turdaki liderler tek pozlu resimdir: sallanır, esner, eğilir, ama göz kırpmaz. Ana ekranda göz kırpar ve parçaları oynar, yüz ifadesi orada da değişmez.
- Gerçek telefonda akıcılık ölçülmedi.
- Metinler yalnızca Türkçe. Ana oyuna alınırsa `AGENTS.md` içindeki 6 dil, kayıt ve akıcılık kuralları uygulanmalı.
