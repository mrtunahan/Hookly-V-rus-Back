# Sürü Avı

Tek parmakla kaptanını yönettiğin, yaratık sürülerine karşı 5 dakika hayatta kalıp haritanın boss'unu devirdiğin bir hayatta kalma oyunu. 25 harita, haritaya özgü yaratıklar ve tuzaklar, 6 dil (tr, en, es, pt, de, ar). Hedef: iOS ve Android uygulaması (Capacitor); tarayıcıda `play/` klasöründen oynanır.

> **Durum:** Geliştirme aşamasında, henüz mağazada değil. Oyunun adı geçici. Hookly'den (`mrtunahan/fisherman`) ayrılmış, ayrı bir uygulama.

## Nasıl oynanır

- **Hareket:** Parmağını ekranda kaydırırsın, kaptan o yöne yürür. Silahlar kendiliğinden ateş eder.
- **Tur:** 5 dakika. Yaratıklar giderek kalabalıklaşır; her 30 sn'de çember dalgası, her 45 sn'de sandık düşüren elit, sonunda boss. Boss'u yenince sonraki harita açılır.
- **Seviye:** Yaratıklar inci düşürür; seviye atlayınca üç güçten birini seçersin. 6 silah (en çok 4'ü aynı anda), 6 pasif güç.
- **Arena:** Sınırlı alan, sol üstte mini harita. Kayalar, haritaya özgü tuzaklar, gökten düşen saldırılar, güç sunakları.
- **Kaptanlar:** Her haritada 5 kaptan, her biri farklı silahla başlar; altınla açılır.
- **Kalıcı ilerleme:** Altın turlar arasında birikir; Geliştir ekranında 8 kalıcı yükseltme.

## Hesaplar ve servisler

Oyunun adı, mağaza kimlikleri, AdMob reklam birimleri, RevenueCat anahtarları ve sunucu adresi yalnızca [`src/config.js`](src/config.js) içinde. **Boş olan servis kapalıdır.** Şu an hepsi boş: oyun reklamsız, satın almasız ve sunucusuz çalışır (istatistik, bulut yedek, güncelleme uyarısı kapalı). Kendi hesapları açılınca bu dosya doldurulur.

Hazır olan ama hesap bekleyen özellikler: iki tur arasında ara reklam (ilk gün ve ilk 3 oyunda yok, en çok 3 dakikada bir), ödüllü reklamla canlanma ve altını 2 katına çıkarma, elmas paketleri, reklamları kaldırma, başlangıç paketi, satın alımları geri yükleme, elmas → altın.

## Bilgisayarda denemek

```bash
npm ci
```

```bash
npx playwright install chromium
```

```bash
npm run build
```

```bash
npm run serve
```

Tarayıcıda `http://localhost:8080` adresini aç. Sonuna `#debug` eklersen testlerin kullandığı yardımcılar açılır. `?lang=de` gibi bir ekle dil seçilir.

## Klasörler

| Yol | İçerik |
|---|---|
| `src/` | Oyunun kaynağı (ayrıntı: [docs/GELISTIRME.md](docs/GELISTIRME.md)) |
| `src/maps/`, `src/art/` | Harita kartları ve yaratık/kaptan paketleri |
| `www/` | Uygulamaya girecek derlenmiş sayfa (`npm run build` üretir, elle düzenlenmez) |
| `play/` | Tarayıcı sürümü (aynı sayfa) |
| `tests/` | Otomatik testler (Playwright) |
| `tools/` | Derleme, ekran görüntüsü, denge botu |

| `android/`, `ios/` | Capacitor projeleri. Paket kimliği `com.mrtunahan.suruavi` (değiştirilemez). |

**Telefonda denemek (Android):** her `main` gönderiminde GitHub Actions "Test APK" iş akışı bir deneme APK'sı üretir; çalışmanın sayfasındaki *Artifacts* bölümünden `suru-avi-test-apk` indirilir. Simge ve açılış ekranı henüz Capacitor'ın varsayılanları. AdMob için şimdilik Google'ın örnek uygulama kimliği kullanılıyor (`AndroidManifest.xml`, `Info.plist`); yayından önce oyunun kendi kimliğiyle değiştirilmeli.

## Ortak çalışma

Codex ve Claude birlikte çalışır; kurallar ve iş bölümü [AGENTS.md](AGENTS.md) içinde.
