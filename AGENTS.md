# AGENTS.md — Sürü Avı'nda çalışan yapay zekâ ajanları için kurallar

Bu repoda iki ajan birlikte çalışır: **Codex** ve **Claude**. Bu dosya ikisinin de uyduğu kurallardır (Claude için `CLAUDE.md` buraya yönlendirir). Proje sahibiyle **Türkçe** konuş; kod, yorum ve commit mesajları İngilizce olabilir.

## Proje

Sürü Avı: tek parmakla oynanan, 25 haritalı bir hayatta kalma oyunu (Capacitor ile iOS + Android, ayrıca tarayıcı). Ayrıntı: `README.md`, `docs/GELISTIRME.md`.

- Kaynak `src/` altında. `www/` ve `play/` **derlenmiş çıktıdır**: elle düzenleme, `npm run build` üretir.
- Bu oyun Hookly'den (`mrtunahan/fisherman`) ayrı bir uygulamadır. Hookly'nin repo, kimlik, reklam, satın alma ve sunucu bilgileri burada kullanılmaz.
- Hesap bilgileri (oyunun adı, mağaza kimlikleri, AdMob, RevenueCat, sunucu) yalnızca `src/config.js` içindedir; boş olan servis kapalıdır.

## İş bölümü

| Ajan | Alanı | Dosyalar |
|---|---|---|
| **Codex** | Arayüz ve görsel kalite: menü, HUD, kartlar, butonlar, ayarlar/mağaza ekranları, animasyonlar, ikonlar, yazı düzeni, tablet ve küçük ekran uyumu | `src/style.css`, `src/index.html`, `src/screens.js`, `src/art/`, `src/maps/` |
| **Claude** | Oyun mantığı, denge, servisler (reklam, satın alma, yedek, sürüm), 6 dil, testler, derleme, Android/iOS yayın | `src/game.js`, `src/app.js`, `src/config.js`, `src/data.js`, `tests/`, `tools/`, `android/`, `ios/` |

Ortak: `src/i18n.js` (yeni metin ekleyen 6 dilin hepsini ekler). Başkasının alanındaki bir dosyada küçük bir değişiklik gerekiyorsa yap, ama PR açıklamasında ayrıca belirt. `game.js` içinde kanvasa çizilen görünüm (zemin, kayalar, tuzaklar, efektler, yaratık jetonları) görsel bir iştir: Codex değiştirebilir, ama oyun kurallarına (hız, hasar, süre, spawn) dokunmaz.

## Çalışma akışı

1. `main` dalından yeni bir dal aç: `codex/<konu>` ya da `claude/<konu>`.
2. Değişikliği yap, `npm run build` çalıştır, `www/` ve `play/` değişikliklerini de commit et.
3. `npm test` geçmeli. Önce/sonra görselleri `docs/inceleme/<konu>/` altına koy, `src/` içine değil. Görünüm değiştiyse `npm run shots -- tr en ar` çalıştır ve önce/sonra görüntülerini PR'a koy (ya da hangi ekranların değiştiğini yaz).
4. PR'ı `main` dalına aç ve **birleştirme**; diğer ajan inceler, proje sahibi onaylar. Açıklamada: ne değişti, neden, hangi ekranlar, nasıl denendi. Diğer ajan inceler.
5. Bir PR tek bir konu olsun; büyük yeniden düzenlemeleri (dosya bölme, yeniden adlandırma) ayrı PR yap ve önce sor.

## Kesin kurallar

- **`main` dalına doğrudan commit atma;** her değişiklik PR ile gelir. `android/` ve `ios/` (oluşturulunca) içinde sürüm numarası, imza, paket kimliği değiştirme. `src/config.js` içindeki kimlikleri yalnızca proje sahibi ister ise değiştir.
- **Gizli bilgi yok.** Anahtar, şifre, servis hesabı JSON'u, keystore, `.env`, kişisel bilgi (IBAN, kimlik, adres, e-posta) repoya ya da PR'a girmez. `src/config.js` içindeki AdMob birim kimlikleri ve RevenueCat genel anahtarları gizli değildir.
- **Kayıt anahtarları değişmez:** `sekme-coins`, `sekme-gems`, `sekme-fishers`, `sekme-noads`, `sekme-sv-*` vb. Oyuncuların ilerlemesi bunlarda. Yeni anahtar `sekme-` ile başlar (bulut yedek yalnızca bunları taşır).
- **6 dil:** tr, en, es, pt, de, ar. Görünen her metin `src/i18n.js` üzerinden gelir; sabit Türkçe metin yazma. Arapçada sayfa `dir="rtl"`: yeni düzen RTL'de de doğru görünmeli (`[dir=rtl]` kuralları).
- **Akıcılık:** Hedef, orta seviye telefonda 60 FPS, düşük seviyede 30+. Oyun sırasında DOM'u her karede değiştirme; HUD 0,1 sn'de bir güncellenir. Büyük gölge/blur/filtre efektlerini oyun sırasında görünen öğelere koyma. Yeni görsel dosyalar `.webp` ve gerektiği kadar küçük.
- **Erişilebilirlik:** Dokunma hedefleri en az 40×40 px; düğmelerde `aria-label`; güvenli alan (`env(safe-area-inset-*)`).
- **Telif:** Başka oyunların karakterlerini, adlarını, görsellerini, müziklerini kopyalama. Yazı tipleri ve görseller lisansı belli kaynaklardan.
- **Testler:** Bir testi geçirmek için silme ya da zayıflatma. Davranış bilerek değiştiyse testi güncelle ve PR'da açıkla.

## Faydalı komutlar

```bash
npm ci
npm run build          # src/ → www/ ve play/
npm test               # bütün testler
npm run shots -- tr ar # ekran görüntüleri: tests/out/shots/
npm run bot -- 0,2,4   # denge botu
npm run serve          # http://localhost:8080 (sonuna #debug ekle)
```
