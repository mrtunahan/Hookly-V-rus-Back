# Germ Gang

Mikroplar minyatür bir dünyada gezerken her takım yüzeye kendi rengini bırakır. [Ekran görüntüleri ve görsel inceleme](../../docs/inceleme/germ-gang/README.md) · [Önceki prototip](../isik-surusu/)

Bu dizin bağımsız bir **görsel prototip**. 3B sahne, dokunma, kamera, menüler ve efektler tarayıcıda çalışır. Maçtaki rakipler, puanlar, gelişim teklifleri ve olay zamanları örnek veridir. Ana uygulamanın derlemesi bu klasörü kullanmaz. Kalıcı kayıt, reklam, satın alma veya sunucu bağlantısı yoktur.

## Açılış ve kontroller

Depo kökünden çalıştırın. Güncel, WebGL 2 destekli bir tarayıcıda [localhost:3000](http://localhost:3000/) adresini açın. Modüller, yazı tipleri ve küçük resimlerin hepsi yereldir.

```sh
python3 -m http.server 3000 --directory deneme/germ-gang
```

- Harita adına dokununca 15 sahne açılır. Portreler lideri değiştirir. Seçtiğiniz lider oyuncunun takım rengi olan sarıya bürünür.
- **Başla** ile sahneye girin. Sürükleme veya yön tuşlarıyla gezinin. **Böl** (`E`) ve lider gücü (boşluk) ayrı efektleri gösterir. Hız, kalkan ve çoğalma simgelerine dokunun veya üzerlerinden geçin.
- **Mola** menüsüyle harita olayını (`T`), evrim seçimini (`V`) veya tur sonunu (`R`) beklemeden açabilirsiniz. Her seçimde yeni üçlü gelir. Dört üçlüde 12 kartı görürsünüz.
- Ana menüde **Ayarlar → Yük testi** aynı anda 8 lider ve 1.000 yavruyu klavye üzerinde gösterir. Ses, dil ve grafik kalitesi de ayarlardadır.

| Örnek adres sonu | Başlangıç görünümü |
| --- | --- |
| `?screen=arena&map=pizza&leader=1` | Dev Pizza ve Diken |
| `?screen=map` | Harita galerisi |
| `?screen=evolve&map=bath&lang=ar` | Sağdan sola evrim ekranı |
| `?screen=end&map=cake&lang=en` | Sonuç tablosu |
| `?screen=stress` | Yük testi |
| `?screen=arena&still&debug` | Elle ilerletilen sahne. Konsolda `germGang.action('event')` ve `germGang.draw(0.8, true)` |

## Claude için bağlantı noktaları

1. [app.js](app.js) içindeki `reset`, `draw`, `action`, `hud` ve `overlay` arayüzü yönetir. [demo.js](demo.js) içindeki `preview` örnek veriyi üretir. Gerçek maçta onun yerine kontrol girdilerini ve dünya adımını bağlayın. Menüde örnek sahne kalabilir.
2. [view.js](view.js) sahneyi çizer. Bir kez `createView`, her tur başında bir kez `setMap`, sonra her karede `frame` çağırın. `setMap` aynı haritada da boyayı ve efektleri temizler. Boyut değişikliğinde `resize`, ekran kapanırken `dispose` kullanın.
3. [bridge.js](bridge.js) eski [dunya.js](../isik-surusu/dunya.js) dünyasından çizim verisi üretir. Dünya üzerinde adım atmaz, kayıt veya kural değiştirmez. Yalnızca gelen boya ve olayları görünüme uygular. Aynı tamponu tekrar vermeyin. Eski dünyada olay ve boya üretimi için `shown` pozitif olmalı.
4. [maps.js](maps.js) görsel sahne tanımlarını ve `view.board.landmarks` dekor konumlarını taşır. Zemin yarıçapı 1.500 birimdir. Dünya `(x, y)` koordinatı sahnede `(x, yükseklik, y)` olur. Her dekorun engel olması gerekmez. Fiziksel sınırı, engelleri, hedefleri, doğuş noktalarını ve tehlikelerin sonucunu oyun katmanında tanımlayın. Eski `makeWorld` fonksiyonu `edge` ve `marks` bekler. Görsel tanımı doğrudan ona vermeyin.
5. Takım, güç süresi, evrim teklifi ve sıralama için gerçek dünyayı tek kaynak yapın. `hud` ondalık saniye aralıklarıyla güncellenir. `overlay('evolve')` içindeki örnek kart sırasını `world.offer` ile değiştirin. `evolutions` kartların eski kimliklerini içerir. Geçici tuşları ve doğrudan bonus almayı yayın öncesi kaldırın.

Örnekte `world` mevcut kuralların oluşturduğu dünyadır. `update` çağrısını oyunun kendi döngüsüne yerleştirin.

```js
import { createView } from './view.js';
import { worldBridge } from './bridge.js';

const view = await createView(document.querySelector('#board'));
view.setMap('keyboard');
const snapshot = worldBridge(view);

function update(world, dt, warning, pickups, progress) {
  world.step(dt);
  const frame = snapshot(world, dt, { warning, pickups, progress });
  view.frame(frame);
  // HUD, ses ve diğer tüketiciler de bu kareyi okuduktan sonra temizleyin.
  world.stamps.length = 0;
  world.ev.length = 0;
  return frame;
}
```

`dt`, `time` ve `warning.age` saniyedir. `warning` ya boştur ya da `{ x, y, age }` biçimindedir. [effects.js](effects.js) ilk 1,5 saniye uyarıyı, sonraki 2 saniye olayı gösterir. Hasar, itme ve boya silme kararını oyun verir. `view.stamp(x, y, r, team)` yüzeyi boyar, takım `-1` siler. `view.fx.add(x, y, team, type, life)` tek seferlik efekt üretir. Kamera `{ x, y, span }` ile değiştirilebilir.

`frame.actors` içinde her liderin `id, team, kind, x, y, size, mood, look, hidden, babies` alanları vardır. `babies` için `{x, y, size}` yeterlidir. Renk `team` ile, siluet `kind` ile seçilir. Yüzler `happy, afraid, smug, alert, ready, dizzy, winner, blink` durumlarını destekler. HUD için `shares` yüzdelik değerlerdir. `progress` ve `cooldown` 0–1 aralığındadır. Örnek HUD üç bonusu hız, kalkan, çoğalma sırasında `{x, y, until}` olarak bekler.

| Lider | kind | Eski güç kimliği | Görsel | Statik model |
| --- | --- | --- | --- | --- |
| Pofuduk | 0 | balina | wave | [Puff](models/0-puff.glb) |
| Diken | 1 | kirlangic | dash | [Spike](models/1-spike.glb) |
| Hayalet | 2 | baykus | ghost | [Ghost](models/2-ghost.glb) |
| Zırhlı | 3 | kaplumbaga | beacon | [Shell](models/3-shell.glb) |
| Vantuz | 4 | deniz | pull | [Gloop](models/4-gloop.glb) |
| Mutant | 5 | ejder | ring | [Mutant](models/5-mutant.glb) |

## Görsel kaynaklar ve ölçüm

- [germs.js](germs.js), [props.js](props.js), [art.js](art.js) ve [surfaces.js](surfaces.js) geometri, dokular, mimikler, boya ve ışığı kodla üretir. GLB dosyaları modelleme araçları için tek pozlu kopyalardır. Yüz ayrı bir düzlemdir. Hareket, yüz değişimi ve kenar parıltısı çalışma zamanında üretilir. Oyun GLB dosyalarını indirmez.
- `assets/babies.webp` altı modelin sekiz renkte önce 3B çizilip görüntüye aktarılan 48 küçük sürümünü içerir. Yavrular tek çizim çağrısında çizilir. Statik dekorlar bölgelere ayrılır. Düşük kalite piksel oranını ve grup başına görünen yavru sayısını sınırlar. Yük testi yavru sınırını kaldırır.
- [i18n.js](i18n.js) Türkçe, İngilizce, İspanyolca, Portekizce, Almanca ve Arapça içerir. [icons.js](icons.js) simgeleri çizer. Tıklama sesleri Web Audio ile üretilir.
- Three.js 0.164.1 ve RoundedBoxGeometry [MIT](vendor/THREE-LICENSE.txt), Fredoka [OFL](assets/OFL.txt) lisanslıdır. Three.js modülünün yerel yolu RoundedBoxGeometry içine yazıldı.
- Gerçek cihaz ölçümü bekliyor. Aynı sahneyi düşük ve orta sınıf Android ile bir iPhone üzerinde 10'ar dakika deneyin. Cihazı, ekran oranını, grafik ayarını, ilk ve son dakikalardaki kare sürelerini, ısınmayı ve takılmaları kaydedin. Yazılımsal WebGL ekran görüntüsü testi bu ölçümü karşılamaz.

## Tekrar üretim

Depo kökünden Node ve Playwright ile çalıştırın. `--review` çıktıları `tests/out/germ-gang/` altındadır. `--thumbs` eklenirse harita küçük resimleri güncellenir.

```sh
npm ci
npx playwright install chromium
node deneme/germ-gang/check.cjs --review
node deneme/germ-gang/atlas.cjs
```

GLB'leri yeniden üretmek için yalnızca dışa aktarım sırasında gereken Three.js eklentilerini geçici bir klasöre yükleyin.

```sh
export GG_TOOLS="$(mktemp -d)"
npm install --prefix "$GG_TOOLS" three@0.164.1
node deneme/germ-gang/models.cjs "$GG_TOOLS/node_modules/three"
```
