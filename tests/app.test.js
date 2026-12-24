// The game page (www/): menu, language, a saved wallet, captains, upgrade shop,
// settings, shop (diamonds to gold), a run from start to the result, revive and double gold with a rewarded ad,
// the phone's back button, the six languages, and no page errors.
const path = require('path'), fs = require('fs');
fs.mkdirSync(path.join(__dirname, 'out'), { recursive:true }); process.chdir(path.join(__dirname, 'out'));
const { chromium } = require('playwright');
const cfg = {}; new Function('window', fs.readFileSync(path.join(__dirname, '../src/config.js'), 'utf8'))(cfg);
const CFG_NAME = cfg.GAME_CONFIG.NAME, App_PRIV = cfg.GAME_CONFIG.PRIVACY_URL;
(async () => {
  const site = await require('./serve.js')(path.resolve(__dirname, '../www'));
  const b = await chromium.launch(); const errs = []; const r = {};
  const page = async (lang, seed) => { const p = await b.newPage({ viewport:{ width:390, height:844 } }); p.on('pageerror', e => errs.push(lang + ': ' + e.message));
    await p.addInitScript(([l, s]) => { if (sessionStorage.seeded) return; sessionStorage.seeded = 1; localStorage.clear(); localStorage.setItem('sekme-lang', JSON.stringify(l)); Object.entries(s || {}).forEach(([k, v]) => localStorage.setItem(k, v)); }, [lang, seed]);
    await p.goto(site.url + 'index.html#debug'); await p.waitForTimeout(2200); return p; };
  // a saved player: 12,000 gold, 130 diamonds, two captains, remove-ads bought
  const p = await page('tr', { 'sekme-coins':'12000', 'sekme-gems':'130', 'sekme-fishers':'{"own":["ali","kolomb"],"sel":"ali"}', 'sekme-noads':'true' });
  await p.screenshot({ path:'app_menu.png' });
  r.menu = await p.evaluate(() => ({ play:document.getElementById('playBtn').textContent, map:document.querySelector('.mapc span').textContent, gold:document.getElementById('purseN').textContent, gems:document.getElementById('gemN').textContent, maps:document.querySelectorAll('.mapc').length,
    locked:[...document.querySelectorAll('.capc')].map(c => c.classList.contains('lock')) }));
  // a locked captain: bought with gold
  await p.evaluate(() => document.querySelectorAll('.capc')[2].click()); await p.waitForTimeout(200);
  r.buyTxt = await p.evaluate(() => document.getElementById('playBtn').textContent);
  await p.evaluate(() => document.getElementById('playBtn').click()); await p.waitForTimeout(200);
  r.bought = await p.evaluate(() => [+localStorage.getItem('sekme-coins'), JSON.parse(localStorage.getItem('sekme-fishers')).own.includes('marti')]);
  // the upgrade shop
  await p.evaluate(() => document.getElementById('shopBtn').click()); await p.waitForTimeout(200);
  await p.evaluate(() => document.querySelector('#ups .card').click()); await p.waitForTimeout(200);
  r.up = await p.evaluate(() => [JSON.parse(localStorage.getItem('sekme-sv-ups')).hp, +localStorage.getItem('sekme-coins')]);
  r.backShop = await p.evaluate(() => App.back()) && await p.evaluate(() => !document.getElementById('shop').classList.contains('on'));
  // settings and shop
  await p.click('#setBtn'); await p.waitForTimeout(200); await p.screenshot({ path:'app_settings.png' });
  r.settings = await p.evaluate(() => ({ langs:document.querySelectorAll('#settings .langs button').length, priv:!!document.getElementById('sPriv'), name:document.getElementById('brandName').textContent, ver:document.getElementById('verLine').textContent, snd:document.querySelector('.tgl[data-k="snd"]').getAttribute('aria-pressed') }));
  await p.evaluate(() => document.querySelector('.tgl[data-k="snd"]').click()); r.sndOff = await p.evaluate(() => JSON.parse(localStorage.getItem('sekme-sound')) === false && App.SET.snd === false);
  await p.evaluate(() => document.querySelector('.tgl[data-k="snd"]').click());
  r.backSet = await p.evaluate(() => App.back() && !document.getElementById('settings').classList.contains('on'));
  await p.click('#gemPill'); await p.waitForTimeout(200); await p.screenshot({ path:'app_store.png' });
  r.noadsOwned = await p.evaluate(() => document.querySelector('[data-buy="no_ads"]').disabled);
  const g0 = await p.evaluate(() => +localStorage.getItem('sekme-coins'));
  await p.evaluate(() => document.querySelector('[data-ex="1"]').click()); await p.waitForTimeout(200);
  r.ex = await p.evaluate(() => [+localStorage.getItem('sekme-coins'), +localStorage.getItem('sekme-gems')]); r.g0 = g0;
  await p.evaluate(() => App.back());
  // a run: start, lose, double gold, revive, win
  await p.evaluate(() => document.querySelectorAll('.capc')[0].click()); await p.waitForTimeout(150);
  await p.evaluate(() => document.getElementById('playBtn').click()); await p.waitForTimeout(1500);
  r.running = await p.evaluate(() => !!__surv.state() && document.getElementById('hud').style.display === 'block');
  r.backPause = await p.evaluate(() => App.back() && __surv.state().paused); await p.evaluate(() => App.back()); r.backMenu = await p.evaluate(() => !__surv.state() && document.getElementById('menu').classList.contains('on'));
  await p.evaluate(() => document.getElementById('playBtn').click()); await p.waitForTimeout(1200);
  const c1 = await p.evaluate(() => +localStorage.getItem('sekme-coins'));
  await p.evaluate(() => { const G = __surv.state(); G.gold = 40; G.kills = 50; __surv.end(false); }); await p.waitForTimeout(300);
  await p.screenshot({ path:'app_over.png' });
  r.paid = await p.evaluate(() => +localStorage.getItem('sekme-coins')) - c1;
  await p.evaluate(() => document.getElementById('x2Btn').click()); await p.waitForTimeout(1800);
  r.doubled = await p.evaluate(() => +localStorage.getItem('sekme-coins')) - c1;
  await p.evaluate(() => document.getElementById('reviveBtn').click()); await p.waitForTimeout(1800);
  r.revived = await p.evaluate(() => { const G = __surv.state(); return G && !G.over && G.revived; });
  r.afterRevive = await p.evaluate(() => +localStorage.getItem('sekme-coins')) - c1;
  await p.evaluate(() => __surv.end(true)); await p.waitForTimeout(300);
  r.won = await p.evaluate(() => [document.getElementById('overTitle').textContent, JSON.parse(localStorage.getItem('sekme-sv-done')), +localStorage.getItem('sekme-runs')]);
  await p.close();
  // every language opens without errors and with its own words
  r.langs = {};
  for (const l of ['en', 'es', 'pt', 'de', 'ar']){ const q = await page(l); r.langs[l] = await q.evaluate(() => [document.documentElement.lang, document.documentElement.dir, document.getElementById('playBtn').textContent, document.querySelector('.mapc span').textContent]); await q.screenshot({ path:'app_menu_' + l + '.png' }); await q.close(); }
  const check = (ok, msg) => { if (!ok){ console.log('FAIL ' + msg + ' ' + JSON.stringify(r)); process.exitCode = 1; } else console.log('ok   ' + msg); };
  check(r.menu.play === 'OYNA' && r.menu.map === 'Mercan Koyu' && r.menu.maps === 25, 'Menü Türkçe, 25 harita, ilk harita Mercan Koyu');
  check(r.menu.gold.replace(/\D/g, '') === '12000' && r.menu.gems === '130', 'Kayıtlı altın ve elmas görünür');
  check(JSON.stringify(r.menu.locked) === '[false,false,true,true,true]', 'Sahip olunan kaptanlar açık, diğerleri kilitli');
  check(/9000/.test(r.buyTxt) && r.bought[0] === 3000 && r.bought[1], 'Kilitli kaptan altınla açılır');
  check(r.up[0] === 1 && r.up[1] === 3000 - 60, 'Geliştir ekranında yükseltme altınla alınır');
  check(r.backShop && r.backSet, 'Geri tuşu açık ekranı kapatır');
  check(r.settings.langs === 6 && r.settings.priv === !!App_PRIV && r.settings.name === CFG_NAME && r.settings.ver.startsWith(CFG_NAME) && r.settings.snd === 'true' && r.sndOff, 'Ayarlar: 6 dil, ses düğmesi, oyunun adı config.js\'ten, gizlilik bağlantısı yalnızca adres varsa');
  check(r.noadsOwned, 'Reklamları kaldır daha önce alındıysa "Alındı" görünür');
  check(r.ex[0] === r.g0 + 6000 && r.ex[1] === 30, 'Elmas altına çevrilir (100 → 6.000)');
  check(r.running && r.backPause && r.backMenu, 'Oyun başlar; geri tuşu önce duraklatır, sonra menüye döner');
  check(r.paid === 42 && r.doubled === 84, 'Tur altını cüzdana eklenir, ödüllü reklamla 2 katına çıkar');
  check(r.revived && r.afterRevive === 0, 'Reklamla canlanınca turun altını geri alınır (tur devam ediyor)');
  check(r.won[0] === 'Bölüm tamamlandı!' && r.won[1].includes('sea') && r.won[2] === 2, 'Boss yenilince harita tamamlanır, oyun sayısı artar');
  check(Object.entries(r.langs).every(([l, v]) => v[0] === l && v[2] && v[2] !== 'OYNA' && v[3] !== 'Mercan Koyu') && r.langs.ar[1] === 'rtl', '5 dil daha: kendi metinleri, Arapça sağdan sola');
  console.log('errors', JSON.stringify(errs)); await b.close(); site.close();
})();
