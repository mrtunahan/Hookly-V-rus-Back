// Rebuild the 2.5D follower sheet and the six matching portraits from the actual models.
const { chromium } = require('playwright'),
  fs = require('node:fs');
(async () => {
  const srv = await require('../../tests/serve.js')(__dirname);
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await browser.newPage();
    p.on('console', (m) => console.log(m.text().slice(0, 700)));
    await p.goto(srv.url + 'art.js');
    const urls = await p.evaluate(async () => {
      const { T, canvas } = await import('./art.js'),
        { makeLeader, faceSet, lightRig } = await import('./germs.js');
      const r = new T.WebGLRenderer({ antialias: true, alpha: true });
      const s = new T.Scene(),
        cam = new T.OrthographicCamera(-1.62, 1.62, 1.62, -1.62, 0.1, 50);
      cam.position.z = 10;
      lightRig(s);
      const faces = faceSet();
      const portraits = canvas(192 * 6, 192),
        atlas = canvas(8 * 96, 6 * 96);
      r.setSize(192, 192);
      for (let k = 0; k < 6; k++)
        for (let i = 0; i < 8; i++) {
          const a = makeLeader(k, i, faces);
          s.add(a.root);
          a.sh.visible = false;
          a.body.rotation.x = -Math.PI / 3;
          const render = (mood) => {
            a.pose(0.86, 1, mood);
            a.root.rotation.x = Math.PI / 3;
            r.render(s, cam);
          };
          if (i === [0, 1, 3, 6, 2, 5][k]) {
            render(['happy', 'ready', 'afraid', 'winner', 'happy', 'smug'][k]);
            portraits.drawImage(r.domElement, k * 192, 0);
          }
          render('baby');
          atlas.drawImage(r.domElement, i * 96, k * 96, 96, 96);
          s.remove(a.root);
        }
      return [portraits, atlas].map((c) => c.canvas.toDataURL('image/webp', 0.96).split(',')[1]);
    });
    for (const [i, n] of ['portraits', 'babies'].entries())
      fs.writeFileSync(__dirname + '/assets/' + n + '.webp', Buffer.from(urls[i], 'base64'));
  } finally {
    await browser.close();
    srv.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
