// Stage coordinates are (x, height, y). +y on the board points down the display.
import * as T from './vendor/three.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
export { T };
export const TAU = Math.PI * 2,
  clamp = (a, l, h) => Math.min(h, Math.max(l, a));
export const colors = [
  '#ffbd0e',
  '#ff5056',
  '#00dbc0',
  '#32baff',
  '#5566fc',
  '#be42ff',
  '#ff57a1',
  '#90e639',
];
export function rng(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
export function canvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c.getContext('2d');
}
export function texture(ctx) {
  const t = new T.CanvasTexture(ctx.canvas);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
export function group(parent, x = 0, y = 0, z = 0) {
  const o = new T.Group();
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
export function flat(color, opts = {}) {
  return new T.MeshBasicMaterial({ color, ...opts });
}
export function gloss(color, opts = {}) {
  return new T.MeshPhongMaterial({ color, shininess: 36, specular: 0x393038, ...opts });
}
export function mesh(parent, geo, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, m.isMaterial ? m : gloss(m));
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
export function ball(p, m, x, y, z, w, h = w, d = w, n = 16) {
  const o = mesh(p, new T.SphereGeometry(1, n, Math.max(6, n / 2)), m, x, y, z);
  o.scale.set(w, h, d);
  return o;
}
export function box(p, m, x, y, z, w, h, d, r = 3) {
  return mesh(p, r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), m, x, y, z);
}
export function tube(p, m, points, r = 2, s = 12) {
  return mesh(
    p,
    new T.TubeGeometry(new T.CatmullRomCurve3(points.map((a) => new T.Vector3(...a))), s, r, 8, false),
    m
  );
}
export function ring(p, m, x, y, z, r, t = 3) {
  const o = mesh(p, new T.TorusGeometry(r, t, 8, 36), m, x, y, z);
  o.rotation.x = -Math.PI / 2;
  return o;
}
export function disc(p, m, x, y, z, r, h, top = r, n = 32) {
  return mesh(p, new T.CylinderGeometry(top, r, h, n), m, x, y, z);
}
export function plane(p, m, x, y, z, w, d) {
  const o = mesh(p, new T.PlaneGeometry(w, d), m, x, y, z);
  o.rotation.x = -Math.PI / 2;
  return o;
}
export function shadowMap() {
  const c = canvas(64),
    g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#20042699');
  g.addColorStop(0.58, '#260d3650');
  g.addColorStop(1, '#230a3400');
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return flat('white', { map: texture(c), transparent: true, depthWrite: false });
}
// Consolidate static parts into one draw per surface finish. Vertex colours allow many paint colours.
export function batch(root) {
  const bins = new Map(),
    trash = new Set(),
    materials = new Set();
  root.updateWorldMatrix(true, true);
  const inv = root.matrixWorld.clone().invert();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material;
    const key =
      m.map || m.transparent || m.onBeforeCompile !== T.Material.prototype.onBeforeCompile
        ? m
        : [m.type, m.shininess, m.side, m.specular?.getHex(), m.emissive?.getHex()].join('/');
    if (!bins.has(key)) bins.set(key, { m, objects: [], count: 0 });
    const b = bins.get(key);
    b.objects.push(o);
    b.count += o.geometry.index?.count ?? o.geometry.attributes.position.count;
    trash.add(o.geometry);
    materials.add(m);
  });
  root.clear();
  for (const { m, objects, count } of bins.values()) {
    const g = new T.BufferGeometry(),
      a = g.attributes;
    for (const k of ['position', 'normal', 'uv', 'color']) {
      const s = k === 'uv' ? 2 : 3;
      g.setAttribute(k, new T.BufferAttribute(new Float32Array(s * count), s));
    }
    let j = 0;
    const v = new T.Vector3(),
      mat = new T.Matrix4(),
      norm = new T.Matrix3();
    for (const o of objects) {
      mat.multiplyMatrices(inv, o.matrixWorld);
      norm.getNormalMatrix(mat);
      const b = o.geometry.attributes,
        idx = o.geometry.index,
        col = o.material.color;
      for (let i = 0, len = idx?.count ?? b.position.count; i < len; i++, j++) {
        const k = idx ? idx.getX(i) : i;
        v.fromBufferAttribute(b.position, k).applyMatrix4(mat);
        a.position.setXYZ(j, v.x, v.y, v.z);
        v.fromBufferAttribute(b.normal, k).applyNormalMatrix(norm);
        a.normal.setXYZ(j, v.x, v.y, v.z);
        a.uv.setXY(j, b.uv.getX(k), b.uv.getY(k));
        a.color.setXYZ(j, col.r, col.g, col.b);
      }
    }
    const out = m.clone();
    out.color.set(0xffffff);
    out.vertexColors = true;
    mesh(root, g, out);
  }
  for (const t of trash) t.dispose();
  for (const m of materials) m.dispose();
  return root;
}
export function dispose(root) {
  const assets = new Set();
  root.traverse((o) => {
    if (o.geometry) assets.add(o.geometry);
    if (o.material) {
      assets.add(o.material);
      if (o.material.map) assets.add(o.material.map);
    }
    if (o.isInstancedMesh) o.dispose();
  });
  for (const a of assets) a.dispose();
  root.removeFromParent();
}
