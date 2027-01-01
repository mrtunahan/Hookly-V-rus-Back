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
- `ios/App/App/Info.plist`: `GADApplicationIdentifier` (AdMob uygulama kimliği). Boş kalırsa uygulama açılırken kapanır.

## Unity Ads

Unity Ads ayrı bir reklam sistemi değildir: AdMob'un içinde teklif verir, kazanırsa reklamı o çıkar. Oyunun kodu değişmez. Kimlikleri (Game ID, iki Placement ID) repoda değil, AdMob'un uyumlulaştırma gruplarında durur.

- Google'ın Unity eklentisi Xcode projesine paket olarak eklidir: `googleads-mobile-ios-mediation-unity`, tam 4.22.0. Kendi Unity Ads paketini (4.22.0) yanında getirir. `cap sync` buna dokunmaz.
- **Build Settings → Other Linker Flags** içindeki `-ObjC` kalmalı. Yoksa eklenti uygulamaya girmez, Unity hiç teklif vermez.
- `@capacitor-community/admob` yenilenirse Google reklam paketinin sürümü de değişir; eklentinin onunla uyuştuğuna bak.
- `npm run ios` her zaman Google'ın deneme reklamlarını gösterdiği için orada Unity reklamı çıkmaz.
- Uygulamanın reklamları değişirse önce `site/sayfalar.js` içindeki "iPhone uygulamasındaki reklamlar" bölümü yenilenir.

## Parçalar

- `baglan.js`: siteyle bağlantı, giriş, paylaşma, titreşim, ilerlemenin telefondaki ikinci kopyası
- `ios/App/App/Uygulama.swift`: tam ekran oyun ve sistemin giriş penceresi
- `ios/App/App/PrivacyInfo.xcprivacy`: Apple'ın istediği gizlilik bildirimi
- `../tools/uygulama.js`: `www/` klasörünü yazar
- `../tools/site-resim.js`: uygulama simgesini ve açılış resmini çizer
- `../tests/uygulama.test.js`: uygulamayı iPhone olmadan, taklit bir Capacitor ile dener

`ios/App/CapApp-SPM/Package.swift` elle değiştirilmez, `cap sync` yazar. Paket sürümleri sabittir; `@capacitor-community/admob` 8.2.1'de kalır, çünkü 8.3 ve sonrası gizli Apple arayüzü kullanan bir parça getirir.
