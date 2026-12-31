// The game in a browser, as a new player sees it: the opening film, the first virus, the five pages, a round from the count to the result, what is kept on the phone, and no page errors.
'use strict';
const path = require('path'), { chromium } = require('playwright');
let bad = 0; const ok = (n, c, x) => { console.log(c ? 'ok' : 'FAIL', n, c ? '' : JSON.stringify(x ?? '')); if (!c) bad++; };
(async () => {
  const site = await require('./serve.js')(path.resolve(__dirname, '../deneme/isik-surusu')), b = await chromium.launch({ args:['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  const c = await b.newContext({ viewport:{ width:390, height:844 }, hasTouch:true }), p = await c.newPage(), errs = []; p.setDefaultTimeout(20000); p.on('pageerror', e => errs.push(e.message));
  try {
    await p.goto(site.url + 'index.html#debug'); await p.waitForFunction(() => window.__isik); if (await p.isVisible('#intro')) await p.click('#skip'); await p.waitForSelector('#ilk:not([hidden])'); ok('yeni oyuncu ilk virüsünü seçer', await p.locator('#ilk .siseler [role=radio]').count() === 2);
    await p.locator('#ilk .siseler [role=radio]').first().click(); await p.click('#ilkB'); await p.waitForSelector('#ilk', { state:'hidden' }); await p.waitForFunction(() => Home.idle()); ok('5 canla başlar', await p.evaluate(() => Prog.lives().n) === 5);
    for (const s of ['siralama', 'cevrimici', 'atolye', 'magaza', 'etkinlikler']){ await p.evaluate(s => document.querySelector(`[data-s="${s}"]`).click(), s); await p.waitForTimeout(700); const r = await p.evaluate(() => { const e = document.querySelector('#sayfa'); return { yazi:e.innerText.trim().length, tasma:document.documentElement.scrollWidth - innerWidth, adsiz:[...e.querySelectorAll('button')].filter(b => b.offsetWidth && !b.innerText.trim() && !b.getAttribute('aria-label') && !b.getAttribute('aria-labelledby')).length }; }); ok('sayfa ' + s, r.yazi > 20 && r.tasma < 2 && !r.adsiz, r); }
    ok('site dışında hesap satırı ve canlı maç görünmez', !await p.locator('#hesap, [data-canli]').count());
    await p.reload(); await p.waitForFunction(() => window.__isik && Home.idle()); ok('seçim telefonda kalır', !await p.isVisible('#ilk')); await p.evaluate(() => Home.go(null)).catch(() => {});
    await p.evaluate(() => __isik.play()); await p.waitForFunction(() => __isik.mode === 'play' && __isik.W.time > 1); const w = await p.evaluate(() => __isik.W.teams.length); ok('tur sekiz sürüyle başlar', w === 8, w);
    await p.evaluate(() => { __isik.auto(true); for (let i = 0; i < 40 && __isik.W.left > 1; i++) __isik.fast(5); }); await p.waitForSelector('#end:not([hidden])'); ok('sonuç sayfası', await p.locator('#rank li').count() === 8); ok('iksir gelir', await p.evaluate(() => Prog.s.gem) > 0);
  } catch (e) { ok('akış', false, e.message.slice(0, 300)); }
  ok('sayfada hata yok', !errs.length, errs); await b.close(); site.close(); console.log(bad ? `FAIL ${bad} oyun denetimi` : 'tamam'); process.exit(bad ? 1 : 0);
})();
