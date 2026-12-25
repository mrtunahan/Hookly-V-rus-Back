# Germ Gang (deneme)

Oyunun eski adı Işık Sürüsü. Klasör adı (`isik-surusu`) aynı kaldı. Bir ara aynı adla `deneme/germ-gang` altında duran 3D görsel deneme bu oyun değildi, kaldırıldı.

Sürü Avı'ndan bağımsız, tek başına çalışan bir oynanış denemesi. Derlemeye, mağaza sürümüne ve kayıtlara dokunmaz.

- **Amaç:** 3 dakikada uyuyan dünyanın en büyük kısmını kendi rengine boyamak.
- **Kontrol:** ekranda sürükle ya da yön kolunu it = uza ve hızlan, bırak = toplan ve 1,5 kat güçlen. Böl = sürünün yarısını fırlat. Büyük düğme = karakterinin gücü. Klavyede ok tuşları/WASD, boşluk (güç), E (böl), 1-2-3 (evrim), Esc ya da P (duraklat).
- **5 harita:** Uyanan Çayır (ışık yağmuru), Mercan Derinliği (akıntılar), Kristal Mağara (duvarlar, geçitler), Bulut Adaları (rüzgâr, boşluk), Uyuyan Şehir (hızlı caddeler, kuleler).
- **6 karakter:** Fişek (Kuyruklu yıldız), Şıpır (Işık dalgası), Puf (Görünmezlik), Lümen (Fener), Çekçek (Çekim), Kıvıl (Çember). Lider önde gider, yavruları gücünü anlatan bir biçimde çevresini sarar.
- **12 evrim:** ışık topladıkça üç karttan biri seçilir. **Anıtlar:** yanında toplanınca uyanır, çevresini boyar ve ışık verir.
- **Rakipler:** 7 sürü, hepsini bilgisayar yönetir; sunucu yoktur.
- **Eşit başlangıç:** sekiz sürü de 14 ışık, aynı hız ve aynı güçle başlar. Herkesin çevresinde aynı uzaklıklarda 10 boş ışık vardır (`veri.js`, `NEAR`), başlangıç yerleri kurayla dağıtılır ve tur 3-2-1 ile aynı anda açılır. Karakterlerin oyuncuya anlatılan özellikleri durur (Şıpır geniş boyar, Çekçek uzaktan çeker gibi).

| Dosya | İçinde |
|---|---|
| `veri.js` | Bütün sayılar, metinler, haritalar, karakterler, renkler, evrimler |
| `dunya.js` | Kurallar ve rakipler (ekrandan habersiz, Node'da da çalışır) |
| `sanat.js` | Kodla çizilen her şey: bitkiler, evler, anıtlar, zemin, yavru mikroplar, sürü paletleri |
| `cizim.js` | WebGL 2 çizim motoru: liderler, jöle gibi eriyen sürü gövdesi, ışık izi, yönlü ışık ve gölge, parlama, şok dalgası |
| `giris.js`, `video/` | Giriş filmi: `giris-dikey.mp4` (telefon), `giris-yatay.mp4` (yan tutulan telefon, bilgisayar) |
| `ana.js`, `lobi.css` | Ana ekran: vitrin, profil, mod ve harita, ayarlar, dört sekme |
| `gosterge.js` | Turda okunanlar: yarış çubuğu, mini harita, mikrop saat, sıra, evrim |
| `tuslar.js` | Yön kolu ve "Tuşları yerleştir" ekranı |
| `sonuc.js` | Tur sonu: sıralama sayfası ve boyanan dünyanın resmi |
| `ara.js` | Duraklatma sayfası: beş haritanın kenarı, ortası ve renkleri |
| `oyun.js` | Tur ekranları, geri sayım, duraklatma, ayarların kaydı, kamera, dokunma, ses, döngü |
| `resim/` | Hazır görseller: 6 karakter, `liderler.webp`, logo, `lobi.webp` (ana ekranın arkası), `haritalar.webp` (beş küçük harita yan yana), `harita-*.webp` (mod ve harita sayfasındaki büyük resimler, seçilince yüklenir) |
| `yazi.css` | Yazı tipi, tek dosya |
| `lobi.html`, `lobi.js` | Dört sekmenin dolu hâlini gösteren tıklanabilir taslak, oyuna bağlı değil |

**Renkler:** Renk karaktere aittir (`veri.js`, `LOOKS`). Turda 8 sürü, 6 karakter olduğu için iki karakter iki kez çıkar; ikincisi Gece ya da Çimen rengini giyer. `liderler.webp` altı karakteri yan yana, bu üç rengi alt alta tutar.

**Yazı tipi:** Fredoka'da Ğ, ğ, İ, Ş, ş harfleri yok. `yazi.css` içindeki sürümde bu beş harf yazı tipinin kendi parçalarından (kavis, nokta, çengel) kuruldu; tek dosya olduğu için harfler ayrı ayrı yüklenmez. Lisansı `OFL.txt`.

**Ana ekran:** Önce karakter seçilir, "Salgını Başlat" mod ve harita sayfasını açar, turu oradaki "Başla" başlatır. "Mod" düğmesi aynı sayfayı açar ama tur başlatmaz, "Tamam" ana ekrana döner. Çalışanlar: karakter, harita, ad, avatar ve ayarlar. Oyunda henüz olmayanların yeri hazır, içleri "Yakında" der: Sıralama, Çevrimiçi, Atölye, Etkinlikler, Işık Koşusu 3v3, müzik. Seviye (1), canlar (5) ve VirusGem (0) herkeste aynıdır, `ana.js` başında durur ve hiçbir şeyi etkilemez. Kayıt anahtarları: `isik-ruh`, `isik-harita`, `isik-ad`, `isik-yuz`.

**Tur göstergeleri:** Üstte sürüler birinciden sona dizilir; taç birincide, beyaz halkalı yüz sensin. Saatin 12 topuzundan her 15 saniyede biri söner. Yeşil sayı evrim sayın, yanındaki çubuk sonrakine kalan. `Hud.draw` saniyede en çok sekiz kez çağrılır ve işi böler: noktalar ile saat her seferinde, boyalı zemin ve yarış çubuğu sırayla çizilir. Kıyı, duvar, yol ve akıntılar tur başında bir kez çizilir.

**Tuşların yeri:** Ayarlar'daki "Tuşları yerleştir" ile yön kolu, güç, Böl, duraklatma, mini harita ve sayaç taşınır, büyütülüp küçültülür. Yerler dik ve yan ekran için ayrı, boş alanın oranı olarak saklanır (`isik-tus`); hiç taşınmayan parça `stil.css`'teki yerinde kalır. İki tuş üst üste konamaz. Yön kolu saydamdır ve sayfada değil oyun resminin içinde çizilir (`cizim.js`); kapatılabilir (`isik-yon`), o zaman kol parmağın değdiği yerde belirir.

**Duraklatma:** Sağ üstteki düğme, Esc ya da P. Uygulama arkaya geçince kendiliğinden durur. Alttan gelen sayfada devam, ses ve "Ana ekrana dön" vardır; devam edince 3-2-1 sayılır. Sayfa turun haritasını giyer (`ara.js`, `LOOK_OF`): denizde dalga ve istiridye, çayırda tepe ve papatya, mağarada kristal, bulutta güneş, şehirde saat kulesi. Altın inci ile "Devam et" düğmesi hepsinde aynıdır. Oyun resmi biraz yukarı kayar ki sürün görünür kalsın. Yarıda bırakılan tur kaydedilmez.

**Kamera açısı:** Ayarlar'daki "Kamera açısı" ile dört görünümden biri seçilir: Yüksek, Kuş bakışı (varsayılan), Eğik, Alçak. Yüksek de düz yukarıdan bakar, ama daha uzaktan; dünyanın daha büyük bir parçası görünür. Seçim yaşayan bir dünyanın üstünde yapılır, açı hemen görülür (`isik-aci`: 0 Kuş bakışı, 1 Eğik, 2 Alçak, 3 Yüksek). Açılar `oyun.js` içinde `ANGLE` ve `HIGH`, perspektif `cizim.js` içinde `aim` ve `tilt`. Yere yatan her şey (boya, gölge, halka, ışık) perspektife girer (`lay`), ayakta duranlar dik kalır (`flat`, `put`). Sürü, kol nereyi gösterirse ekranda oraya gider (`steer`). Mini haritadaki çerçeve ekranda görünen yeri gösterir. Tur yukarıdan bakarak başlar ve biter.

**Tur sonu:** Dikey ekranda tek sütun, geniş ekranda iki sütun. Üstteki resim o turun gerçek boyanmış dünyasıdır: hücre sahipleri yumuşatılıp kalın boya gibi çizilir, kıyıya o haritanın bitkileri dizilir. Parçalar kamera yükselirken kare kare hazırlanır (`prepare`), sayfa açılırken beklenmez.

**Taslak:** `lobi.html` dört sekmenin dolu hâlini ve eşleşme ekranını gösterir. Ad, puan, fiyat ve görevler örnektir, hiçbir şey kaydedilmez, maç başlamaz.

**Giriş filmi:** 10 saniye. İlk açılışta kendiliğinden oynar, sonra Ayarlar'daki "Giriş filmini izle" ile açılır; "Geç" düğmesi hep vardır. Tarayıcı sesi ilk dokunuşa kadar engellerse film sessiz başlar. Dosya gelmez ya da takılırsa doğrudan ana ekran açılır, sistemde hareket azaltma açıksa kendiliğinden oynamaz. Yalnızca ekrana uyan dosya indirilir (1,8 MB). Dikey dosya aynı filmin karakterleri izleyen kadrajıdır; üst ve alt boşluk sahnenin kendi renkleriyle dolar. Sondaki logo filmin içinde değil, sayfanın üstündedir.

**Görüntü nasıl çalışır:** Her rengin beş tonlu bir paleti vardır (`sanat.js`, `TONE`). Kodla çizilen resimler renk değil açıklık bilgisi taşır, rengi paletten alır; böylece aynı çizim sekiz sürüde ve uyuyan hâlinde kullanılır. Her resmin yanında yüzey yönü de saklanır, geçen sürünün ışığı bitkiye doğru taraftan vurur. Yavaş telefonda önce çözünürlük, sonra parlama ve iz, en son sürüdeki parça sayısı düşer (`oyun.js`, `adapt`). Ayarlardaki "Sade görüntü" doğrudan en hafif basamağı açar.

Harita, arayüz ve karakter görselleri: `docs/inceleme/isik-surusu/`.

Açmak için klasörü herhangi bir statik sunucuyla sun. `#debug` ile `window.__isik` açılır. Yalnızca Türkçe; oyuna alınırsa 6 dil, kayıt ve ses kuralları (`AGENTS.md`) ayrıca uygulanmalı.
