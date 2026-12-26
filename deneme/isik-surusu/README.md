# Germ Gang (deneme)

Oyunun eski adı Işık Sürüsü. Klasör adı (`isik-surusu`) aynı kaldı. Bir ara aynı adla `deneme/germ-gang` altında duran 3D görsel deneme bu oyun değildi, kaldırıldı.

Sürü Avı'ndan bağımsız, tek başına çalışan bir oynanış denemesi. Derlemeye, mağaza sürümüne ve kayıtlara dokunmaz.

- **Amaç:** uyuyan dünyanın en büyük kısmını kendi rengine boyamak.
- **2 mod:** Uyanış Turu (sekiz sürü, herkes kendi başına) ve 3v3 (iki takım, üçer sürü, toprak ortak). İkisinde de oyuncu süreyi (2, 3 ya da 5 dakika) ya da hedefi seçer: Uyanış Turu'nda dünyanın %15, %20 ya da %25'ini, 3v3'te %45, %50 ya da %60'ını ilk boyayan kazanır. Hedefli tur en geç 8 dakikada biter (`veri.js`, `MODES`, `TIMES`).
- **Kontrol:** ekranda sürükle ya da yön kolunu it = uza ve hızlan, bırak = toplan ve 1,5 kat güçlen. Böl = sürünün yarısını fırlat. Büyük düğme = karakterinin gücü. Klavyede ok tuşları/WASD, boşluk (güç), E (böl), 1-2-3 (evrim), Esc ya da P (duraklat).
- **10 harita:** Petri Çayırı (ışık yağmuru), Damla Resifi (akıntılar), Kristal Hücre (duvarlar, geçitler), Hapşırık Adaları (rüzgâr, boşluk), Mikropolis (hızlı caddeler, kuleler), Humma Volkanı (lav, fırlatan bacalar), Donmuş Numune (kaygan buz gölleri), Küf Ormanı (gizleyen spor sisi), Şeker Kolonisi (içinden ışık saçılan küp şekerler, yavaşlatan şurup), Nabız Nehri (on saniyede bir yön değiştiren damarlar).
- **10 karakter:** Fişek (Kuyruklu yıldız), Şıpır (Işık dalgası), Puf (Görünmezlik), Lümen (Fener), Çekçek (Çekim), Kıvıl (Çember). Mağazada yalnızca elmasla alınanlar: Ayaz (Buz nefesi, 500), Diken (Diken zırhı, 800), Pıtır (Spor yağmuru, 1200), Volt (Zincir şimşek, 1800). Alınanlar ötekilerden güçlü değildir. Lider önde gider, yavruları gücünü anlatan bir biçimde çevresini sarar.
- **12 evrim:** ışık topladıkça üç karttan biri seçilir. **Anıtlar:** yanında toplanınca uyanır, çevresini boyar ve ışık verir.
- **Rakipler:** Uyanış Turu'nda 7 sürü, 3v3'te 2 takım arkadaşı ve 3 rakip. Hepsini bilgisayar yönetir; sunucu yoktur. Ustalıkları oyuncunun rütbesiyle artar (`veri.js`, `RANKS`), etkinlikte ve düelloda ortadadır (`EVEN`).
- **Kazanılanlar:** her tur sıraya göre elmas (VirusGem) ve kupa getirir. Uzun tur daha çok, kısa tur daha az getirir. Kupa rütbeyi ve haftalık sıralamayı ilerletir, elmas atölyede ve mağazada harcanır. Turda da arada bir elmas belirir (üç dakikada bir ya da iki kez, 26 saniye durur); ilk varan 5 elmas alır (`veri.js`, `LOOT`).
- **Eşit başlangıç:** bütün sürüler 14 ışık, aynı hız ve aynı güçle başlar. Herkesin çevresinde aynı uzaklıklarda 10 boş ışık vardır (`veri.js`, `NEAR`), başlangıç yerleri kurayla dağıtılır ve tur 3-2-1 ile aynı anda açılır. Karakterlerin oyuncuya anlatılan özellikleri durur (Şıpır geniş boyar, Çekçek uzaktan çeker gibi).

| Dosya | İçinde |
|---|---|
| `veri.js` | Bütün sayılar, metinler, haritalar, karakterler, renkler, evrimler |
| `dunya.js` | Kurallar ve rakipler (ekrandan habersiz, Node'da da çalışır) |
| `sanat.js` | Kodla çizilen her şey: bitkiler, evler, anıtlar, zemin, yavru mikroplar, sürü paletleri |
| `cizim.js` | WebGL 2 çizim motoru: liderler, jöle gibi eriyen sürü gövdesi, ışık izi, yönlü ışık ve gölge, parlama, şok dalgası |
| `giris.js`, `video/` | Giriş filmi: `giris-dikey.mp4` (telefon), `giris-yatay.mp4` (yan tutulan telefon, bilgisayar) |
| `sivi.js` | Sayfaların canlı sıvı zemini: mürekkep çizgili topuzlu kenar, harita sayfasının kıyısı ve harita geçişleri, sayfalar arası çalkalanma, yayılan renk, tura giriş ve çıkışta ekranı kaplayan sıvı |
| `jole.js` | Sıvı parçalar: parmağın altında esneyen ve damlayan ana düğme, bir seçenekten ötekine akan seçim damlası, basılınca jöle gibi sallanan düğmeler |
| `logo.js` | Ana ekranın ve mağazanın tepesinden sarkan koyu sıvı ve içindeki canlı logo |
| `sise.js` | Ana ekrandaki ve mağazadaki şişe: tıpa, sıvı, içindeki canlı karakter, sayfaya yayılan koloni |
| `guc.js` | On karakterin ana ekrandaki ve mağazadaki süper güç gösterisi |
| `ana.js`, `lobi.css` | Sayfa renkleri (`Tema`), ana ekran, mod ve harita adımı, profil, ayarlar |
| `sekmeler.js` | Sıralama, Çevrimiçi, Atölye, Mağaza, Etkinlikler ve Karakterler sayfalarının içi |
| `ilerleme.js` | Elmas, kupa, rütbe, haftalık tablo, atölye, alınan karakterler, günlük görevler, etkinlikler, düello kodu ve bunların kaydı (ekrandan habersiz) |
| `stil.css` | Ortak parçalar (tabak, topuzlu beyaz sayfa, düğme, satır) ve tur, duraklatma, tur sonu |
| `gosterge.js` | Turda okunanlar: yarış çubuğu, mini harita, mikrop saat, sıra, evrim |
| `tuslar.js` | Yön kolu ve "Tuşları yerleştir" ekranı |
| `sonuc.js` | Tur sonu: sıralama sayfası ve boyanan dünyanın resmi |
| `oyun.js` | Tur ekranları, geri sayım, duraklatma, ayarların kaydı, kamera, dokunma, ses, döngü |
| `resim/` | Hazır görseller: 10 karakter ve her birinin `-gece`, `-cimen` renkleri (seçilince yüklenir), `liderler.webp`, `evrimler.webp` (12 evrim, `veri.js` içindeki `EVOS` sırasıyla yan yana), `simge.svg` (uygulama simgesi), `haritalar.webp` (on küçük harita yan yana), `harita-*.webp` (on harita, 800×640, oyunun kendi görüntüsü; harita geçişinde ve etkinlikte kullanılır) |
| `yazi.css` | Yazı tipi, tek dosya |

**Renkler:** Renk karaktere aittir (`veri.js`, `LOOKS`). Rakiplerin karakterleri kurayla gelir ve hiçbir turda iki sürü aynı renkte olmaz; gerekirse biri Gece ya da Çimen rengini giyer. 3v3'te iki takımın rengi birbirinden uzak seçilir. `liderler.webp` on karakteri yan yana, bu üç rengi alt alta tutar.

**Yazı tipi:** Fredoka'da Ğ, ğ, İ, Ş, ş harfleri yok. `yazi.css` içindeki sürümde bu beş harf yazı tipinin kendi parçalarından (kavis, nokta, çengel) kuruldu; tek dosya olduğu için harfler ayrı ayrı yüklenmez. Lisansı `OFL.txt`.

**Görünüm, "Kendi Rengin":** Ana ekran krem bir kâğıttır (`--kagit`), üstüne seçtiğin karakterin kolonisi yayılır. Öteki sayfalar tek kalıptır. Zemin, Karakterler ve tur sayfalarında karakterin rengi, sekmelerde o sekmenin kavanozundaki sıvıdır (`ana.js`, `PAGE`); dokununca renk kavanozdan sayfaya yayılır. Üstte beyaz kenarlı tabak sayfanın konusunu tutar (karakter, harita, etkinlik, boyanan dünya). Alttaki kâğıtta yazılar, en altta tek koyu düğme vardır. Renkler `sanat.js` içindeki `TONE`'dan gelir; `ana.js` (`Tema.tones`) zemini, üstündeki yazı okunana kadar açar. Yeni bir sayfa eklerken `.sf`, `.sahne`, `.kap.ana`, `.kagit`, `.satir`, `.go` parçaları yeter.

**Laboratuvar camı:** Basılan şeyler giriş ekranındaki şişeyle aynı dildendir: koyu tek bir mürekkep çizgisi (`--hat`), içinde sıvı, üstünde cam ışığı. Oyuncu etiketli bir petri kabı, elmas yalnızca taşı ve sayısı (Mağaza'yı açar), Ayarlar mikrop biçimli bir çark; bu üçü koyu sıvının içinde krem renkli durur, çevrelerinde kutu yoktur, Mod bir mikroskop camı (üstünde haritanın damlası), "Salgını Başlat" yan yatmış, tıpalı bir şişedir. Beş sekme beş kavanozdur; her birinin sıvısı ve resmi ayrıdır, açık olanın kapağı kalkar ve sıvısı yükselir. Sayfaları ve pencereleri kapatan düğme hep sağ üstteki mantar tıpadır (`.mantar`).

**Sıvı virüs teması:** Renkli zemin tek bir canlı sıvıdır (`sivi.js`, küçük bir WebGL 2 katmanı). İçinde soluk mikroplar süzülür, kenarı mürekkep çizgili kısa ve tombul topuzlarla kâğıdın üstüne sarkar; topuzlar bilerek kısadır, uzun ince damla kırmızı renkte kana benziyor. Sayfa değişince sıvı çalkalanarak yeni yerine oturur, karakter değişince yeni renk tabaktan topuzlu bir virüs gibi yayılır. Tura girerken, turdan çıkarken ve tur bitince sıvı ekranı kaplar, ortadan açılır (`Sivi.pour`); 3-2-1 sıvı çekilince başlar. Turda uyanan toprak da kabarık, ıslak kenarlı bir sıvı gibi yayılır (`cizim.js`, `knob` ve "wet edge"). Koyu ton yalnızca topuzlarda durur ki yazılar her renkte okunsun (en düşük karşıtlık 4,6).
Sıvı dururken saniyede en çok 30 kare çizilir, bir dakika dokunulmazsa ve turda hiç çizilmez. "Sade görüntü" açıkken ya da telefonda hareket azaltma seçiliyse kımıldamaz. Yavaş telefonda önce çözünürlüğü düşer, yetmezse durur. WebGL koparsa `stil.css` içindeki düz zemin ve topuzlu beyaz sayfa geri gelir (`<html>` üstünde `islak` sınıfı yokken).

**Sıvı arayüz:** Zeminin üstündeki parçalar da aynı sıvıdandır, üç malzeme yeter: basılan her şey koyu ve kalın bir damla (`--jole`), renkli zeminin ya da dünyanın üstündekiler inci gibi beyaz damla (`--inci`), satırlar ince ve soluk bir su birikintisi (`--sulu`). Kalın parçaların sol üstünde ıslak bir ışık durur (`--isik`). Yeni bir düğmeye `.go` ya da `.kucuk`, yeni bir seçim sırasına `.raf` ya da `.iki` sınıfı yeter, gerisini `jole.js` kendisi bulur.
Ana düğmenin kabuğu canlıdır: dokunulan yer içeri göçer, dalga kenar boyunca yayılır, alttaki topuzlar uzayıp toplanır. Seçim halkası ve iki parçalı anahtar tek bir damladır; eski yerinden kopar, uzar ve yenisinde birleşir. Turda güç düğmesi alttan sıvıyla dolar, sayaçtaki sıvı süreyle birlikte iner, yarış çubuğunun renkleri dalgalı sınırlarla ayrılır, Rütben ve Atölye tabağı on topuzlu bir mikroptur.
Oyuna götüren iki düğme ("Salgını Başlat" ve "Başla") altın renkli, mağazadaki yeşil sıvıyla dolu birer şişedir (`.dolu`); basınca tıpası fırlar. Beş sekmenin her biri ayrı renkte bir kavanozdur: Sıralama turuncu, Çevrimiçi mavi, Atölye mor, Mağaza yeşil, Etkinlikler pembe. Simge sıvının içinde yüzer, önündeki ince dalga onu yarıya kadar örter; açık sekmede sıvı yükselir (`lobi.css`, `--su`). Bu renkler karakterle değişmez.
`jole.js` yalnızca sayfalarda çalışır; turda hiçbir parça kare kare değişmez. Sade görüntüde, hareket azaltmada ve bir dakika dokunulmayınca durur. Çalışamazsa `stil.css` içindeki düz düğme ve halkalar kalır.

**Logo:** "erm" ve "ang" aynı G'yi paylaşır; G, ağzı açık bir mikroptur. `index.html` içinde tek bir vektördür (`#i-logo`), rengi `--ad` (sıvısı), `--adI` (alt kenarındaki ışık) ve `--adG` (gölgesi) ile değişir. Giriş filminde beyazdır.
Ana ekranda logo canlıdır (`logo.js`, `#akinti` tuvali): sayfanın tepesinden karakterin koyu tonunda bir sıvı sarkar, logo ve üst simgeler onun içindedir, şişe ile karakterin gösterisi hep altında kalır. Harfler krem, G karakterin rengidir (koyu zeminde okunana kadar açılır); G göz kırpar, arada bir harflere bulaşır, sonra harfler temizlenir. Tıpa fırlayınca sıvının altına çarpar, sıvı sallanır, logo zıplar. Sıvının indiği yer `Logo.roof`, koloninin gireceği yeri kapatan alanlar `Logo.covers`; `sise.js` ile `guc.js` bunlara uyar. Yan tutulan telefonda sıvı solda kısa, logonun olduğu sağda derindir. Mağazada logo yoktur, sıvı yalnızca üst çubuk kadar iner. Sakin dururken saniyede 30 kare, bir dakika dokunulmazsa, başka sayfada ve turda hiç çizilmez; sade görüntüde ve hareket azaltmada tek kare çizilip durur.

**Ana ekran:** Oyun açılınca karakterin kapalı bir şişenin içindedir. Sağdaki kutulardan birine (seçili olana da) ya da şişeye dokununca tıpa fırlar, karakter boyundan sıkışarak çıkar ve kolonisi sayfaya bölünerek yayılır; sonra karakter süper gücünü gösterir. Şişe açıldıktan sonra karakter dışarıda kalır, sekmelerden ve turdan dönünce de öyledir; karaktere dokunmak gücünü yeniden gösterir. Adının altındaki güç yazısı Karakterler sayfasını açar. "Salgını Başlat" mod ve harita adımını açar, turu oradaki "Başla" başlatır. "Mod" satırı aynı adımı açar ama tur başlatmaz. Alınacak ödül varsa sekmenin üstünde nokta çıkar. Sağda yalnızca senin olan karakterler durur. Henüz olmayan tek şey müzik, yeri "Yakında" der.
Sahne tek bir WebGL 2 tuvalidir (`#koloni`, `sise.js`): sayfanın öğeleri kıpırdamaz, tuval onların altında çizilir. Koloni her açılışta sayfanın boş yerlerine göre yeniden kurulur (`plan`): ad, logo ve oyuncu adı açık kalır, mikroplar en yakın komşudan bölünerek doğar. Karakterler tek resimdir; `NET` içindeki göz ve parça yerleri sayesinde göz kırpar, kanat, saç ve kolları oynar. Güç gösterileri `guc.js` içinde on kısa işlevdir; yeni karakter eklerken `NET`'e bir satır, `Guc`'a bir işlev gerekir. Bir dakika dokunulmazsa, başka sayfada ve turda hiç çizilmez. Sade görüntüde ve hareket azaltmada animasyon yoktur: seçilen karakter ve kolonisi yerinde durur, karaktere dokununca gücünün yazısı açılır. WebGL yoksa şişe yerine karakterin resmi gelir.

**Mod ve harita:** Seçtiğin harita, çerçevesiz, canlı bir dünya olarak yazıların arkasında durur (`oyun.js`, `preview`): bir süredir oynanmış gibidir, sürüler gezer, kendi sürün ortadadır. Sayfanın kıyısı eğridir, solda ad ve kural için yükselir, sağda dünya aşağı sarkar (`sivi.js`, `Sivi.land`). Harita, alttaki damlalardan ya da dünyanın üstünde parmağı yana kaydırarak değişir: yeni dünyanın resmi dokunulan yerden topuzlu bir sıvı gibi yayılır, canlısı altında kurulunca ortadan açılır. Altında iki mod, süre ya da hedef seçimi ve seçilen çizgiye kadar dolan ölçü tüpü vardır. Seçimler `isik-mod` ve `isik-harita` içinde saklanır. Düelloda mod ve süre seçilmez, iki taraf aynı turu oynar.

**Mağaza:** Dört karakter yalnızca elmasla satılır. Sayfa giriş ekranının aynısıdır: karakter şişede gelir, tıpa kendiliğinden fırlar, karakter çıkar ve gücünü gösterir, altta satın alma düğmesi durur. Elmas yetmiyorsa düğme kaç elmas eksik olduğunu yazar. Alınan karakter ana ekrana, Atölye'ye ve profil resimlerine eklenir. Gerçek para ile satış yoktur.

**Sıralama:** "Bu hafta" oynadığın turlardaki sürülerin tablosudur; herkes bitirdiği sıraya göre kupa alır (`CUPS`, 3v3'te `SIDES`), pazartesi yeni hafta başlar, haftayı bitirdiğin sıranın ödülü (`WEEKLY`) bir sonraki açılışta alınır. Rakipler bilgisayardır, gerçek oyuncuların tablosu değildir. "Rütben" beş basamaktır: Zerre, Küme, Koloni, Salgın, Efsane. Çıkılan rütbeden aşağı düşülmez.

**Çevrimiçi:** Sunucusuz arkadaş düellosu. Harita seçilir, tur oynanır, sonunda 8 harflik kod çıkar. Kodda harita, dünyanın tohumu, karakter ve pay vardır. Arkadaş kodu yazınca aynı haritada, aynı yerleşimle ve aynı başlangıçla oynar; daha çok yer uyandıran kazanır. Onun kodu da sonucu geri getirir. Aynı anda birlikte oynamak için sunucu gerekir, o yoktur.

**Atölye:** Karakter başına 10 seviye (`LEVELS`). 2, 4, 6 ve 8. seviyeler gücü %5 daha çabuk doldurur; o turda rakipler de aynı hızı alır, başlangıç eşit kalır. Diğerleri yalnızca görünüştür: yıldız izi, Gece rengi, ışık halkası, Çimen rengi, altın taç.

**Etkinlikler:** Her gün üç görev (`TASKS`), her hafta bir kuralı değişik bir harita (`EVENTS`), yılbaşında Yılbaşı Işıkları. Etkinlik turu iki kat elmas verir, kupayı değiştirmez.

**Kayıt:** `isik-ruh`, `isik-harita`, `isik-mod`, `isik-ad`, `isik-yuz` ve ilerlemenin tamamı tek anahtarda: `isik-ilerleme`. Kayıt telefondadır; tarayıcı verisi silinirse gider.

**Tur göstergeleri:** Üstte sürüler birinciden sona dizilir; taç birincide, koyu halkalı yüz sensin. Saatin 12 topuzundan her 15 saniyede biri söner, son 45 saniyede saat sarı, son 15 saniyede kırmızı olur. Sayacın altındaki sayı evrim sayın, yanındaki çubuk sonrakine kalan. 3v3'te çubukta iki takım vardır. Hedefli turda çubukta hedef çizgisi durur, saat hedefi yazar ve önde giden yaklaştıkça topuzları söner. Beliren elmas mini haritada yeşil bir altıgendir. `Hud.draw` saniyede en çok sekiz kez çağrılır ve işi böler: noktalar ile saat her seferinde, boyalı zemin ve yarış çubuğu sırayla çizilir. Kıyı, duvar, yol ve akıntılar tur başında bir kez çizilir.

**Tuşların yeri:** Ayarlar'daki "Tuşları yerleştir" ile yön kolu, güç, Böl, duraklatma, mini harita ve sayaç taşınır, büyütülüp küçültülür. Yerler dik ve yan ekran için ayrı, boş alanın oranı olarak saklanır (`isik-tus`); hiç taşınmayan parça `stil.css`'teki yerinde kalır. İki tuş üst üste konamaz. Yön kolu saydamdır ve sayfada değil oyun resminin içinde çizilir (`cizim.js`); kapatılabilir (`isik-yon`), o zaman kol parmağın değdiği yerde belirir.

**Duraklatma:** Sağ üstteki düğme, Esc ya da P. Uygulama arkaya geçince kendiliğinden durur. Alttan gelen sayfada devam, ses ve "Ana ekrana dön" vardır, tabakta turun haritası durur; devam edince 3-2-1 sayılır. Oyun resmi biraz yukarı kayar ki sürün görünür kalsın. Yarıda bırakılan tur sayılmaz: elmas, kupa ve görev getirmez.

**Kamera açısı:** Ayarlar'daki "Kamera açısı" ile dört görünümden biri seçilir: Yüksek, Kuş bakışı (varsayılan), Eğik, Alçak. Yüksek de düz yukarıdan bakar, ama daha uzaktan; dünyanın daha büyük bir parçası görünür. Seçim yaşayan bir dünyanın üstünde yapılır, açı hemen görülür (`isik-aci`: 0 Kuş bakışı, 1 Eğik, 2 Alçak, 3 Yüksek). Açılar `oyun.js` içinde `ANGLE` ve `HIGH`, perspektif `cizim.js` içinde `aim` ve `tilt`. Yere yatan her şey (boya, gölge, halka, ışık) perspektife girer (`lay`), ayakta duranlar dik kalır (`flat`, `put`). Sürü, kol nereyi gösterirse ekranda oraya gider (`steer`). Mini haritadaki çerçeve ekranda görünen yeri gösterir. Tur yukarıdan bakarak başlar ve biter.

**Tur sonu:** Dikey ekranda tek sütun, geniş ekranda iki sütun. Tabaktaki resim o turun gerçek boyanmış dünyasıdır: hücre sahipleri yumuşatılıp kalın boya gibi çizilir, kıyıya o haritanın bitkileri dizilir. Altında sıran, kazandığın kupa ve elmas, yeni rütbe, biten görev ve sekiz sürünün payı vardır; 3v3'te iki takımın payı, altlarında da sürülerin topladığı ışık yazar. Parçalar kamera yükselirken kare kare hazırlanır (`prepare`), sayfa açılırken beklenmez.

**Giriş filmi:** 10 saniye. İlk açılışta kendiliğinden oynar, sonra Ayarlar'daki "Giriş filmini izle" ile açılır; "Geç" düğmesi hep vardır. Tarayıcı sesi ilk dokunuşa kadar engellerse film sessiz başlar. Dosya gelmez ya da takılırsa doğrudan ana ekran açılır, sistemde hareket azaltma açıksa kendiliğinden oynamaz. Yalnızca ekrana uyan dosya indirilir (1,8 MB). Dikey dosya aynı filmin karakterleri izleyen kadrajıdır; üst ve alt boşluk sahnenin kendi renkleriyle dolar. Sondaki logo filmin içinde değil, sayfanın üstündedir.

**Görüntü nasıl çalışır:** Her rengin beş tonlu bir paleti vardır (`sanat.js`, `TONE`). Kodla çizilen resimler renk değil açıklık bilgisi taşır, rengi paletten alır; böylece aynı çizim sekiz sürüde ve uyuyan hâlinde kullanılır. Her resmin yanında yüzey yönü de saklanır, geçen sürünün ışığı bitkiye doğru taraftan vurur. Yavaş telefonda önce çözünürlük, sonra parlama ve iz, en son sürüdeki parça sayısı düşer (`oyun.js`, `adapt`). Ayarlardaki "Sade görüntü" doğrudan en hafif basamağı açar.

Harita, arayüz ve karakter görselleri: `docs/inceleme/isik-surusu/`.

Açmak için klasörü herhangi bir statik sunucuyla sun. `#debug` ile `window.__isik` açılır. Yalnızca Türkçe; oyuna alınırsa 6 dil, kayıt ve ses kuralları (`AGENTS.md`) ayrıca uygulanmalı.
