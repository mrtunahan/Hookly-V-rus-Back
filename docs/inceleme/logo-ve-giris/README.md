# Germ Gang: logo ve giriş ekranı önerileri

Bunlar tasarım önerisidir, oyuna henüz bağlanmadı. `deneme/isik-surusu` şimdilik eski logoyla çalışır.

![Üç logo ve uygulama simgesi](1-logo-onerileri.webp)

## Logo

Harfler hazır bir yazı tipi değil, bu ad için çizildi. Üçü de vektör (`logo-*.svg`), her boyutta keskin kalır.

1. **Damla:** Adın kendisi sıvı. İki G mikrop topuzlu, "m" harfinden sızan damla "Gang" yazısına bağlanır. Beyaz gövdenin gölgesi sayfanın renginden gelir (`--golge`, `--yol`); beyaz zeminde logo o rengi alır. Tek satırlık hâli de var.
2. **Ortak G:** "erm" ve "ang" aynı G'yi paylaşır. G, ağzı açık bir mikroptur.
3. **Sekiz sürü:** Sekiz harf, turda yarışan sekiz sürünün renginde.

Uygulama simgesi (`simge-g.svg`) üçüyle de kullanılabilir.

## Giriş ekranı

![Giriş ekranı, dört karakter](2-giris-ekrani.webp)

![Yatay](2-giris-ekrani-yatay.webp)

Tabak ve altı küçük seçim yuvarlağı kalkar; seçim, çetenin kendisidir. Seçilen önde ve büyük durur, öteki beşi arkasındadır. Birine dokununca o öne geçer ve ekran onun rengine döner. Öndekine dokununca gücü açılır. Mod satırı, "Salgını Başlat" ve alt menü aynı kalır.

Oyuna bağlarken: `#vitrin` `.kagit` içinden `.sahne.cete` içine taşınır, düğmelere `data-n="(i - seçilen + 6) % 6"` yazılır, stiller `giris-ekrani.css` dosyasındadır.

![Üç logo aynı ekranda](3-logolar-ekranda.webp)

## Açılış filminin sonu

![Film](4-acilis-filmi.webp)

![Film, yatay](4-acilis-filmi-yatay.webp)
