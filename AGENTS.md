# AGENTS.md — Germ Gang'de çalışan yapay zekâ ajanları için kurallar

Bu repoda iki ajan birlikte çalışır: **Codex** ve **Claude**. Bu dosya ikisinin de uyduğu kurallardır (Claude için `CLAUDE.md` buraya yönlendirir). Proje sahibiyle **Türkçe** konuş; kod, yorum ve commit mesajları İngilizce olabilir.

## Proje

Germ Gang: tek parmakla oynanan, dünyayı kendi rengine boyama oyunu. Ayrıntı: `README.md`, `deneme/isik-surusu/README.md`, `site/README.md`.

- Kaynak `deneme/isik-surusu/` altındadır, derleme istemez. `site/yayin/` ve `site/yayin-hesap/` **derlenmiş çıktıdır**: elle düzenleme, `npm run site` üretir.
- Bu oyun Hookly'den (`mrtunahan/fisherman`) ayrı bir uygulamadır. Hookly'nin repo, kimlik, reklam, satın alma ve sunucu bilgileri burada kullanılmaz.
- `uygulama/`: iPhone uygulaması (Capacitor 8). Oyunun ayrı bir kopyası yoktur: `tools/uygulama.js`, `deneme/isik-surusu`'ndan `uygulama/www`'yi yazar (git dışı); uygulamaya özel her şey `uygulama/baglan.js` ve `uygulama/ios/App/App/Uygulama.swift` içindedir. Komutlar: `uygulama/README.md`. Android projesi henüz yoktur.
- Reklam ve mağaza kimlikleri `deneme/isik-surusu/kopru.js` içine, AdMob uygulama kimliği `uygulama/ios/App/App/Info.plist` içine yazılır; boş olan servis kapalıdır. `@capacitor-community/admob` 8.2.1'de kalır: 8.3 ve sonrası gizli Apple arayüzü kullanan bir parça getirir. Unity Ads AdMob'un içinden teklif verir; eklentisi Xcode projesindedir (`uygulama/README.md`).
- Canlı maçta oyunla hizmet arasındaki dil (`tel.js`) değişirse `SURUM` artar.

## İş bölümü

**Codex** arayüz ve görsel kaliteye, **Claude** oyun mantığı, denge, sunucu, girişler, testler ve yayına bakar. Başkasının alanında küçük bir değişiklik gerekiyorsa yap, ama PR açıklamasında ayrıca belirt. Görsel bir iş oyunun kurallarını (hız, süre, güç) değiştirmez.

## Çalışma akışı

1. `main` dalından yeni bir dal aç: `codex/<konu>` ya da `claude/<konu>`.
2. Değişikliği yap. `deneme/isik-surusu/` ya da `site/` değiştiyse `npm run site` çalıştır ve çıktısını da commit et.
3. `npm test` geçmeli. Görünüm değiştiyse görselleri `docs/inceleme/<konu>/` altına koy.
4. PR'ı `main` dalına aç ve **birleştirme**; diğer ajan inceler, proje sahibi onaylar. Açıklamada: ne değişti, neden, hangi ekranlar, nasıl denendi.
5. Bir PR tek bir konu olsun; büyük yeniden düzenlemeleri (dosya bölme, yeniden adlandırma) ayrı PR yap ve önce sor.

## Kesin kurallar

- **`main` dalına doğrudan commit atma;** her değişiklik PR ile gelir.
- **Gizli bilgi yok.** Anahtar, şifre, `.p8`, servis hesabı JSON'u, keystore, `.env`, kişisel bilgi (IBAN, kimlik, adres, e-posta) repoya ya da PR'a girmez. Giriş anahtarları yalnızca sunucuda durur (`site/hesap.sh` sorar). AdMob birim kimlikleri ve RevenueCat genel anahtarları gizli değildir.
- **Kayıt anahtarları değişmez:** Telefondaki ilerleme `isik-` ile başlayan anahtarlardadır. Adları değişmez, eski kayıtlar çalışmaya devam eder. Yeni anahtar da `isik-` ile başlar.
- **Dil:** Oyun şimdilik yalnızca Türkçedir. Gizlilik ve destek sayfaları Türkçe ve İngilizcedir. Türkçe harfler hiçbir yazıda bozulmamalı.
- **Güç satılmaz:** İksirle ya da parayla alınan hiçbir şey turda güç vermez. Haritalar ücretsizdir, giriş zorunlu değildir.
- **Akıcılık:** Hedef, orta seviye telefonda 60 FPS, düşük seviyede 30+. Oyun sırasında DOM'u her karede değiştirme; HUD 0,1 sn'de bir güncellenir. Büyük gölge/blur/filtre efektlerini oyun sırasında görünen öğelere koyma. Yeni görsel dosyalar `.webp` ve gerektiği kadar küçük.
- **Erişilebilirlik:** Dokunma hedefleri en az 40×40 px; düğmelerde `aria-label`; güvenli alan (`env(safe-area-inset-*)`).
- **Telif:** Başka oyunların karakterlerini, adlarını, görsellerini, müziklerini kopyalama. Yazı tipleri ve görseller lisansı belli kaynaklardan.
- **Testler:** Bir testi geçirmek için silme ya da zayıflatma. Davranış bilerek değiştiyse testi güncelle ve PR'da açıkla.

## Faydalı komutlar

```bash
npm ci
npm run site           # oyun ve sayfalar → site/yayin/ ve site/yayin-hesap/
npm test               # bütün testler
npm run serve          # http://localhost:8080 (sonuna #debug ekle)
```
