# Germ Gang iPhone uygulaması

Oyunun kendisi `deneme/isik-surusu` içindedir; burada yalnızca onu iPhone uygulaması yapan parçalar durur. Uygulama girişi, arkadaşları, sıralamayı ve canlı maçları sitenin sunucusundan alır. Bu yüzden önce site güncel olmalı.

## Gerekenler

- Mac, Xcode 26 ya da yenisi
- Node.js 22 ya da yenisi
- Apple Developer üyeliği

## Derleme

```bash
cd uygulama
npm ci
npm run ios
```

İlk seferde sitenin adresini sorar ve `site/ayar.yerel.json` içine yazar (git dışı). Sonra Xcode açılır:

1. Solda **App**, ortada **Signing & Capabilities**: **Team** seç. Kimlik `com.mrtunahan.germgang` kalır.
2. Üstte iPhone'unu seç, ▶ ile çalıştır.
3. TestFlight için üstte **Any iOS Device (arm64)**, sonra **Product → Archive → Distribute App → App Store Connect**.

Oyun değiştikçe `npm run ios` yeniden çalıştırılır. Aynı sürümden ikinci yüklemede **General → Build** sayısı bir artırılır.

| Komut | Ne yapar |
| --- | --- |
| `npm run ios` | Deneme sürümü: reklamlar her zaman Google'ın deneme reklamlarıdır. TestFlight için de bu. |
| `npm run yayin` | App Store sürümü: gerçek reklamlar. Kimliklerden biri eksikse neyin eksik olduğunu yazıp durur. |

## Kimlikler

Gizli değildir, repoya yazılır:

- `deneme/isik-surusu/kopru.js`: iki reklam birimi (`reklam.ios.ara`, `reklam.ios.odul`) ve RevenueCat'in genel anahtarı (`odeme.ios`)
- `ios/App/App/Info.plist`: `GADApplicationIdentifier` (AdMob uygulama kimliği). Şimdilik Google'ın deneme kimliği; boş kalırsa uygulama açılırken kapanır.

## Parçalar

- `baglan.js`: siteyle bağlantı, giriş, paylaşma, titreşim, ilerlemenin telefondaki ikinci kopyası
- `ios/App/App/Uygulama.swift`: tam ekran oyun ve sistemin giriş penceresi
- `ios/App/App/PrivacyInfo.xcprivacy`: Apple'ın istediği gizlilik bildirimi
- `../tools/uygulama.js`: `www/` klasörünü yazar
- `../tools/site-resim.js`: uygulama simgesini ve açılış resmini çizer
- `../tests/uygulama.test.js`: uygulamayı iPhone olmadan, taklit bir Capacitor ile dener

`ios/App/CapApp-SPM/Package.swift` elle değiştirilmez, `cap sync` yazar. Paket sürümleri sabittir; `@capacitor-community/admob` 8.2.1'de kalır, çünkü 8.3 ve sonrası gizli Apple arayüzü kullanan bir parça getirir.
