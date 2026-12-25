# Germ Gang • Mobil çıkartma arayüzü

Claude için uygulama paketi. [22 ekran](ekran) **360 × 780** birimlik dikey tasarıma oturur. [371 ayrı WebP](parca) ve [canlı metin tarifleri](ekran/ana-menu.json) ile 1080 × 2340 piksel çıktı üretilebilir. Oyunun çalışan dosyaları bu paketi henüz yüklemiyor.

<a href="../../../docs/inceleme/germ-gang-mobil/referans/ana-menu.webp"><img src="../../../docs/inceleme/germ-gang-mobil/referans/ana-menu.webp" width="19%" alt="Ana menü"></a>
<a href="../../../docs/inceleme/germ-gang-mobil/referans/karakter-kivil.webp"><img src="../../../docs/inceleme/germ-gang-mobil/referans/karakter-kivil.webp" width="19%" alt="Kıvıl"></a>
<a href="../../../docs/inceleme/germ-gang-mobil/referans/harita-bulut.webp"><img src="../../../docs/inceleme/germ-gang-mobil/referans/harita-bulut.webp" width="19%" alt="Haritalar"></a>
<a href="../../../docs/inceleme/germ-gang-mobil/referans/oyun-deniz.webp"><img src="../../../docs/inceleme/germ-gang-mobil/referans/oyun-deniz.webp" width="19%" alt="Oyun içi"></a>
<a href="../../../docs/inceleme/germ-gang-mobil/referans/zafer.webp"><img src="../../../docs/inceleme/germ-gang-mobil/referans/zafer.webp" width="19%" alt="Zafer"></a>

## İlk bakış

Depo kökünde aşağıdaki komutu çalıştırıp [görüntüleyiciyi](http://127.0.0.1:8080/) aç. Modüller ile JSON dosyaları aynı HTTP sunucusundan okunur.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory deneme/isik-surusu/cikartma
```

- **Ekranlar** bölümünde açılır listeden ekranı seç. Katmanları tek tek gizle, metinleri değiştir veya dokunma alanlarını göster. Değişiklikler önizlemede kalır. Ekran bağlantıları için `#ana-menu`, `#karakter-fisek`, `#oyun-deniz` gibi kimlikler kullanılabilir.
- **Parçalar** bölümünde dosyaları ada veya gruba göre bul, saydam zeminde incele ve tek tek indir.
- [Görsel karşılaştırma](../../../docs/inceleme/germ-gang-mobil/) sayfasındaki ekran resimleri inceleme amaçlıdır. Oyuna yalnızca gereken parçaları ekle.

## Uygulama sırası

1. `deneme/isik-surusu/` içinde çalış. `index.html` ve `ana.js` içindeki seçim olaylarını, `Home.spirit`, `Home.map` değerlerini ve kayıt anahtarlarını koru. Bu paketin `index.html` dosyası yalnızca tasarım inceleme aracıdır.
2. Ana ekran, karakter ve harita pencerelerini `lobi.css` ve `ana.js` ile kur. `#go`, `#mod`, `#etiket`, `#cark` ve ses düğmelerinin işlevlerini bağla. Öğreticiyi iki sayfalı aç. Onaylanan arayüz tek oyunculu. 3v3, çevrimiçi sekme ve duraklatma düğmesi bulunmuyor.
3. `oyun.js` ve `stil.css` içinde `#hud`, `#evo`, `#end` bölümlerine devam et. `#cv` oyun dünyasını, `#mini` canlı haritayı çizmeye devam etsin. Oyun kuralları, giriş filmi ve yedi bilgisayar rakibi aynı kalır.
4. Önce 360 × 780 görünümünü karşılaştır. Sonra küçük telefon, uzun telefon ve yatay ekranda dokunma alanlarını ve çentik boşluklarını kontrol et.

## Parçalar

| Klasör | Kullanım |
|---|---|
| [zemin](parca/zemin), [panel](parca/panel), [efekt](parca/efekt) | Petrol desen, kâğıt, menü ve sonuç denizi, saydam perde, kart penceresi, sıralama paneli, yıldızlar, ışık, konfeti, kabarcıklar |
| [dugme](parca/dugme), [ikon](parca/ikon), [etiket](parca/etiket) | Yazısız ana düğmeler, ses açık ve kapalı, ayarlar, kapat, oklar, onay, Böl ve Güç gövdeleri, işaretler ve süsler |
| [marka](parca/marka), [menu](parca/menu), [lider](parca/lider) | Logo, kutlama ve yenilgi ifadeleri, vitrindeki katmanlar, 6 bağımsız şeffaf karakter |
| [karakter](parca/karakter), [guc](parca/guc) | Her liderin kendi fonu, portresi, seçili ve boş çerçeveler, özel güç ve sürekli özellik simgeleri |
| [panorama](parca/panorama), [harita](parca/harita) | Beş ayrı temiz manzara, yazısız liste satırı ve ana menü şeridi, seçim halkası ve kural simgeleri |
| [arena](parca/arena), [sahne](parca/sahne), [iz](parca/iz), [suru](parca/suru) | Çayır ve deniz için temiz oyun içi fonlar, örnek kamera kadrajları, ayrı boyalar ve yavru dizilişleri |
| [hud](parca/hud), [yavru](parca/yavru), [yuz](parca/yuz) | Zaman, alan ve evrim çerçeveleri, mini harita yuvası, kumanda, 8 renkte yavru ve yüz |
| [evrim](parca/evrim), [kart](parca/kart) | 12 ham ikon, kart arka planları, yerleşime göre ayarlanmış ikonlar ve kademe işaretleri |
| [rehber](parca/rehber), [sonuc](parca/sonuc), [renk](parca/renk) | Öğreticinin 7 çizimi ve sayfa göstergeleri, sonuç portreleri, satır vurgusu, boş ve tam uzunlukta renk çubukları |

Aynı görsel birden çok yerde kullanıldığında `asset` alanı ortak dosyayı gösterir. `-v2`, `-v3` gibi ekler farklı ölçü veya kesirli piksel hizasıyla çizilmiş sürümlerdir. Örneğin Böl ve Güç etiketlerinde aynı küçük kapsül kullanılır. Dosyayı tahmin etmek yerine ekran tarifindeki anahtarı kullan.

## Ölçüler ve metin

- [katalog.json](katalog.json) ekran kimliklerini ve her parçanın gerçek dosyasını, piksel genişliğini ve yüksekliğini verir. [tasarim.json](tasarim.json) paleti, Türkçe örnek metinleri, güçleri ve veri kimliklerini taşır. `font.css` ile paketin [Fredoka dosyalarını](font/) yükle. Lisans [SIL OFL](font/OFL.txt).
- `ekran/*.json` arkadan öne çizim sırasıdır. `image.box` dizisi sol, üst, genişlik, yükseklik değerlerini **1080 × 2340 piksel** cinsinden verir. CSS yüzdeleri için yatayı 1080’e, dikeyi 2340’a böl. Görselin saydam payı bu kutuya dahildir.
- `text` satırlarında `x`, `y`, `size`, `max`, `stroke` ve isteğe bağlı `transform` matrisi **360 × 780 tasarım birimi** kullanır. `y` metnin dikey merkezidir. Kesin taban çizgisi [kit.js](kit.js) içindeki `label` işlevinde. Aynı `bind` anahtarının birden fazla satırda kullanılması gölge ile ön yazıyı birlikte günceller. Çok satırlı açıklamaları ham metinden yeniden sarmak için [kaynak.js](kaynak.js) içindeki `para` işlevine bak.
- `pattern` son katmandır. `zemin/doku` kâğıt dokusunu tekrarla. Karakter ve kartların kendi çizimleri dışında düğme etiketleri, isimler, süre ve skorlar canlı yazılır. Bu Türkçe prototip ana ürüne taşınırsa metinleri oyunun çeviri sistemine bağla.
- [hedefler.json](hedefler.json) her ekran için eylem adını ve **360 × 780** birimlik dokunma kutusunu içerir. `action` olay eşleştirmesi için önerilen addır. Görseli oranını koruyarak güvenli alana sığdır. Boşluklarda petrol zeminini uzat. Çentik ve alt sistem çubuğu için `env(safe-area-inset-*)` kullan. Gerçek düğmeleri, adlarını ve klavye odağını koru. Ölçeklemeden sonra hedefler en az 40 × 40 CSS piksel kalsın. Dar ekranda gerekirse düzeni yeniden akıt.

## Kod örnekleri

`deneme/isik-surusu/index.html` içinde `<link rel="stylesheet" href="./cikartma/font.css">` yüklenmişken ayrı bir modülde aşağıdaki örnek kullanılabilir. Önizleme için boş bir canvas kullan.

```js
import { openKit } from './cikartma/kit.js'

const ui = await openKit()
const menu = await ui.scene('ana-menu')
menu.draw(previewCanvas)
const heroUrl = ui.resource('lider/' + ui.design.heroes[0].pic)
```

Oyun içinde sahne katmanlarını atlamak için yükleme sırasında filtrele. Bu örnek saydam bir arayüz üretir.

```js
const hud = await ui.scene('oyun-deniz', row => row.scope === 'hud')
hud.draw(overlayCanvas, {
  values: {
    'hud.clock': '2:07', 'hud.share': '%18', 'hud.rank': '2. sıra',
    'hud.xp': '60 / 84', 'hud.split': 'Böl', 'hud.power': 'Güç'
  }
})
const choiceLayer = await ui.choice(['son', 'kanat', 'taze'])
choiceLayer.draw(choiceCanvas)
```

- `hud` yalnızca arayüzdür. `world` örnek dünyayı, `choice` kart penceresini ve `finish` üst dokuyu içerir. EVOS kimliklerini oyunun sunduğu sırayla `ui.choice` işlevine ver. Dört örnek kombinasyon rastgele seçim kuralını değiştirmez. Seçim olayında düğmenin `dataset.id` değerini kullan. `take(offer[i])` çağrısı kartın kimliğini alır.
- `#clock`, `#mine`, `#xp` ve `#mini` için `oyun.js` içindeki `hud()` değerlerini kullan. Çubuk doluluğu, parmak konumu, güç bekleme süresi, lider ve örnek skorlar oyundan gelmeli. `#split` ve `#power` olaylarını `doSplit` ve `doPower` ile koru. Statik parçaları önbellekle, yalnızca değişen değerleri yenile. Her karede tüm ekranı yeniden oluşturma.
- Sonuçta `finish()` içindeki sıralamayı kullan. `result.rank`, `result.map`, `result.monuments`, `result.evolutions`, `rank.1.name` … `rank.8.share` metinlerini doldur. Vurguyu oyuncunun gerçek satırına taşı. `renk/` çubuğunun genişliği için örnek oran `pay / enYuksekPay`. En yüksek pay sıfırken genişlik sıfırdır. `#again` ve `#change` düğmelerini koru.
- `SPIRITS[i].pic` portre anahtarıdır. Kurallar `SPIRITS[i].id` ile çalışır. Harita anahtarları `cayir`, `deniz`, `magara`, `bulut`, `sehir`. `lider/` resimleri bağımsız görsellerdir. Mevcut `resim/liderler.webp` altı sütun ve üç renk satırı bekler. Tek bir portreyi o atlasın yerine koyma.
- 5 haritanın da seçim resmi vardır. Onaylanan sette oyun içi saha örnekleri yalnızca Mercan Derinliği ve Uyanan Çayır içindir. Diğer üç haritanın mevcut oyun çizimi korunur. Temiz saha görselleri kamera örneğidir, çarpışma veya anıt konumlarını tanımlamaz.

## Özgün çizimleri yeniden üretme

[kaynak.js](kaynak.js) buton, kart, efekt ve metinlerin düzenlenebilir Canvas 2D çizimlerini içerir. Aşağıdaki örnek yeni canvas nesneleri döndürür. Bu araç tasarım kontrolü için tüm kaynak çizimlerini yükler.

```js
import { illustrator } from './cikartma/kaynak.js'

const art = await illustrator()
const victory = art.draw('zafer')
const card = art.card('kanat')
```

[Karşılaştırma ve test adımları](../../../docs/inceleme/germ-gang-mobil/README.md) ile ekranları özgün mobil PNG setine karşı kontrol edebilirsin.
