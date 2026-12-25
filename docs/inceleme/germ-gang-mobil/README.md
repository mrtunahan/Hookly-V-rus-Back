# Germ Gang • Arayüz incelemesi

[Claude için uygulama rehberi](../../../deneme/isik-surusu/cikartma/README.md) · [Parçalar](../../../deneme/isik-surusu/cikartma/parca) · [Yerleşimler](../../../deneme/isik-surusu/cikartma/ekran) · [Önceki görünüm](../isik-surusu/README.md)

Görsele dokunarak önizlemeyi aç. Tam ölçüdeki çizimi görmek için uygulama rehberindeki görüntüleyiciyi kullan. Buradaki küçük WebP dosyaları oyunun parça listesine dahil değildir.

## Giriş

<a href="referans/ana-menu.webp"><img src="referans/ana-menu.webp" alt="Ana menü" width="29%"></a>

## Karakterler

<a href="referans/karakter-fisek.webp"><img src="referans/karakter-fisek.webp" alt="Fişek" width="15%"></a>
<a href="referans/karakter-sipir.webp"><img src="referans/karakter-sipir.webp" alt="Şıpır" width="15%"></a>
<a href="referans/karakter-puf.webp"><img src="referans/karakter-puf.webp" alt="Puf" width="15%"></a>
<a href="referans/karakter-lumen.webp"><img src="referans/karakter-lumen.webp" alt="Lümen" width="15%"></a>
<a href="referans/karakter-cekcek.webp"><img src="referans/karakter-cekcek.webp" alt="Çekçek" width="15%"></a>
<a href="referans/karakter-kivil.webp"><img src="referans/karakter-kivil.webp" alt="Kıvıl" width="15%"></a>

## Haritalar

<a href="referans/harita-cayir.webp"><img src="referans/harita-cayir.webp" alt="Uyanan Çayır" width="18%"></a>
<a href="referans/harita-deniz.webp"><img src="referans/harita-deniz.webp" alt="Mercan Derinliği" width="18%"></a>
<a href="referans/harita-magara.webp"><img src="referans/harita-magara.webp" alt="Kristal Mağara" width="18%"></a>
<a href="referans/harita-bulut.webp"><img src="referans/harita-bulut.webp" alt="Bulut Adaları" width="18%"></a>
<a href="referans/harita-sehir.webp"><img src="referans/harita-sehir.webp" alt="Uyuyan Şehir" width="18%"></a>

## Oyun içi

<a href="referans/oyun-deniz.webp"><img src="referans/oyun-deniz.webp" alt="Mercan Derinliği" width="29%"></a>
<a href="referans/oyun-cayir.webp"><img src="referans/oyun-cayir.webp" alt="Uyanan Çayır" width="29%"></a>

## Evrim seçimi

<a href="referans/evrim-1.webp"><img src="referans/evrim-1.webp" alt="Evrim 1" width="23%"></a>
<a href="referans/evrim-2.webp"><img src="referans/evrim-2.webp" alt="Evrim 2" width="23%"></a>
<a href="referans/evrim-3.webp"><img src="referans/evrim-3.webp" alt="Evrim 3" width="23%"></a>
<a href="referans/evrim-4.webp"><img src="referans/evrim-4.webp" alt="Evrim 4" width="23%"></a>

## Nasıl oynanır?

<a href="referans/rehber-1.webp"><img src="referans/rehber-1.webp" alt="Sürünü yönet" width="29%"></a>
<a href="referans/rehber-2.webp"><img src="referans/rehber-2.webp" alt="Dünyayı uyandır" width="29%"></a>

## Tur sonu

<a href="referans/zafer.webp"><img src="referans/zafer.webp" alt="Zafer" width="29%"></a>
<a href="referans/yenilgi.webp"><img src="referans/yenilgi.webp" alt="Yenilgi" width="29%"></a>

## Görsel doğrulama

Chromium 156 ile her ekranı 1080 × 2340 çözünürlükte iki kez ürettik. İlk geçiş özgün çizim işlevlerini, ikincisi saydam WebP katmanları ile canlı metni kullanıyor. Karşılaştırma hedefi son teslimdeki 22 PNG dosyasıydı. [Ekran bazında ölçümler](karsilastirma.json) kanal başına 0–255 aralığındadır.

| Çizim yöntemi | Ortalama mutlak RGB farkı | En büyük kanal farkı | 8 birimi aşan piksel |
|---|---:|---:|---:|
| Çizim kaynağı | 0,0325 | 14 | 861 |
| Ayrı katmanlar | 0,3378 | 6 | 0 |

Saydamlık, örnekleme ve kenar yumuşatması bazı piksellerde küçük renk farkları doğurur. Farklı tarayıcılar yazıyı ve renkleri farklı yuvarlayabilir. Canlı oyun henüz bu görselleri kullanmıyor.

## Testi tekrarlama

Depo kökünden, Playwright ve Chromium kurulu halde çalıştır. Gerekirse CHROMIUM ortam değişkeniyle tarayıcının yolunu ver. İlk komut tüm ekranları, yerleşimleri, dinamik metinleri, karışık kart seçimini, dokunma alanlarını, parça aramasını ve beş tarayıcı boyutunu kontrol eder. İkinci komut için orijinal Germ-Gang-Mobil.zip içindeki 01–07 klasörlerinin bulunduğu dizini ver.

~~~sh
node docs/inceleme/germ-gang-mobil/kontrol.cjs
node docs/inceleme/germ-gang-mobil/kontrol.cjs /path/to/extracted/Germ-Gang-Mobil
~~~
