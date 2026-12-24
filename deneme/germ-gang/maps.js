import {
  T,
  TAU,
  group,
  gloss,
  flat,
  ball,
  plane,
  disc,
  ring,
  box,
  tube,
  batch,
  dispose,
  shadowMap,
  rng,
} from './art.js';
import { surface, radius } from './surfaces.js';
import {
  mint,
  red,
  white,
  blue,
  yellow,
  pink,
  ink,
  rainbow,
  keyboard,
  leaf,
  berry,
  cream,
  candle,
  duck,
  foam,
  bubbles,
  panProp,
  donut,
  block,
  appIcon,
  ice,
  sushi,
  micro,
} from './props.js';
export const maps = [
  ['keyboard', 'desk', '#242346', '#211642', 'press'],
  ['pizza', 'cheese', '#ffe5ad', '#fffbf1', 'slice'],
  ['bath', 'water', '#5ecafa', '#b6e3f6', 'drain'],
  ['cake', 'cream', '#ffc8da', '#a682d5', 'gust'],
  ['donut', 'tiles', '#a6dadf', '#ffc993', 'sugar'],
  ['pan', 'iron', '#494863', '#d4ab7e', 'sizzle'],
  ['train', 'desk', '#edc18c', '#68a483', 'train'],
  ['phone', 'screen', '#4044a1', '#ffb580', 'tap'],
  ['ice', 'cream', '#ffd5dc', '#81c8fe', 'melt'],
  ['sink', 'tiles', '#b7e5df', '#78b2d0', 'wash'],
  ['palette', 'desk', '#f3d79e', '#8589b2', 'brush'],
  ['garden', 'soil', '#864a37', '#8cc677', 'rain'],
  ['sushi', 'desk', '#f7d190', '#2c555b', 'belt'],
  ['plush', 'fuzz', '#efb58a', '#9ccfd2', 'zip'],
  ['lab', 'glass', '#295b88', '#141c48', 'mutate'],
].map(([id, surface, base, sky, event]) => ({ id, surface, base, sky, event, radius }));

export function createBoard(scene, id) {
  const def = maps.find((m) => m.id === id);
  const root = group(scene),
    solid = group(root),
    random = rng(2689),
    flames = [];
  const table = surface(id === 'pizza' ? 'gingham' : 'tiles', def.sky);
  table.repeat.set(9, 9);
  plane(root, flat('#fff', { map: table }), 0, -113, 0, 6000, 6000);
  const tex = surface(def.surface, id === 'bath' ? '#5ecafa' : def.base);
  tex.repeat.set(5, 5);
  disc(root, flat('white', { map: tex }), 0, id === 'keyboard' ? -100 : -50, 0, 1500, 100, 1500, 108);
  // Cylinder top UVs are radial Cartesian across the disk.
  const sh = shadowMap();
  function shade(x, z, r = 90, d = r * 0.8) {
    const s = plane(solid, sh, x + 5, 1.75, z + 8, r * 2.7, d * 2.7);
    s.renderOrder = -2;
  }
  const wall = (col, w = 40, h = 10) => ring(solid, col, 0, h, 0, 1498, w);
  let keys, meat, boat, water;
  if (id === 'keyboard') keys = keyboard(group(root));
  if (id === 'pizza') {
    wall('#b24b19', 63, -28);
    wall('#f59638', 53, 4);
    meat = flat('white', { map: surface('meat', '#dc361a') });
    for (let j = 0; j < 50; j++) {
      const a = (j * TAU) / 50;
      ball(solid, '#f99939', 1498 * Math.cos(a), 15, 1498 * Math.sin(a), 70, 48, 74, 10);
    }
    for (let j = 0; j < 8; j++) {
      const a = (j * TAU) / 8 + 0.45;
      tube(
        solid,
        '#da7337',
        [
          [0, -3, 0],
          [740 * Math.cos(a), -3, 740 * Math.sin(a)],
          [1480 * Math.cos(a), -3, 1480 * Math.sin(a)],
        ],
        3.5,
        4
      );
    }
  } else if (id === 'bath' || id === 'sink') {
    wall(white);
    wall('#b3dfec', 28, 35);
    water = tex;
    if (id === 'bath') {
      boat = duck(root, -75, -383);
      const steel = gloss('#90b3ce', { specular: 0xffffff, shininess: 10 });
      tube(
        solid,
        steel,
        [
          [141, 0, -591],
          [141, 140, -572],
          [141, 155, -470],
          [141, 92, -454],
        ],
        21,
        30
      );
      disc(solid, '#aeedff', 141, 46, -454, 10, 92);
      ring(solid, '#c7faff', 141, 3, -454, 51, 2);
      ring(solid, '#d9fcff', 141, 3, -454, 35, 2);
    } else {
      disc(solid, ink, 0, 1, -374, 93, 2);
      ring(solid, '#9daaca', 0, 8, -374, 89, 10);
      for (let i = -2; i <= 2; i++)
        box(solid, '#bdcedd', i * 30, 6, -374, 12, 6, Math.sqrt(88 ** 2 - (i * 30) ** 2) * 2, 2);
    }
  } else if (id === 'cake') {
    wall('#fff2da', 48);
    for (const [i, x] of [-154, 0, 154].entries()) {
      const z = i === 1 ? -362 : -408;
      shade(x, z, 55);
      cream(solid, x, z, 49);
      const holder = group(root, x, 48, z);
      flames.push(candle(holder, 0, 0, [blue, pink, mint][i]));
    }
    for (let i = 0; i < 370; i++) {
      const x = random() * 3000 - 1500,
        z = random() * 3000 - 1500;
      if (Math.hypot(x, z) < 1450) box(solid, rainbow[i % 6], x, 3, z, 5, 5, 16, 2).rotation.y = i;
    }
  } else if (id === 'pan') {
    wall('#1a142b', 68, 20);
    panProp(solid, 0, -352);
  } else if (id === 'train') {
    for (const r of [330, 395]) ring(solid, '#754632', 0, 4, 0, r, 6);
    for (let i = 0; i < 46; i++)
      box(
        solid,
        '#714425',
        362 * Math.sin(i * 0.137),
        1,
        362 * Math.cos(i * 0.137),
        24,
        5,
        117,
        1
      ).rotation.y = i * 0.137;
  } else if (id === 'phone') {
    wall('#1b1b2d', 30);
    box(solid, '#120f27', 0, 3, -460, 230, 10, 51, 5);
    disc(solid, blue, 85, 10, -460, 14, 5);
    for (let j = 0; j < 4; j++) appIcon(solid, (j - 1.5) * 131, -326, j);
  } else if (id === 'lab') {
    wall('#43e7fd', 10);
    for (let j = 0; j < 47; j++) {
      const a = j * 0.3;
      for (let k = 0; k < 2; k++)
        ball(
          solid,
          k ? pink : mint,
          (j - 23) * 21,
          30 + Math.cos(a) * 18,
          -370 + Math.sin(a + k * Math.PI) * 45,
          12
        );
      if (j % 2 === 0)
        box(
          solid,
          '#acccff',
          (j - 23) * 21,
          30 + Math.cos(a) * 18,
          -370,
          8,
          8,
          Math.abs(Math.sin(a)) * 90,
          1
        );
    }
  } else if (id === 'garden') {
    wall('#ce6039', 47);
  } else if (id === 'sushi') {
    for (let k = -2; k < 3; k++) box(solid, '#554850', 0, 0.1, k * 640 - 363, 2250, 1, 220, 0);
  } else if (id === 'plush') {
    for (let d of [-1, 1]) {
      ball(solid, '#f4a378', 185 * d, 14, -417, 110, 65, 121);
      ball(solid, '#f6baa8', 185 * d, 41, -406, 72, 46, 79);
      ball(solid, ink, 86 * d, 29, -301, 29);
      ball(solid, 'white', 86 * d - 8, 51, -295, 10);
    }
    ball(solid, '#fff2d6', 0, 20, -239, 72, 36, 51);
    ball(solid, ink, 0, 60, -250, 26, 17, 21);
  } else if (id === 'palette') {
    wall('#ae6649', 40);
  }
  // Keep outlying decorations in separate batches so the camera can cull them.
  const landmarks = [],
    tiles = new Map();
  function tile(x, z) {
    if (Math.hypot(x, z) < 600) return solid;
    const key = Math.round(x / 560) + ':' + Math.round(z / 560);
    if (!tiles.has(key)) tiles.set(key, group(root));
    return tiles.get(key);
  }
  function prop(x, z, i) {
    if (id === 'keyboard') return;
    const a = group(tile(x, z), x, 0, z);
    a.rotation.y = random() * 0.7 - 0.35;
    landmarks.push({ x, y: z, variant: i });
    shade(x, z, 67);
    if (id === 'pizza') {
      if (i % 5 === 0) {
        disc(a, '#b12e16', 0, 7, 0, 89, 14);
        disc(a, meat, 0, 15, 0, 87, 4);
        ring(a, '#e84b22', 0, 16, 0, 84, 3);
        for (let j = 0; j < 34; j++) {
          const r = random() * 77,
            t = j * 2.4;
          ball(
            a,
            j % 3 ? '#f07847' : '#b32b18',
            r * Math.cos(t),
            17,
            r * Math.sin(t),
            random() * 5 + 1,
            1,
            random() * 5 + 1,
            6
          );
        }
      } else if (i % 5 === 1 || i % 5 === 4) {
        ring(a, '#271725', 0, 15, 0, 29, 13);
        ring(a, '#492b29', 0, 25, 0, 29, 10);
      } else if (i % 5 === 2) leaf(a, 0, 10, 0, 64, 0.83);
      else {
        box(a, '#f9daaf', 0, 10, 17, 39, 20, 69, 9);
        ball(a, '#e1a667', 0, 9, -14, 59, 18, 39);
        ball(a, '#f2c98c', 0, 13, -16, 52, 17, 31);
        for (const d of [-1, 1]) ball(a, '#824125', d * 29, 19, 6, 13, 6, 15);
      }
    } else if (id === 'cake') {
      if (i % 2 === 0) cream(a, 0, 0, 56);
      else berry(a, 0, 0, 1.24);
    } else if (id === 'bath' || id === 'sink') {
      if (i % 4 === 0) box(a, '#ff9cae', 0, 20, 0, 158, 52, 89, 27);
      else if (i % 4 === 1) bubbles(a, 0, 0, 41);
      else foam(a, 0, 0, random);
    } else if (id === 'donut') donut(a, 0, 0, i);
    else if (id === 'pan') {
      if (i % 3 === 0) panProp(a, 0, 0);
      else if (i % 3 === 1) box(a, '#ffe059', 0, 18, 0, 88, 37, 68, 9);
      else {
        disc(a, '#ee4024', 0, 9, 0, 53, 18);
        ring(a, '#fb8e45', 0, 19, 0, 36, 7);
        leaf(a, 0, 25, 0, 20, 0.36);
      }
    } else if (id === 'train') block(a, 0, 0, i);
    else if (id === 'phone') appIcon(a, 0, 0, i);
    else if (id === 'ice') ice(a, 0, 0, i);
    else if (id === 'palette') {
      ball(a, rainbow[i % 6], 0, 10, 0, 68, 14, 59);
      ball(a, rainbow[i % 6], 42, 7, 39, 23, 9, 26);
      if (i % 2 === 0) ball(a, rainbow[i % 6], 81, 4, -11, 10, 7, 8);
    } else if (id === 'garden') {
      for (let k = 0; k < 5; k++)
        leaf(a, 30 * Math.cos(k * 1.26), 16, 30 * Math.sin(k * 1.26), 51, 1.57 - k * 1.26);
      for (let j = 0; j < 7; j++)
        ball(a, i % 2 ? pink : white, 20 * Math.cos(j * 0.9), 39, 20 * Math.sin(j * 0.9), 14, 15, 15, 10);
      ball(a, yellow, 0, 52, 0, 17);
    } else if (id === 'sushi') sushi(a, 0, 0, i);
    else if (id === 'plush') {
      disc(a, rainbow[i % 6], 0, 14, 0, 64, 24);
      ring(a, white, 0, 25, 0, 52, 4);
      for (const d of [-1, 1]) for (const dz of [-1, 1]) disc(a, ink, d * 15, 27, dz * 15, 8, 4);
    } else micro(a, 0, 0, i);
  }
  // Set dressing leaves a clear central line for the three leaders in the selection shot.
  const central = {
    pizza: [
      [-12, -378, 0],
      [-216, -273, 1],
      [175, 271, 2],
      [241, 49, 3],
      [124, 452, 0],
      [-263, 177, 0],
      [131, -276, 2],
    ],
    cake: [
      [-254, -341, 1],
      [238, -269, 3],
      [243, 212, 0],
      [181, 316, 1],
      [-272, 274, 0],
      [-186, 531, 1],
      [235, 424, 0],
    ],
    bath: [
      [-238, -300, 2],
      [237, -355, 2],
      [240, 134, 0],
      [154, 324, 1],
      [-234, 59, 1],
      [-243, 361, 2],
      [222, 458, 2],
    ],
    phone: [
      [240, 143, 2],
      [-239, 224, 4],
      [147, 401, 3],
      [-2, 490, 5],
    ],
    sushi: [
      [-177, -362, 1],
      [57, -362, 2],
      [202, 264, 1],
      [-245, 262, 2],
    ],
  };
  const accents = central[id] || [
    [-255, 83, 0],
    [241, 165, 1],
    [-201, -455, 2],
    [204, -480, 3],
    [154, 423, 4],
    [-249, 403, 5],
  ];
  for (const a of accents) prop(...a);
  if (
    ['garden', 'sink', 'plush', 'train', 'pan', 'lab', 'phone', 'keyboard'].indexOf(id) === -1 &&
    !central[id]
  )
    prop(0, -341, 4);
  for (let i = 0; i < 48; i++) {
    const r = 716 + Math.floor(i / 16) * 322,
      a = i * 2.4;
    prop(Math.cos(a) * r, Math.sin(a) * r, i);
  }
  batch(solid);
  for (const g of tiles.values()) batch(g);
  return {
    root,
    id,
    event: def.event,
    keys,
    landmarks,
    flames,
    update(t, gust = 0) {
      if (boat) {
        boat.position.y = 3 * Math.sin(t * 2);
        boat.rotation.z = 0.05 * Math.sin(t);
      }
      if (water) {
        water.offset.set(0.004 * t, Math.sin(0.72 * t) * 0.008);
      }
      flames.forEach((f, i) => {
        f.rotation.z = -0.14 + 0.11 * Math.sin(6 * t + i) - gust;
        f.scale.y = 1 + 0.12 * Math.sin(10 * t + i) - gust * 0.6;
      });
    },
    dispose: () => dispose(root),
  };
}
