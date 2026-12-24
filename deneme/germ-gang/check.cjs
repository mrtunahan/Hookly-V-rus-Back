// Runs from the repository root with the same Playwright used by the main game.
const { chromium } = require('playwright');
const { join } = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const out = join(__dirname, '../../tests/out/germ-gang');
fs.mkdirSync(out, { recursive: true });
const thumb = process.argv.includes('--thumbs');
const review = process.argv.includes('--review');
(async () => {
  const site = await require('../../tests/serve.js')(__dirname);
  const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
  let issues = [];
  try {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1.5,
      hasTouch: true,
    });
    p.on('pageerror', (e) => {
      console.error(e);
      issues.push(e.message);
    });
    p.on('console', (m) => {
      if (m.type() === 'error') {
        console.error(m.text());
        issues.push(m.text());
      }
    });
    p.on('response', (r) => {
      if (!r.ok()) issues.push(r.url());
    });
    const shot = async (name) => {
      if (review) await p.screenshot({ path: join(out, name + '.png') });
    };
    const command = (key, dt = 0) =>
      p.evaluate(
        ([key, dt]) => {
          if (key) germGang.action(key);
          if (dt || !key) germGang.draw(dt, true);
        },
        [key, dt]
      );
    await p.goto(site.url + '?still&debug');
    await p.waitForFunction(() => window.germGang !== undefined);
    await p.evaluate(() => document.fonts.ready);
    await shot('menu');
    assert.equal(
      await p.evaluate(async () => {
        const { languages, dictionary } = await import('./i18n.js');
        return languages.every((l) => {
          const d = dictionary(l);
          return (
            !Object.values(d).some((v) => !v) &&
            d.maps.length === 15 &&
            d.traps.length === 15 &&
            d.characters.length === 6 &&
            d.evo.length === 12 &&
            d.details.length === 12
          );
        });
      }),
      true
    );
    const ids = await p.evaluate(async () => (await import('./maps.js')).maps.map((x) => x.id));
    for (const [j, id] of ids.entries()) {
      await command('map-' + j);
      await command('start');
      if (thumb) {
        const raw = await p.evaluate(() => {
          const { scene: s, state: f } = germGang;
          s.paint.clear();
          s.frame({ ...f, actors: [], orbs: [], camera: { x: 0, y: -130, span: 863 } });
          const a = document.querySelector('canvas'),
            c = document.createElement('canvas');
          c.width = 270;
          c.height = 176;
          const h = (a.width * 176) / 270;
          c.getContext('2d').drawImage(a, 0, (a.height - h) / 2, a.width, h, 0, 0, c.width, c.height);
          return c.toDataURL('image/webp', 0.88).split(',')[1];
        });
        fs.writeFileSync(join(__dirname, 'assets', id + '.webp'), Buffer.from(raw, 'base64'));
        await command('start');
      }
      await shot(id);
      await command('event', 0.83);
      if (j === 0) await shot('warning');
      await command(null, 1.55);
      assert.equal(await p.evaluate(() => germGang.state.warning.fired), true);
      if (j < 4) await shot(id + '-event');
      console.log(id, await p.evaluate(() => germGang.scene.stats));
    }
    await command('map-0');
    await command('gallery');
    await shot('maps');
    await command('close');
    for (let i = 0; i < 6; i++) {
      await command('leader-' + i);
      await command('start');
      await command('power', 0.36);
      assert(await p.evaluate(() => germGang.state.cooldown > 0));
      await shot('power-' + i);
    }
    await command('split', 0.32);
    for (const i of [0, 1, 2]) await command('bonus-' + i, 0.09);
    for (const k of ['evolve', 'pause', 'finish', 'settings']) {
      await command(k);
      await shot(k);
      await command(k === 'evolve' ? 'evo-1' : 'close');
    }
    await command('stress', 0.1);
    await shot('stress');
    assert.equal(await p.evaluate(() => germGang.scene.stats.children), 1000);
    await command('home');
    for (const size of [
      [360, 640],
      [844, 390],
      [768, 1024],
      [1180, 820],
    ]) {
      await p.setViewportSize({ width: size[0], height: size[1] });
      for (const lang of ['tr', 'en', 'ar', 'de', 'es', 'pt']) {
        await command('settings');
        await p.selectOption('#language', lang);
        await command('close');
        assert(
          await p.evaluate(() =>
            [...document.querySelectorAll('#menu button')].every((b) => {
              const r = b.getBoundingClientRect();
              return (
                r.left >= -1 &&
                r.top >= -1 &&
                r.right <= innerWidth + 1 &&
                r.bottom <= innerHeight + 1 &&
                r.height >= 39 &&
                r.width >= 39
              );
            })
          ),
          lang + ' ' + size
        );
        if (['tr', 'ar'].includes(lang)) await shot(lang + '-' + size[0]);
      }
    }
    // Send actual touch input through the canvas, then use the keyboard shortcuts.
    await p.setViewportSize({ width: 390, height: 844 });
    await p.tap('#start');
    const input = await p.context().newCDPSession(p);
    const touch = (type, x) =>
      input.send('Input.dispatchTouchEvent', { type, touchPoints: x ? [{ x, y: 465 }] : [] });
    await touch('touchStart', 127);
    await touch('touchMove', 198);
    await command(null, 0.05);
    await touch('touchEnd');
    const x = await p.evaluate(() => germGang.state.actors[0].x);
    assert(x > 0);
    await command(null, 0.05);
    assert.equal(await p.evaluate(() => germGang.state.actors[0].x), x);
    await p.keyboard.press('Space');
    assert(await p.evaluate(() => germGang.state.cooldown > 0));
    await p.tap('#pause');
    await p.tap('button[data-act="event"]');
    assert(await p.evaluate(() => germGang.state.warning !== null));
    await p.keyboard.press('Escape');
    await p.tap('button[data-act="settings"]');
    await p.selectOption('#quality', 'low');
    assert(await p.evaluate(() => germGang.scene.stats.low));
    await p.tap('.play[data-act="close"]');
    await p.tap('button[data-act="resume"]');
    // Exercise the adapter with a real tick and ability from the unmodified prototype.
    for (const file of ['veri.js', 'dunya.js'])
      await p.addScriptTag({ path: join(__dirname, '../isik-surusu', file) });
    const legacy = await p.evaluate(async () => {
      const { worldBridge, legacyIndex, spiritIds } = await import('./bridge.js');
      const world = makeWorld(MAPS[0], { shown: 125, player: true, spirit: legacyIndex[0] });
      world.live = true;
      for (let i = 0; i < 15; i++) world.step(1 / 60);
      world.teams[0].cd = 0;
      world.power(world.teams[0]);
      const view = germGang.scene;
      view.setMap('keyboard');
      const n = world.stamps.length,
        m = world.ev.length;
      const snap = worldBridge(view)(world, 1 / 60);
      view.frame(snap);
      return [
        snap.actors.length,
        snap.actors[0].kind,
        snap.actors[0].team,
        snap.shares.length,
        n > 0 && world.stamps.length === n,
        m > 0 && world.ev.length === m,
        spiritIds.every((id, i) => SPIRITS[legacyIndex[i]].id === id),
        view.stats.children > 0,
      ];
    });
    assert.deepEqual(legacy, [8, 0, 0, 8, true, true, true, true]);
    assert.deepEqual(issues, []);
    console.log('Germ Gang OK');
  } finally {
    await b.close();
    site.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
