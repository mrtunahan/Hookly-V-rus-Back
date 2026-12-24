# Germ Gang (deneme)

Oyunun eski adı Işık Sürüsü. Klasör adı (`isik-surusu`) aynı kaldı. Bir ara aynı adla `deneme/germ-gang` altında duran 3D görsel deneme bu oyun değildi, kaldırıldı.

Sürü Avı'ndan bağımsız, tek başına çalışan bir oynanış denemesi. Derlemeye, mağaza sürümüne ve kayıtlara dokunmaz.

- **Amaç:** 3 dakikada uyuyan dünyanın en büyük kısmını kendi rengine boyamak.
- **Kontrol:** sürükle = uza ve hızlan, bırak = toplan ve 1,5 kat güçlen. Böl = sürünün yarısını fırlat. Büyük düğme = ruhunun gücü. Klavyede ok tuşları/WASD, boşluk (güç), E (böl), 1-2-3 (evrim).
- **5 harita:** Uyanan Çayır (ışık yağmuru), Mercan Derinliği (akıntılar), Kristal Mağara (duvarlar, geçitler), Bulut Adaları (rüzgâr, boşluk), Uyuyan Şehir (hızlı caddeler, kuleler).
- **6 sürü ruhu:** Kırlangıç, Balina, Baykuş, Kaplumbağa, Denizanası, Ejder. Sürü seçilen hayvanın şeklinde uçar, her birinin ayrı gücü vardır.
- **12 evrim:** ışık topladıkça üç karttan biri seçilir. **Anıtlar:** yanında toplanınca uyanır, çevresini boyar ve ışık verir.
- **Rakipler:** 7 sürü, hepsini bilgisayar yönetir; sunucu yoktur.

| Dosya | İçinde |
|---|---|
| `veri.js` | Bütün sayılar, metinler, haritalar, ruhlar, evrimler |
| `dunya.js` | Kurallar ve rakipler (ekrandan habersiz, Node'da da çalışır) |
| `sanat.js` | Bütün çizimler ve zemin dokuları (resim dosyası yok, hepsi kodla çizilir) |
| `cizim.js` | WebGL 2 çizim motoru: ışıktan sürü gövdesi, ışık izi, yönlü ışık ve gölge, parlama, şok dalgası |
| `oyun.js` | Menü, kamera, giriş, ses, döngü |

**Görüntü nasıl çalışır:** Her sürünün beş tonlu bir paleti vardır (`sanat.js`, `TONE`). Resimler renk değil açıklık bilgisi taşır, rengi paletten alır; böylece aynı çizim sekiz sürüde ve uyuyan hâlinde kullanılır. Her resmin yanında yüzey yönü de saklanır, geçen sürünün ışığı bitkiye doğru taraftan vurur. Yavaş telefonda önce çözünürlük, sonra parlama ve iz, en son sürüdeki parça sayısı düşer (`oyun.js`, `adapt`).

Harita, arayüz ve karakter görselleri: `docs/inceleme/isik-surusu/`.

Açmak için klasörü herhangi bir statik sunucuyla sun. `#debug` ile `window.__isik` açılır. Yalnızca Türkçe; oyuna alınırsa 6 dil, kayıt ve ses kuralları (`AGENTS.md`) ayrıca uygulanmalı.
