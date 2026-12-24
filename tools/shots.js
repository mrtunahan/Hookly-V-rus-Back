// Screenshots of every screen at phone size, for checking a change to the look before and after.
// node tools/build.js && node tools/shots.js [lang ...]   → tests/out/shots/<lang>-<screen>.png   (default: tr)
// Screens: menu, upgrade, settings, store, game (a run at 1:40 with creatures), levelup, pause, over, menu-tablet.
const path = require('path'), fs = require('fs'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, '../tests/out/shots'); fs.mkdirSync(OUT, { recursive:true });
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['tr'];
(async () => {
  const site = await require('../tests/serve.js')(path.resolve(__dirname, '../www')); const b = await chromium.launch(); const errs = [];
  for (const l of langs){
    const open = async vp => { const p = await b.newPage({ viewport:vp, deviceScaleFactor:2 }); p.on('pageerror', e => errs.push(l + ': ' + e.message));
      await p.addInitScript(l => { localStorage.clear(); localStorage.setItem('sekme-lang', JSON.stringify(l)); localStorage.setItem('sekme-coins', '8400'); localStorage.setItem('sekme-gems', '120');
        localStorage.setItem('sekme-fishers', JSON.stringify({ own:['ali', 'kolomb'], sel:'ali' })); localStorage.setItem('sekme-sv-done', JSON.stringify(['sea', 'arcane'])); }, l);
      await p.goto(site.url + 'index.html#debug'); await p.waitForTimeout(2200); return p; };
    const p = await open({ width:390, height:844 }); const shot = async n => { await p.waitForTimeout(350); await p.screenshot({ path:path.join(OUT, l + '-' + n + '.png') }); };
    await shot('menu');
    await p.evaluate(() => document.getElementById('shopBtn').click()); await shot('upgrade'); await p.evaluate(() => App.back());
    await p.evaluate(() => document.getElementById('setBtn').click()); await shot('settings'); await p.evaluate(() => App.back());
    await p.evaluate(() => document.getElementById('gemPill').click()); await shot('store'); await p.evaluate(() => App.back());
    await p.evaluate(() => { document.getElementById('playBtn').click(); }); await p.waitForTimeout(800);
    await p.evaluate(() => { __surv.god(); __surv.setT(100); }); await p.waitForTimeout(5000); await shot('game');
    await p.evaluate(() => __surv.levelUp()); await shot('levelup'); await p.evaluate(() => __surv.pick(0));
    await p.evaluate(() => App.back()); await shot('pause'); await p.evaluate(() => App.back()); await p.evaluate(() => document.getElementById('playBtn').click()); await p.waitForTimeout(600);
    await p.evaluate(() => { const G = __surv.state(); G.gold = 64; G.kills = 412; G.t = 187; __surv.end(false); }); await shot('over');
    await p.close();
    const t = await open({ width:1024, height:768 }); await t.screenshot({ path:path.join(OUT, l + '-menu-tablet.png') }); await t.close();
    console.log('wrote', l);
  }
  console.log('errors', JSON.stringify(errs)); await b.close(); site.close();
})();
