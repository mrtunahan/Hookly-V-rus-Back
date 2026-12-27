// site/yayin is what the server gets from GitHub. It has to be what node tools/site.js makes of the game and the pages as they are now.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), ROOT = path.join(__dirname, '..'), HAVE = path.join(ROOT, 'site/yayin'), MADE = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'site-')), 'yayin');
execFileSync(process.execPath, [path.join(ROOT, 'tools/site.js')], { env:{ ...process.env, SITE_CIKTI:MADE } });
const list = d => fs.readdirSync(d, { recursive:true }).map(String).filter(f => fs.statSync(path.join(d, f)).isFile()).sort(), a = list(HAVE), b = list(MADE), off = [...new Set([...a, ...b])].filter(f => !a.includes(f) || !b.includes(f) || !fs.readFileSync(path.join(HAVE, f)).equals(fs.readFileSync(path.join(MADE, f))));
fs.rmSync(path.dirname(MADE), { recursive:true });
if (off.length){ console.log(`FAIL site/yayin eski: node tools/site.js çalıştır (${off.length} dosya farklı: ${off.slice(0, 5).join(', ')})`); process.exit(1); } console.log(`ok site/yayin güncel (${a.length} dosya)`);
