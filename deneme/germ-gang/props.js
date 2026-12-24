import {
  T,
  TAU,
  group,
  gloss,
  flat,
  mesh,
  ball,
  plane,
  disc,
  ring,
  box,
  tube,
  batch,
  canvas,
  texture,
} from './art.js';
export const mint = '#2ac7a5',
  red = '#ee3550',
  white = '#fff9ec',
  blue = '#4293fb',
  yellow = '#ffbd12',
  pink = '#ff679c',
  ink = '#281d43';
export const rainbow = [red, yellow, mint, blue, '#9c61ed', pink];

export function keyboard(p) {
  const atlas = canvas(1024),
    labels = new Map(),
    keys = [];
  atlas.font = 'bold 78px sans-serif';
  atlas.textAlign = 'center';
  atlas.textBaseline = 'middle';
  atlas.fillStyle = '#edefff';
  const mat = flat('white', { map: texture(atlas), transparent: true, alphaTest: 0.15, depthWrite: false });
  const rows = [
    'ESC 1 2 3 4 5 6 7 8 9 0 - + DEL',
    'TAB Q W E R T Y U I O P [ ]',
    'CAPS A S D F G H J K L ; ENTER',
    'SHIFT Z X C V B N M , . SHIFT',
    'CTRL ALT SPACE ALT CTRL',
  ];
  for (let j = -9; j <= 9; j++) {
    const row = (((j + 2) % 5) + 5) % 5,
      txt = rows[row].split(' ');
    let x = -1900 + [0, 28, 74, 135, 302][row];
    for (let i = -7; x <= 1800; i++) {
      const code = txt[(i + txt.length * 2) % txt.length],
        span = code === 'SPACE' ? 4 : code.length > 2 ? 1.35 : 1;
      const w = 174 * span,
        cx = x + w / 2,
        y = j * 168;
      x += w;
      if (Math.hypot(cx, y) > 1700) continue;
      const hue = new T.Color().setHSL((0.57 + cx / 3600 + y / 3200 + 2) % 1, 1, 0.56, T.SRGBColorSpace);
      const color = code === 'ESC' || code === 'DEL' ? red : (j + i) % 2 ? '#303153' : '#3a3b60';
      keys.push({ x: cx, y, span, code, hue, color });
    }
  }
  const setup = (geom, mat) => {
    const o = new T.InstancedMesh(geom, mat, keys.length);
    p.add(o);
    return o;
  };
  const source = group(p);
  const caps = setup(box(source, 'white', 0, 0, 0, 164, 60, 158, 14).geometry, gloss('white'));
  const rims = setup(box(source, 'white', 0, 0, 0, 177, 26, 172, 9).geometry, flat('white'));
  p.remove(source);
  const marks = group(p),
    mat4 = new T.Matrix4();
  keys.forEach(({ x, y, code, span, hue, color }, i) => {
    caps.setMatrixAt(i, mat4.makeScale(span, 1, 1).setPosition(x, -30, y));
    rims.setMatrixAt(i, mat4.makeScale(span, 1, 1).setPosition(x, -34, y));
    caps.setColorAt(i, new T.Color(color));
    rims.setColorAt(i, hue);
    if (code === 'SPACE') return;
    if (!labels.has(code)) {
      const l = labels.size;
      labels.set(code, l);
      atlas.fillText(code, (l % 8) * 128 + 64, Math.floor(l / 8) * 128 + 68, 113);
    }
    const l = labels.get(code),
      mark = plane(marks, mat, x, 0.2, y, 106 * span, 106);
    const uv = mark.geometry.attributes.uv;
    for (let a = 0; a < uv.count; a++)
      uv.setXY(a, (uv.getX(a) + (l % 8)) / 8, (uv.getY(a) + 7 - Math.floor(l / 8)) / 8);
    keys[i].offset = (marks.children.length - 1) * 6;
  });
  batch(marks);
  marks.children[0].renderOrder = -4;
  p.rotation.y = 0.21;
  let last = -1;
  function press(point, k) {
    const index = point ? closest(point) : -1;
    if (last >= 0 && last !== index) move(last, 0);
    if (index >= 0) move(index, k);
    last = index;
  }
  function move(i, k) {
    caps.getMatrixAt(i, mat4);
    mat4.elements[13] = -30 - k * 24;
    caps.setMatrixAt(i, mat4);
    caps.instanceMatrix.needsUpdate = true;
    const attr = marks.children[0].geometry.attributes.position,
      start = keys[i].offset;
    if (start != null) {
      for (let j = start; j < start + 6; j++) attr.setY(j, 0.2 - k * 24);
      attr.needsUpdate = true;
    }
  }
  function closest(pt) {
    const x = Math.cos(0.21) * pt.x - Math.sin(0.21) * pt.y,
      y = Math.sin(0.21) * pt.x + Math.cos(0.21) * pt.y;
    let best = Infinity,
      sel = 0;
    keys.forEach((k, i) => {
      const d = ((k.x - x) / k.span) ** 2 + (k.y - y) ** 2;
      if (d < best) {
        sel = i;
        best = d;
      }
    });
    return sel;
  }
  const tint = new T.Color();
  function light(x, y, color) {
    const i = closest({ x, y });
    rims.setColorAt(i, color ? tint.set(color) : keys[i].hue);
    rims.instanceColor.needsUpdate = true;
  }
  function reset() {
    keys.forEach((k, i) => rims.setColorAt(i, k.hue));
    rims.instanceColor.needsUpdate = true;
    press(null, 0);
  }
  return { press, light, reset };
}
export function leaf(parent, x, y, z, r, angle, col = '#62ae25') {
  const p = group(parent, x, y, z);
  p.rotation.y = angle;
  ball(p, col, 0, 0, 0, r * 0.46, r * 0.116, r);
  tube(
    p,
    '#a9d33d',
    [
      [0, 0, -r],
      [0, r * 0.12, 0],
      [0, 1, r],
    ],
    r * 0.025,
    6
  );
  for (const d of [-1, 1])
    for (let i = -1; i <= 1; i++)
      tube(
        p,
        col,
        [
          [0, r * 0.12, i * r * 0.34],
          [d * r * 0.18, r * 0.11, i * r * 0.34 - r * 0.1],
          [d * r * 0.32, r * 0.06, i * r * 0.34 - r * 0.25],
        ],
        r * 0.023,
        3
      );
}
export function berry(p, x, z, s = 1) {
  const g = group(p, x, 25 * s, z);
  g.scale.setScalar(s);
  g.rotation.z = 0.45;
  ball(g, '#fa2432', 0, 0, 0, 35, 44, 33, 20);
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4,
      y = (i / 17) * 1.6 - 0.75,
      r = 34 * Math.sqrt(1 - y * y);
    ball(g, '#ffdf77', Math.cos(a) * r, y * 43, Math.sin(a) * r, 1.9, 3, 1.9, 6);
  }
  for (let i = 0; i < 5; i++)
    ball(g, '#3b9e36', Math.sin(i * 1.26) * 11, 40, Math.cos(i * 1.26) * 11, 13, 6, 12, 10);
}
export function cream(p, x, z, r) {
  const g = group(p, x, 0, z);
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    const o = ball(
      g,
      white,
      Math.cos(a) * r * 0.36,
      r * 0.52,
      Math.sin(a) * r * 0.36,
      r * 0.5,
      r * 0.79,
      r * 0.49,
      12
    );
    o.rotation.z = Math.cos(a) * 0.52;
    o.rotation.x = -Math.sin(a) * 0.52;
  }
  ball(g, white, 4, r, 0, r * 0.42, r * 0.52, r * 0.42);
}
export function candle(p, x, z, col) {
  const g = group(p, x, 0, z);
  disc(g, col, 0, 63, 0, 14, 126);
  disc(g, '#622634', 0, 130, 0, 2, 14);
  tube(
    g,
    '#fff3dd',
    Array.from({ length: 65 }, (_, i) => [14 * Math.cos(i * 0.37), i * 1.9, 14 * Math.sin(i * 0.37)]),
    3.3,
    70
  );
  const flame = group(g, 0, 134, 0);
  ball(flame, flat('#ff8912'), 0, 20, 0, 12, 23, 12);
  ball(flame, flat('#fff985'), 1, 17, 5, 9, 19, 10);
  return flame;
}
export function duck(p, x, z) {
  const g = group(p, x, 0, z);
  g.rotation.y = 0.32;
  ball(g, yellow, -6, 30, 0, 84, 48, 63, 28);
  ball(g, yellow, 29, 89, 0, 53, 54, 50, 28);
  ball(g, '#ff8c0a', 76, 79, 22, 37, 12, 24);
  ball(g, '#ff6811', 73, 70, 21, 30, 8, 19);
  ball(g, ink, 43, 100, 47, 8);
  ball(g, 'white', 45, 104, 53, 2.7);
  ball(g, yellow, -28, 46, 43, 41, 25, 23).rotation.z = -0.33;
  ball(g, yellow, -66, 53, 0, 38, 19, 30).rotation.z = -0.5;
  for (const r of [87, 109]) ring(g, '#b4fcff', 0, 2, 0, r, 1.7).scale.y = 0.77;
  return g;
}
export function foam(p, x, z, rand) {
  for (let i = 0; i < 17; i++) {
    const r = rand() * 20 + 6;
    ball(p, i % 3 ? '#f6fbff' : '#c6edff', x + rand() * 118 - 59, r * 0.45, z + rand() * 83 - 40, r, r, r, 8);
  }
}
export function bubbles(p, x, z, r) {
  ball(
    p,
    gloss('#a1eaff', {
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      shininess: 95,
      specular: 0xffffff,
    }),
    x,
    r,
    z,
    r
  );
  const rim = ring(p, '#f5d9fc', x, r, z, r, 1.15);
  rim.rotation.x = -Math.PI / 6;
  ball(p, flat('white'), x - r * 0.34, r * 1.8, z + r * 0.44, r * 0.23, r * 0.08, r * 0.12);
}
export function panProp(p, x, z) {
  for (let i = 0; i < 7; i++)
    ball(p, '#fff0cd', x + 48 * Math.cos(i * 0.9), 4, z + 40 * Math.sin(i * 0.9), 58, 8, 55, 12);
  ball(p, '#ffa20b', x + 9, 12, z, 44, 32, 44, 24);
}
export function donut(p, x, z, i) {
  ring(p, '#d77126', x, 16, z, 62, 33);
  ring(p, [pink, '#6f2922', mint, '#e786fe'][i % 4], x, 31, z, 62, 30).scale.z = 0.84;
  for (let j = 0; j < 19; j++)
    ball(
      p,
      rainbow[j % 6],
      x + 63 * Math.sin(j * 2.4),
      57,
      z + 63 * Math.cos(j * 2.4),
      3,
      3,
      9,
      8
    ).rotation.y = j;
}
export function block(p, x, z, i) {
  box(p, rainbow[i % 6], x, 31, z, 103, 62, 84, 8);
  for (const dx of [-24, 24]) for (const dz of [-20, 20]) disc(p, rainbow[i % 6], x + dx, 65, z + dz, 13, 10);
}
export function appIcon(p, x, z, i) {
  box(p, rainbow[i % 6], x, 6, z, 104, 15, 104, 12);
  if (i % 3 === 0) {
    disc(p, white, x, 17, z, 35, 6);
    disc(p, ink, x, 22, z, 20, 5);
    disc(p, blue, x - 6, 25, z, 7, 5);
  }
  if (i % 3 === 1) {
    box(p, white, x, 17, z, 70, 7, 46, 5);
    tube(
      p,
      '#de5375',
      [
        [x - 33, 22, z - 22],
        [x, 22, z + 3],
        [x + 33, 22, z - 22],
      ],
      3
    );
  }
  if (i % 3 === 2) {
    ball(p, white, x, 17, z, 40, 10, 33);
    for (let j = -1; j < 2; j++) disc(p, ink, x + j * 17, 28, z, 5, 3);
  }
}
export function ice(p, x, z, i) {
  const col = [pink, '#ffedb4', '#94ffd7', '#a55d4c'][i % 4];
  ball(p, col, x, 33, z, 73, 68, 73, 22);
  for (let j = 0; j < 9; j++)
    ball(p, col, x + 58 * Math.sin(j * 0.7), 15, z + 58 * Math.cos(j * 0.7), 23, 19, 23, 10);
  disc(p, '#d3944b', x + 32, 94, z, 12, 127).rotation.z = -0.43;
  ball(p, '#eb183e', x - 8, 99, z, 18);
}
export function sushi(p, x, z, i) {
  disc(p, '#effaff', x, 5, z, 97, 10);
  ring(p, blue, x, 10, z, 88, 3);
  if (i % 2) {
    box(p, white, x, 28, z, 118, 41, 70, 19);
    box(p, '#fe7956', x, 55, z, 144, 22, 79, 11);
    for (let j = -2; j <= 2; j++) box(p, '#ffcc9b', x + 24 * j, 67, z, 6, 3, 80, 1).rotation.y = 0.22;
  } else {
    disc(p, '#213c38', x, 37, z, 59, 55);
    disc(p, white, x, 66, z, 51, 4);
    for (let j = 0; j < 3; j++)
      disc(
        p,
        [mint, '#ff7840', yellow][j],
        x + 16 * Math.cos(j * 2.1),
        69,
        z + 16 * Math.sin(j * 2.1),
        16,
        5
      );
  }
}
export function micro(p, x, z, i) {
  const tint = rainbow[i % 6];
  disc(p, '#d1faff', x, 10, z, 59, 20);
  disc(p, tint, x, 27, z, 42, 19);
  ring(p, white, x, 38, z, 45, 5);
  for (let j = -1; j <= 1; j++) {
    disc(p, '#afeaff', x + 27 * j, 78, z, 12, 79);
    disc(p, tint, x + 27 * j, 100 + j * 8, z, 9, 45);
    ring(p, 'white', x + 27 * j, 128, z, 11, 3);
    ball(p, tint, x + 27 * j, 150 + j * 8, z, 6);
  }
}
