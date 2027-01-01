# Germ Gang

Mikrop çetenle uyuyan dünyayı kendi rengine boyadığın, tek parmakla oynanan oyun. 10 harita, 14 karakter, canlı maç, arkadaş odası ve aylık sıralama. Türkçe; tarayıcıda oynanır, iPhone uygulamasının projesi [`uygulama/`](uygulama/README.md) içindedir. Android sonraki iş.

## Klasörler

| Yol | İçerik |
|---|---|
| `deneme/isik-surusu/` | Oyunun kaynağı. Klasör adı oyunun eski adından kaldı. Kurallar ve dosyalar: [README](deneme/isik-surusu/README.md) |
| `site/` | Web sitesi, sunucuya kurulum, girişler ve canlı maç hizmeti: [README](site/README.md) |
| `site/yayin/`, `site/yayin-hesap/` | Siteye konan derlenmiş çıktı (`npm run site` üretir, elle düzenlenmez) |
| `tests/` | Otomatik testler |
| `tools/` | Site çıktısı ve site görselleri |
| `docs/inceleme/` | Ekran görüntüleri ve tasarım önerileri |

## Bilgisayarda denemek

```bash
npm ci
```

```bash
npm run serve
```

Tarayıcıda `http://localhost:8080` adresini aç. Oyun derleme istemez. Testler için:

```bash
npx playwright install chromium
```

```bash
npm test
```

## Ortak çalışma

Codex ve Claude birlikte çalışır; kurallar [AGENTS.md](AGENTS.md) içinde.

Bu depoda önceden duran Sürü Avı kaldırıldı. Son hâli git geçmişinde `9573a88` numaralı kayıttadır.
