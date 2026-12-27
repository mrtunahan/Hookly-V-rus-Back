// site/yayin and site/yayin-hesap are what the server gets from GitHub. They have to be what node tools/site.js makes of the game and the pages as they are now.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), ROOT = path.join(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'site-')); let bad = 0;
execFileSync(process.execPath, [path.join(ROOT, 'tools/site.js')], { env:{ ...process.env, SITE_CIKTI:path.join(TMP, 'yayin') } });
const list = d => fs.readdirSync(d, { recursive:true }).map(String).filter(f => fs.statSync(path.join(d, f)).isFile()).sort(), text = f => fs.readFileSync(path.join(ROOT, 'site', f), 'utf8'), ok = (n, c) => { console.log(c ? 'ok' : 'FAIL', n); if (!c) bad++; };
for (const n of ['yayin', 'yayin-hesap']){ const have = path.join(ROOT, 'site', n), made = path.join(TMP, n), a = list(have), b = list(made), off = [...new Set([...a, ...b])].filter(f => !a.includes(f) || !b.includes(f) || !fs.readFileSync(path.join(have, f)).equals(fs.readFileSync(path.join(made, f)))); if (off.length){ console.log(`FAIL site/${n} eski: node tools/site.js çalıştır (${off.length} dosya farklı: ${off.slice(0, 5).join(', ')})`); bad++; } else console.log(`ok site/${n} güncel (${a.length} dosya)`); }
fs.rmSync(TMP, { recursive:true });
// what the pages say fits what the site does: without the server no way to sign in, and the page about privacy speaks of accounts only where there are some
ok('girişsiz sitede giriş kapalı', /<html [^>]*data-hesap="">/.test(text('yayin/index.html')) && !fs.existsSync(path.join(ROOT, 'site/yayin/hesap-sil'))); ok('gizlilik metni siteye uyuyor', /yalnızca kendi cihazında durur/.test(text('yayin/gizlilik/index.html')) && !/hesap-sil/.test(text('yayin/gizlilik/index.html')) && /Hesabına girersen/.test(text('yayin-hesap/gizlilik/index.html')) && /If you sign in/.test(text('yayin-hesap/privacy/index.html')));
process.exit(bad ? 1 : 0);
