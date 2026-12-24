// Offline export for DCC tools. No GLB files or exporters are requested by the game.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const three = process.argv[2];
if (!three) throw Error('Pass the directory of the three@0.164.1 package (see README).');
assert.equal(JSON.parse(fs.readFileSync(path.join(three, 'package.json'))).version, '0.164.1');
const extras = ['exporters/GLTFExporter.js', 'utils/BufferGeometryUtils.js', 'utils/TextureUtils.js'];
const dir = path.join(__dirname, 'models');
fs.mkdirSync(dir, { recursive: true });

(async () => {
  const site = await require('../../tests/serve.js')(__dirname);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const name of extras) {
      const js = fs
        .readFileSync(path.join(three, 'examples/jsm', name), 'utf8')
        .replace("from 'three'", "from '/vendor/three.js'");
      await page.route(site.url + 'extras/' + name, (r) =>
        r.fulfill({ contentType: 'text/javascript', body: js })
      );
    }
    await page.goto(site.url + 'art.js');
    for (let i = 0; i < 6; i++) {
      const { data, name } = await page.evaluate(async (i) => {
        const { T } = await import('./art.js');
        const { faceSet, makeLeader } = await import('./germs.js');
        const { dictionary } = await import('./i18n.js');
        const { GLTFExporter } = await import('./extras/exporters/GLTFExporter.js');
        const { mergeVertices } = await import('./extras/utils/BufferGeometryUtils.js');
        const name = dictionary('en').characters[i];
        const { root, sh, body, face } = makeLeader(i, [0, 1, 3, 6, 2, 5][i], faceSet());
        root.name = name;
        body.name = 'Body';
        face.name = 'Expression';
        sh.removeFromParent();
        face.material.side = T.DoubleSide;
        body.children[0].name = 'Shell';
        body.children[0].traverse((o) => {
          if (!o.isMesh) return;
          o.geometry.deleteAttribute('uv');
          o.geometry = mergeVertices(o.geometry);
          o.material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.31, metalness: 0 });
        });
        const buf = await new GLTFExporter().parseAsync(root, { binary: true });
        const data = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result.split(',')[1]);
          reader.readAsDataURL(new Blob([buf]));
        });
        return { name, data };
      }, i);
      const bytes = Buffer.from(data, 'base64');
      assert.equal(bytes.toString('ascii', 0, 4), 'glTF');
      assert.equal(bytes.readUInt32LE(8), bytes.length);
      const info = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)));
      assert(info.images.length === 1 && info.meshes.length >= 2);
      fs.writeFileSync(path.join(dir, i + '-' + name.toLowerCase() + '.glb'), bytes);
      console.log(name, bytes.length);
    }
  } finally {
    await browser.close();
    site.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
