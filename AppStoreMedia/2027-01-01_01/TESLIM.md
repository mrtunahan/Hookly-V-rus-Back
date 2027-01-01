# Germ Gang, App Store medya teslimi

Çalıştırma: `2027-01-01_01`. Dil: Türkçe (uygulamanın tek dili). Uygulama: `uygulama/ios/App`, yalnız iPhone.

**Durum**

- `Upload/` içindeki **3 PNG ve 2 MP4** yerel denetimi geçti.
- `Aday/` içindeki **12 PNG ve 1 MP4** aynı teknik denetimi geçti ama **hazır sayılmaz**: istenen Xcode Simulator çekimi yapılamadı (aşağıda "Sınırlamalar").
- Bu sonuçlar yerel ölçümdür, Apple'ın inceleme onayı değildir.

## Header and Search Results (`Upload/tr/Header-and-Search-Results/`)

| Dosya | Yükleneceği alan | Piksel | Süre | Önerilen kapak | Denetim |
|---|---|---|---|---|---|
| `header.mp4` | Header | 3840 × 1646 | 8,00 sn, 30 fps | 2,0. sn | Geçti |
| `header.png` | Header | 3840 × 1646 | | | Geçti |
| `search-results.mp4` | Search Results | 1920 × 1280 | 8,00 sn, 30 fps | 2,0. sn | Geçti |
| `search-results.png` | Search Results | 3840 × 2560 | | | Geçti |
| `universal.png` | Header + Search Results (ortak) | 5244 × 2950 | | | Geçti |

Hepsi Türkçe mağaza sayfası içindir, üzerlerinde yazı yoktur.

**Önerilen ikili:** `header.mp4` + `search-results.mp4`. Oyunu en iyi hareket anlatıyor: kızıl sürü ilerler, toprağı boyar, yeşil rakibi yutar. Video istemezsen `header.png` + `search-results.png`.

**Tek görsel istersen:** Header'a `universal.png` yükle ve “Use header asset in search results” seçeneğini aç. Aynı görsel arama sonucunda da kullanılır, ikinci dosya gerekmez. Apple'ın sayfasına göre bu seçenek yalnız universal ölçüsündeki dosyada çıkar; `header.png` ve `header.mp4` ile çıkmaz.

Kapak karesini göndermeden önce seç: Apple'a göre onaydan sonra değiştirilemiyor.

## App Previews and Screenshots (`Aday/tr/App-Previews-and-Screenshots/`)

| Dosya | Cihaz grubu | Piksel | Süre | Kapak | Teknik denetim |
|---|---|---|---|---|---|
| `iPhone-Dynamic-Island-buyuk/01–06.png` | iPhone, Dynamic Island (large) | 1320 × 2868 | | | Geçti, aday |
| `iPhone-Dynamic-Island-orta/01–06.png` | iPhone, Dynamic Island (medium) | 1206 × 2622 | | | Geçti, aday |
| `iPhone-Dynamic-Island-buyuk/app-preview.mp4` | iki Dynamic Island grubu ve aynı ölçüyü kabul eden Face ID grupları | 886 × 1920 | 20,00 sn, 30 fps | 11,3. sn | Geçti, aday |

App Preview tek dosyadır: Apple bu gruplar için aynı 886 × 1920 ölçüsünü kabul ediyor. iPad seti yok, çünkü uygulama iPad desteklemiyor (`TARGETED_DEVICE_FAMILY = 1`).

**Ekran görüntülerinin sırası ve gösterdiği gerçek özellik**

| Sıra | Başlık | Ekran |
|---|---|---|
| 01 | Dünyayı kendi rengine boya | Uyanış Turu, Petri Çayırı: birincilik, toprağın %25'i, yutulan sürü katılmış |
| 02 | Rakip sürüleri yut, büyü | Aynı tur: Kuyruklu yıldız gücüyle rakibe çarpma |
| 03 | Her mikrobun süper gücü var | Damla Resifi: Kıvıl'ın Çember gücü |
| 04 | Her turda yeni evrimler seç | Tur içindeki evrim kartları (Puf) |
| 05 | Karanlıkta fenerinle yolunu bul | Karanlık Mod (Lümen) |
| 06 | Atölyede yeni mikroplar üret | Atölye: toplanan maddeler şişeye dökülüyor |

**App Preview akışı:** 0–2,7 sn sonuç (1. sıra, %29) → 2,7–6,7 toplama ve ilk evrim → 6,7–9,3 rakibi yutma → 9,3–11,9 süper güç → 11,9–20 turun bitişi ve “1. oldun!” ekranı. Beşinci saniyede evrim kartları net okunuyor. Görüntünün tamamı tek bir turun kaydıdır; yalnız açıklama yazısı ve düz kesme eklendi.

## Teknik değerler

- PNG: 8 bit RGB, sRGB işaretli, alfa kanalı yok.
- Video: H.264 High, yuv420p, progressive, kare piksel, sabit 30 fps; ses 48 kHz stereo AAC, sessiz. Oyunun müziği dahil hiçbir ses kullanılmadı.
- App Preview: Level 4.0, 11 Mbps, 27,5 MB. `header.mp4` 29 Mbps, `search-results.mp4` 14 Mbps.
- Bütün videolar baştan sona çözüldü, bozuk ya da siyah kare yok. Döngüde son kareden ilk kareye fark, filmin içindeki olağan kare farkı kadar.
- Ölçümler `QA/denetim.json` içinde; toplu görünümler, güvenli alanlar, video kareleri ve küçük boy önizlemeler de `QA/` içinde.
- Güvenli alan karakterlerin yüzlerine göre tutuldu. Kızıl sürünün bazı yavruları ve manzara bilerek dışarı taşar. Videolarda yeşil rakip sağdan gelip alana girer.

## Apple gereksinimleri (1 Ocak 2027'de çevrim içi bakıldı)

Verilen ölçüler Apple'ın güncel sayfalarıyla aynı çıktı, hiçbir değer değiştirilmedi. Notlar:

- Dynamic Island (medium) ekran görüntüsü zorunlu; büyük grup isteğe bağlı.
- Header ve Search Results görselleri iOS 27 ve sonrasında görünür. Videolar sessiz başlar ve sürekli döner.
- Apple, Header ve Search Results videoları için codec, bit hızı ve dosya boyutu sınırı yazmıyor; isteğindeki H.264 kullanıldı.
- Sayfaların bir kısmı özetlenerek okundu. Yüklerken App Store Connect'in gösterdiği sınırlar geçerlidir.

## Yeniden üretim

Proje kökünden:

```bash
node AppStoreMedia/2027-01-01_01/Automation/uret.js
```

Yeni bir çalıştırma klasörü açar, eskisine dokunmaz. Gerekenler: Node, projedeki Playwright (`npm ci`), FFmpeg, ImageMagick. `--is 3` aynı anda üç çekim yapar.

Komut 1 Ocak 2027'de `--is 3` ile baştan sona denendi: 23 dakika sürdü, 20 dosyanın hepsi denetimi geçti. Ekran görüntüleri bu setle aynı anları verdi. Header, Search Results ve universal görsellerinde kompozisyon aynı, piksel piksel aynı değil (kamera birkaç piksel oynuyor). Denemenin çıktısı silindi.

| Betik | İşi |
|---|---|
| `sahne.js`, `pilot.js`, `koreo.js` | Uygulama sayfasını açar, saati kare kare ilerletir, parmağı ve sahneyi yönetir |
| `ekranlar.js`, `kadraj.js`, `plan.js` | Düzenlenebilir ayarlar: turlar, anlar, başlıklar, renkler, ölçüler, kamera |
| `cek-*.js` | Ham çekimler |
| `afis.html`, `afis.js` | Ekran görüntüsü tasarımı |
| `kurgu.js` | Döngüler, App Preview kurgusu, açıklama yazıları |
| `denetle.js` | Bütün ölçümler ve `QA/` |
| `tara.js`, `yaprak.js` | Güzel bir tur ararken kullanılan yardımcılar |

`Raw/` klasörü yaklaşık 500 MB olduğu için git'e eklenmedi; komut onu yeniden oluşturur.

## Varsayımlar

- Oyuncu adı “Ada” ve Atölye'deki madde sayıları örnek veridir, yalnız çekim tarayıcısında durur. Oyun dosyalarında değişiklik yoktur.
- Turları bir betik oynadı: ekrana dokunarak, oyunun gerçek kuralları ve bilgisayar rakipleriyle. Kolun yönü 64 yöne yuvarlandı ki aynı tur her seferinde aynı çıksın.
- Kıvıl, Puf ve Lümen oyunda sonradan açılan karakterlerdir; görsellerde fiyat ya da “ücretsiz” sözü yoktur.
- Header ve Search Results sahnesi oyunun kendi dünyası, karakterleri ve çizim koduyla kuruldu; kamera ve karakterlerin yeri bu iş için ayarlandı.

## Sınırlamalar

- **Simulator çekimi yok.** Çalışma ortamı bağlı bir Mac'i olmayan Linux bulut makinesiydi; `xcodebuild` ve `simctl` çalışamadı. Adaylar, iPhone uygulamasının içine giren sayfanın aynı nokta ölçüsü ve çözünürlükte Chromium'da çalıştırılmasıyla çekildi. Uygulama bu sayfayı WKWebView içinde gösterir, bu yüzden görüntünün çok yakın olması beklenir ama cihazla karşılaştırılmadı.
- Dosyalar App Store Connect'e yüklenip denenmedi.
