// The game for the iPhone app: uygulama/www, not in git. Same source as the website (deneme/isik-surusu), with uygulama/baglan.js behind it, which connects sign-in, friends, ranking and live rounds with the website.
//   node tools/uygulama.js           with Google's test ads, for trying out and for TestFlight
//   node tools/uygulama.js --yayin   for the App Store: real ads, and it stops when something of it is still missing
// Afterwards "cap sync ios" copies it into the Xcode project; "npm run ios" in uygulama/ does both. Where the website is does not belong in the repository: it is asked for once and then stands in site/ayar.yerel.json, which git ignores. SITE_ADRES works too.
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), GAME = path.join(ROOT, 'deneme/isik-surusu'), APP = path.join(ROOT, 'uygulama'), OUT = process.env.UYGULAMA_CIKTI || path.join(APP, 'www'), own = path.join(ROOT, 'site/ayar.yerel.json'), store = process.argv.includes('--yayin');
const stop = s => { console.error('\nDURDU: ' + s); process.exit(1); }, SAMPLE = 'ca-app-pub-3940256099942544'; // the publisher number of Google's test ads
const once = (s, a, b) => { if (s.split(a).length !== 2) stop('index.html içinde bir kez beklenen parça yok: ' + a); return s.replace(a, () => b); };
const tidy = s => { let t = String(s || '').trim(); if (t && !/^https?:\/\//.test(t)) t = 'https://' + t; try { const u = new URL(t); return u.protocol === 'https:' && /\.[a-z]{2,}$/.test(u.hostname) ? u.origin + '/' : ''; } catch (e) { return ''; } };

async function where(){ const set = fs.existsSync(own) ? JSON.parse(fs.readFileSync(own, 'utf8')) : {}, known = tidy(process.env.SITE_ADRES || set.adres); if (known) return known; if (!process.stdin.isTTY) stop('Sitenin adresi bilinmiyor. SITE_ADRES ile ver: SITE_ADRES=https://oyun.ornek.com npm run ios');
  const rl = require('readline/promises').createInterface({ input:process.stdin, output:process.stdout }); let a = ''; while (!a) a = tidy(await rl.question('Oyunun sitesinin adresi (örnek: germgang.ornek.com): ')); rl.close(); fs.writeFileSync(own, JSON.stringify({ ...set, adres:a.slice(0, -1) }, null, 2) + '\n'); return a; }

// the numbers of the ads and of the store stand in kopru.js, the one of the app itself in Info.plist, because the phone reads it before the game runs
function names(){ const t = fs.readFileSync(path.join(GAME, 'kopru.js'), 'utf8').match(/const KIMLIK = (\{[\s\S]*?\n\});/), K = new Function('return ' + t[1])(), id = (fs.readFileSync(path.join(APP, 'ios/App/App/Info.plist'), 'utf8').match(/<key>GADApplicationIdentifier<\/key>\s*<string>([^<]*)/) || [])[1] || ''; return { ...K.reklam.ios, app:id, pay:K.odeme.ios, test:K.deneme }; }
function lacks(){ const n = names(), l = [], unit = s => /^ca-app-pub-\d{16}\/\d{10}$/.test(s) && !s.startsWith(SAMPLE); if (!/^ca-app-pub-\d{16}~\d{10}$/.test(n.app) || n.app.startsWith(SAMPLE)) l.push('AdMob uygulama kimliği (Info.plist, GADApplicationIdentifier)'); if (!unit(n.ara)) l.push('tur arası reklam birimi (kopru.js, reklam.ios.ara)'); if (!unit(n.odul)) l.push('ödüllü reklam birimi (kopru.js, reklam.ios.odul)');
  if (!l.length && new Set([n.app, n.ara, n.odul].map(s => s.slice(0, 27))).size > 1) l.push('üç reklam kimliği aynı AdMob hesabından olmalı'); if (!/^appl_\w+$/.test(n.pay)) l.push('RevenueCat genel anahtarı (kopru.js, odeme.ios)'); if (n.test) l.push('kopru.js içinde deneme:false'); return l; }

(async () => {
  const no = lacks(); if (store && no.length) stop('Mağaza sürümü için eksik:\n- ' + no.join('\n- ')); const site = await where();
  fs.rmSync(OUT, { recursive:true, force:true }); fs.cpSync(GAME, OUT, { recursive:true, filter:f => !/README\.md$/.test(f) }); fs.copyFileSync(path.join(APP, 'baglan.js'), path.join(OUT, 'uygulama-baglan.js'));
  let page = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8').replace(/<meta name="claude:[^>]*>\n?/g, '');
  page = once(page, '<html lang="tr">', `<html lang="tr" data-site="${site}" data-hesap="apple google" data-canli="1"${store ? '' : ' data-reklam="deneme"'}>`); // Apple first, as Apple wants it wherever Google stands
  page = once(page, '</head>', "<script>try { window.__bos = !Object.keys(localStorage).some(k => k.startsWith('isik-')); } catch (e) {}</script>\n</head>"); // before the game writes anything: is there nothing at all? (baglan.js, fetchBack)
  page = once(page, '<script src="oyun.js"></script>', '<script src="oyun.js"></script>\n<script src="uygulama-baglan.js"></script>'); fs.writeFileSync(path.join(OUT, 'index.html'), page);
  console.log(`${path.relative(process.cwd(), OUT) || '.'} hazır. Site: ${site}\n${store ? 'Mağaza sürümü: gerçek reklamlar.' : 'Deneme sürümü: reklamlar Google’ın deneme reklamları.' + (no.length ? '\nMağaza sürümü için eksik:\n- ' + no.join('\n- ') : '')}`); })();
