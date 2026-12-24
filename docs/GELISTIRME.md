# Geliştirme

## Kaynak: `src/`

Oyun ayrı dosyalardan oluşur; görünüm ile oyun mantığı ayrı tutulur ki iki kişi (ya da iki ajan) aynı anda çakışmadan çalışabilsin.

| Dosya | İçerik | Kim dokunur |
|---|---|---|
| `src/index.html` | Ekranların iskeleti (menü, HUD, seviye kartları, duraklatma, sonuç, dükkân) | Görünüm |
| `src/style.css` | Bütün ekranların görünümü: renkler, yazı, butonlar, kartlar, animasyonlar | Görünüm |
| `src/screens.js` | Ayarlar ve Mağaza ekranları, menünün üst çubuğu (ayarlar düğmesi, elmas) | Görünüm |
| `src/game.js` | Oyun: arena, yaratıklar, silahlar, güçler, tuzaklar, boss, menü mantığı, kanvas çizimi | Oyun mantığı |
| `src/config.js` | Oyunun adı ve hesap kimlikleri (mağaza, AdMob, RevenueCat, sunucu); boş olan servis kapalı | Proje sahibi / Claude |
| `src/app.js` | Servisler (`window.App`): kayıt, dil, ayarlar, cüzdan, kaptanlar, reklam, satın alma, sayaç, hata raporu, sürüm kontrolü, bulut yedek, geri tuşu | Oyun mantığı |
| `src/i18n.js` | 6 dilde metinler (`SURV_I18N[dil].ui`, silah/güç/tuzak adları) | İkisi de (yeni metin = 6 dil) |
| `src/data.js` | Harita, kaptan ve boss adları (6 dil), kaptan fiyatları | Nadiren |
| `src/art/pack-*.webp`, `src/maps/pack-*.webp` | Yaratık + kaptan paketleri (ilk 10 harita `art/`, diğer 15'i `maps/`) | Görsel |
| `src/fonts/` | Fredoka yazı tipi (SIL OFL) | Nadiren |

Yükleme sırası: `config.js` → `data.js` → `i18n.js` → `app.js` → `screens.js` → `game.js` (`index.html` sonunda).

### Görseller
- **Harita kartları:** `src/maps/card-<harita>.webp` (menüdeki şerit).
- **Yaratık/kaptan paketleri:** 6×4 ızgara, 192 px hücre: 21 yaratık + boss (21. hücre), altında 5 kaptan portresi (230×250). Paket düzeni değişirse `game.js` → `prepMap` / `capUrls` de değişmeli.
- **Zemin, kayalar, tuzaklar, sunaklar, efektler:** `game.js` içinde kodla çizilir (`groundTile`, `rockSprite`, `poolSprite`, `MAPS[].ground/rock/vein/pool`).

### Kayıt anahtarları
Hepsi `sekme-` ile başlar (bulut yedek yalnızca bunları taşır). Ortak: `sekme-coins`, `sekme-gems`, `sekme-fishers`, `sekme-noads`, `sekme-lang`, `sekme-set`, `sekme-sound`, `sekme-runs`. Oyuna özel: `sekme-sv-ups`, `sekme-sv-done`, `sekme-sv-best-<harita>`, `sekme-sv-map`, `sekme-sv-cap`. **Bu anahtarların adı değişmez** (oyuncuların kayıtları bunlarda).

## Komutlar

```bash
npm ci
```

```bash
npm run build
```

`src/` → `www/` ve `play/` (her şey olduğu gibi kopyalanır; `*.md` ve `*-review` klasörleri hariç). Her değişiklikten sonra çalıştır ve `www/`, `play/` değişikliklerini de commit et (GitHub testleri bunu denetler).

```bash
npm test
```

`tests/app.test.js`: menü, cüzdan, kaptan, dükkân, ayarlar, mağaza, bir tur, reklamlar, geri tuşu, 6 dil.

```bash
npm run shots -- tr en ar
```

Her ekranın telefon boyutunda ekran görüntüsü: `tests/out/shots/<dil>-<ekran>.png` (menu, upgrade, settings, store, game, levelup, pause, over, menu-tablet). Görünüm değişikliğinde önce ve sonra çalıştırıp karşılaştır.

```bash
npm run bot -- 0,2,4
```

Denge botu: seçilen kaptan yuvalarıyla tam turlar oynar ve nasıl bittiğini yazar.

## Hata ayıklama

Adresin sonuna `#debug`: `window.__surv` (`state()`, `start()`, `end(won)`, `levelUp()`, `setT(sn)`, `god()`, `pick(i)`, `speed(n)`), `window.App`. `#debug` canlı sunucuya bağlanmaz. `#all` bütün haritaları açar.
