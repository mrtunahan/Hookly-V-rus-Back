# Germ Gang sitesi

Oyunu, gizlilik ve destek sayfalarıyla birlikte web sunucusuna konacak hâle getirir. Oyunun kaynağı `deneme/isik-surusu/`, sayfaların metni ve görünümü bu klasördedir.

## Sunucuya kurmak

Sunucuda, depo GitHub'dan çekildikten sonra:

```bash
git clone --depth 1 https://github.com/mrtunahan/Hookly-V-rus-Back.git germ-gang
cd germ-gang
sudo bash site/kur.sh germgang.ornek.com destek@ornek.com
```

Sonraki güncellemelerde:

```bash
git pull && sudo bash site/kur.sh
```

`kur.sh` dosyaları `/var/www/germ-gang` klasörüne koyar, nginx ya da Apache için ayrı bir site ayarı yazar ve Let's Encrypt sertifikası alır (Let's Encrypt'in kullanım şartları kabul edilmiş olur). Adres ve destek e-postası sunucuda `/etc/germ-gang.ayar` içinde kalır. Bir önceki sürüm `/var/www/germ-gang.eski` klasöründedir. Canlı maç hizmeti de kendiliğinden kurulur (aşağıda). Başka sitelere dokunmaz; yönetim paneli, Docker ya da başka bir web sunucusu görürse hiçbir şeyi değiştirmeden durur.

## Google ve Apple ile girişi açmak

İsteğe bağlıdır. Açılmadıkça oyunda girişle ilgili hiçbir şey görünmez, sunucuya kayıt gelmez. Site https ile açıldıktan sonra sunucuda:

```bash
sudo bash site/hesap.sh
```

Betik yayıncının adını, sunucunun ülkesini ve anahtarları sorar. Anahtarları Google'a ve Apple'a sorup doğrular, kayıt hizmetini kurar, gizlilik sayfasını ve hesap silme sayfasını siteye koyar. Bir değeri değiştirmek ya da sonradan Apple'ı eklemek için yeniden çalıştırılır, boş bırakılan soruda eski değer kalır. Sonraki `kur.sh` güncellemeleri hizmeti de yeniler; yeni hizmet açılmazsa eskisine döner ve siteye dokunmaz.

**Google** (ücretsiz), [console.cloud.google.com](https://console.cloud.google.com):

1. Germ Gang için ayrı bir proje aç.
2. "Google Auth Platform" bölümünde uygulamanın adını, destek e-postasını yaz, kitle olarak "External" seç. Kapsam (scope) ekleme, logo yükleme.
3. "Clients" bölümünde "Web application" türünde bir istemci oluştur. "Authorized redirect URIs" alanına betiğin gösterdiği adresi yaz: `https://<adres>/api/donus/google`
4. Client ID ile Client secret'ı `hesap.sh` sorduğunda ver.
5. "Audience" bölümünde "Publish app" de. Deneme (Testing) hâlinde yalnızca elle eklenen en çok 100 kişi girebilir.

**Apple** (ücretli Apple Developer hesabı ister, sonradan eklenebilir), "Certificates, Identifiers & Profiles":

1. Bir App ID aç, "Sign in with Apple"ı işaretle.
2. Bir Services ID aç, "Sign in with Apple"ı yapılandır: App ID'yi seç, alan adını ve `https://<adres>/api/donus/apple` dönüş adresini yaz.
3. "Keys" bölümünde "Sign in with Apple" için bir anahtar aç, `.p8` dosyasını indir (bir kez iner).
4. Services ID, Team ID, Key ID ve dosyanın içini `hesap.sh` sorduğunda ver.

Anahtarlar yalnızca sunucuda `/etc/germ-gang-hesap.json` içinde durur. Repoya, PR'a ya da sohbete yazılmaz.

**Ne saklanır:** Google'dan ya da Apple'dan ad, e-posta ve fotoğraf istenmez. Hesap, gelen numaradan üretilmiş bir koddur; yanında oyundaki ilerleme, oyuncu adı, resmi ve virüsü, sıralamaya katıldıysa takma adı ile bu ve geçen ayki kupası, açıldığı gün, son kaydın saati ve cihazların son giriş günü durur. Hesapların yeri `/var/lib/germ-gang`, her gün bir kopya alınır ve yedi gün kalır. Silinen hesap kopyalardan da hemen silinir.

**Yedek:** İki yer birlikte saklanır. `/etc/germ-gang-hesap.json` içindeki `anahtar` kaybolursa hesap dosyalarının kime ait olduğu bir daha bulunamaz.

```bash
sudo tar czf germ-gang-yedek.tar.gz /etc/germ-gang-hesap.json /var/lib/germ-gang
```

Yedek dosyası gizlidir. Silinen hesaplar eski yedekte durmaya devam edeceği için yedekleri uzun tutma; gizlilik metni silinen hesabın hemen gittiğini söyler.

Hizmetin durumu ve son satırları (içinde kişisel bilgi yoktur):

```bash
sudo systemctl status germ-gang
```

## Canlı maç

`kur.sh` gerçek oyuncuların aynı anda oynadığı maçların hizmetini de kurar ve günceller; anahtar ya da hesap istemez. Hizmet ayrıdır (`germ-gang-canli`), kendi kısıtlı kullanıcısıyla çalışır, hesapların klasörünü göremez, diske hiçbir şey yazmaz. Web sunucusu `/canli/` isteklerini ona geçirir. Yalnızca dosyaları değişince yeniden başlar; süren maçlar o zaman kesilir, oyunculara söylenir. Oyunla hizmet arasındaki dil değiştiğinde (`tel.js`, `SURUM`) açık kalmış eski sayfalardan sayfayı yenilemeleri istenir.

Hizmet açılmazsa site durmaz: oyunda canlı maç görünmez, betik nedenini yazar. İstenirse kapatılır, seçim sonraki güncellemelerde de hatırlanır:

```bash
sudo CANLI=0 bash site/kur.sh
```

Yeniden açmak için:

```bash
sudo CANLI=1 bash site/kur.sh
```

Aynı anda en çok 40 oda ve 400 kişi alır (`canli.js`, `ODA`, `KISI`). Durumu:

```bash
sudo systemctl status germ-gang-canli
```

## Reklamlar

Oyunun dört reklam yeri (can, iki kat iksir, günün hediyesi, turlar arası) Google'ın web oyunu reklamlarına bağlanır: AdSense, H5 Games Ads. Açılmadıkça Google'dan hiçbir şey yüklenmez; ödüllü yerlerde 5 saniyelik örnek pencere çıkar, turlar arasında reklam olmaz.

```bash
sudo bash site/reklam.sh
```

Betik aşamayı ve yayıncı numarasını sorar. Numara (`pub-…`) gizli değildir, her reklamlı sitenin kaynağında görünür. Seçim `/etc/germ-gang.ayar` içinde kalır, sonraki `kur.sh` güncellemelerinde hatırlanır.

| Aşama | Ne olur |
|---|---|
| Başvuru | `ads.txt` ve ana sayfadaki numara yerine konur. Oyun değişmez |
| Deneme | Google'ın deneme reklamları çıkar, para kazandırmaz. Ziyaret eden herkes görür |
| Açık | Gerçek reklamlar |
| Kapalı | Hepsi kalkar |

Gizlilik ve destek sayfalarındaki reklam metni (tr, en) Deneme ve Açık aşamalarında kendiliğinden yerine geçer, kapanınca eskisi döner.

**Google'da yapılacaklar:**

1. [AdSense](https://adsense.google.com) hesabı aç, siteyi ekle. AdSense alt alan adını ayrı site olarak almayabilir; o zaman ana alan adı eklenir, onayı da o alır. `reklam.sh`'in yazdığı `ads.txt` satırı ana alan adının kökünde de durmalıdır (`kur.sh` başka sitelere dokunmaz).
2. Numarayı `reklam.sh` ile **Başvuru** aşamasında siteye koy.
3. Site onaylanınca H5 Games Ads için ayrıca başvur. Onay kesin değildir.
4. "Gizlilik ve mesajlaşma" bölümünde Avrupa izin mesajını yayınla. Kişiselleştirilmemiş reklam da çerez kullandığı için gerekir; `reklam.sh` bunu sormadan reklam açmaz.
5. "Otomatik reklamlar"ı bu site için kapalı tut. Açık kalırsa Google oyunun üstüne kendi seçtiği yerlerde de reklam koyar.
6. **Deneme** ile dene, sonra **Açık**'ı seç. Kendi gerçek reklamlarına tıklama.

Reklamlar çocuklara yönelik olarak işaretlenir (`data-tag-for-age-treatment="1"`) ve kişiselleştirilmemiş istenir. Google'ın bu işaretle ödüllü reklam verip vermediği gerçek hesapla denenmedi. Türkiye'deki oyunculardan reklam çerezi için ayrıca izin alan bir pencere henüz yoktur; gerçek reklamlar açılmadan önce bir hukukçuya sorulmalıdır.

## Aylık sıralama

Hesap hizmetinin parçasıdır, giriş açılınca çalışır. Oyuncu kendi isteğiyle katılır, takma adla görünür. Kupayı telefon saydığı için sunucu oynayarak ulaşılamayacak artışı saymaz: dakikada en çok 12, günde en çok 1500 kupa. Bunun altında kalan hile elle ayıklanır. İlk otuza bakmak:

```bash
sudo bash site/sira.sh
```

Üçüncü sıradakini çıkarmak:

```bash
sudo bash site/sira.sh cikar 3
```

Çıkarılanlardan birincisini geri almak:

```bash
sudo bash site/sira.sh geri 1
```

Oyuncu çıkarıldığını sayfasında görür ve desteğe yazabilir. Kim olduğu sunucuda da bilinmez.

## Derlemek

```bash
node tools/site.js          # site/yayin ve site/yayin-hesap: repoda durur, sunucu bunları kullanır
node tools/site.js --dolu   # site/dolu: adres ve e-posta dolu, elle yüklenen yerler için (cPanel, Cloudflare Pages)
```

Kod dosyaları gibi resim ve film adresleri de sürüm taşır (`resim/liderler.webp?v=…`, `tools/site.js` yazar). Tarayıcılar resmi bir gün saklar; sürüm olmasa güncellemeden sonra eski resim yeni kodla birlikte görünür ve yüzler kayar.

`site/yayin/` ve `site/yayin-hesap/` **derlenmiş çıktıdır**: elle düzenleme. İkincisi, girişi açık bir sunucuda birincinin üstüne konan sayfalardır. Oyun ya da sayfalar değişince ilk komutu çalıştır ve çıktıyı da commit et; `tests/site.test.js` eski kalırsa uyarır.

Destek e-postası sitede herkese açıktır ama repoya yazılmaz. `--dolu` onu `site/ayar.yerel.json` dosyasından (git yok sayar) ya da `SITE_ILETISIM` ve `SITE_ADRES` değişkenlerinden alır. `ayar.json` içindeki `yayinci`, gizlilik sayfasında görünecek addır, boşsa o cümle çıkmaz. `tarih` "Son güncelleme" günüdür, metin değişince yenilenir; `reklamTarih` reklamlı metnin günüdür.

## Sayfalar

| Adres | İçinde |
|---|---|
| `/` | Oyun. Ayarlar penceresinde Gizlilik ve Destek bağlantıları yalnızca sitede görünür |
| `/gizlilik/`, `/destek/` | Türkçe |
| `/privacy/`, `/support/` | İngilizce. App Store ve Google Play'in istediği adresler |
| `/hesap-sil/`, `/delete-account/` | Oyunu açmadan hesap silme. Yalnızca girişi açık sitede vardır; Google Play de böyle bir adres ister |
| `404.html` | Bulunamayan sayfa |

![Sayfalar](../docs/inceleme/isik-surusu/arayuz/site-sayfalari.webp)

## Dosyalar

| Dosya | İçinde |
|---|---|
| `sayfalar.js` | Sayfaların metni |
| `site.css` | Sayfaların görünümü (oyunun kendisi `deneme/isik-surusu/` içindeki stilleri kullanır) |
| `kur.sh` | Sunucuda kurar ve günceller |
| `hesap.sh` | Google ve Apple ile girişi açar |
| `sunucu/sunucu.js` | Kayıt hizmeti. Yalnızca Node, paket yok; web sunucusu `/api/` isteklerini ona geçirir. Arkadaş listesi de buradadır. Denetimi `tests/hesap.test.js`, `tests/arkadas.test.js`, ekranları `tests/dostlar.test.js` |
| `sunucu/canli.js`, `sunucu/canli.sh` | Canlı maç hizmeti ve onu kuran parça. Kuralları oyunun kendi `veri.js`, `dunya.js`, `tel.js` dosyalarıdır. Denetimi `tests/canli.test.js` |
| `sira.sh`, `sunucu/sira.js` | Aylık sıralamaya bakmak, birini çıkarmak. Sıralamanın denetimi `tests/siralama.test.js` |
| `sunucu/hizmet.sh`, `sunucu/ayar.js` | Hizmeti kuran parçalar (`/opt/germ-gang`, `germ-gang.service`), anahtar dosyası |
| `hesap-baglan.js`, `canli-baglan.js` | Sitedeki oyunu hesap hizmetine ve canlı maça bağlar |
| `reklam.sh`, `sunucu/reklam.sh`, `reklam-baglan.js` | Reklamları açan betik, sayfalara yazan parça ve oyunu Google'ın reklamlarına bağlayan köprü. Denetimi `tests/reklam.test.js` |
| `hesap-sil.js` | Hesap silme sayfası |
| `htaccess.txt`, `_headers` | Sunucu ayarları: ilki Apache/cPanel, ikincisi Cloudflare Pages ve Netlify için |
| `simge-*.png`, `paylasim.jpg` | Uygulama simgeleri ve paylaşılan bağlantının resmi. Logo ya da karakterler değişirse `node tools/site-resim.js` yeniden çizer |

**Gizlilik metni oyunla aynı kalmalı.** Girişi kapalı sitede oyun, canlı maç oynanmadıkça dışarıya hiçbir şey göndermez; metin bunu ve canlı maçta gönderilenleri söyler. Girişi açık sitede hesapta duranları tek tek yazan ikinci metin çıkar. Hizmetin sakladığı bir şey değişirse o metin de değişir. Reklamlı ve reklamsız cümleler sayfada birlikte durur (`r(…, …)`), kullanılmayanı `sunucu/reklam.sh` çıkarır. Ödeme, istatistik ya da başka bir hizmet bağlanmadan önce `sayfalar.js` içindeki iki gizlilik metni değişir.
