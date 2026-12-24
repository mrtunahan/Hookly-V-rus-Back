import {
  T,
  TAU,
  group,
  mesh,
  ball,
  plane,
  box,
  ring,
  flat,
  batch,
  shadowMap,
  tube,
  dispose,
  clamp,
  disc,
  colors,
  canvas,
  texture,
} from './art.js';

// These timelines are pure presentation. The host decides victims, rewards and collision.
export const warningSeconds = 1.5;
const red = '#ff4736',
  gold = '#ffbf1b',
  ivory = '#fff6ce',
  dark = '#371e44';
function finger(p) {
  const skin = '#ffae83';
  const hand = group(p, 0, 32, 0);
  hand.rotation.x = -0.67;
  ball(hand, skin, 0, 82, 0, 57, 123, 54, 26);
  ball(hand, skin, 0, 195, 0, 62, 130, 57);
  ball(hand, '#ffcdba', 0, 52, 42, 38, 46, 14, 22);
  ball(hand, '#fff1dc', 0, 28, 51, 29, 15, 6);
  return hand;
}
function carriage(g) {
  for (let i = 0; i < 3; i++) {
    const x = i * 136;
    box(g, [red, '#209dea', gold][i], x, 45, 0, 123, 69, 87, 10);
    if (!i) {
      box(g, gold, x + 32, 105, 0, 59, 74, 76, 7);
      disc(g, dark, x - 34, 102, 0, 15, 60, 24);
    }
    for (let d of [-1, 1])
      for (let k of [-1, 1]) disc(g, dark, x + d * 36, 13, k * 43, 20, 11).rotation.x = Math.PI / 2;
  }
}
export function hazard(scene, event) {
  const root = group(scene),
    obj = group(root),
    model = group(obj),
    alert = group(root);
  const m = flat('#ff493a', { transparent: true, opacity: 0.5, depthWrite: false });
  const area = mesh(alert, new T.CircleGeometry(110, 52), m, 0, 3, 0);
  area.rotation.x = -Math.PI / 2;
  ring(alert, ivory, 0, 5, 0, 112, 3);
  for (let j = 0; j < 16; j++) {
    const a = (j * TAU) / 16;
    box(alert, j % 2 ? red : ivory, 113 * Math.sin(a), 5, 113 * Math.cos(a), 33, 4, 10, 1).rotation.y = a;
  }
  const shadow = plane(obj, shadowMap(), 0, 2, 0, 240, 213);
  const spin = ['drain', 'mutate', 'sizzle', 'sugar', 'rain', 'melt'];
  if (event === 'press' || event === 'tap') finger(model);
  // The Delete key rises from the surface during the warning, then sinks with the press.
  let del;
  if (event === 'press') {
    del = group(root);
    del.rotation.y = 0.21;
    box(del, red, 0, 0, 0, 172, 40, 133, 13);
    const cap = canvas(256, 128);
    cap.fillStyle = ivory;
    cap.font = 'bold 86px sans-serif';
    cap.textAlign = 'center';
    cap.fillText('DEL', 128, 96);
    const label = plane(
      del,
      flat('#fff', { map: texture(cap), transparent: true, depthWrite: false }),
      0,
      21,
      0,
      145,
      76
    );
    label.renderOrder = 1;
  }
  if (event === 'slice') {
    // The tip faces the camera. Keep the hand behind the topping.
    const wedge = group(model, -32, 0, 86);
    wedge.rotation.y = Math.PI - 0.41;
    mesh(wedge, new T.CylinderGeometry(204, 204, 24, 26, 1, false, -0.49, 0.98), '#d3802f', 0, 13, 0);
    mesh(wedge, new T.CylinderGeometry(195, 195, 12, 26, 1, false, -0.48, 0.96), '#ffce52', 0, 28, 0);
    tube(
      wedge,
      '#ea8732',
      [
        [-93, 32, 177],
        [-45, 35, 193],
        [0, 37, 198],
        [45, 35, 193],
        [93, 32, 177],
      ],
      19,
      20
    );
    for (const [x, z] of [
      [8, 65],
      [-31, 121],
      [26, 144],
    ]) {
      disc(wedge, '#c52b0b', x, 35, z, 24, 5);
      disc(wedge, '#f14a19', x, 38, z, 20, 2);
      for (let i = 0; i < 5; i++)
        ball(wedge, '#ff9746', x + 12 * Math.sin(i * 1.6), 40, z + 10 * Math.cos(i * 1.6), 3, 1, 2, 6);
    }
    for (const [x, z] of [
      [-17, 90],
      [47, 115],
      [-23, 157],
    ])
      ring(wedge, dark, x, 39, z, 9, 4);
    finger(group(model, 74, 37, -98)).scale.setScalar(0.82);
    for (let i = 0; i < 3; i++) ball(model, '#ffac79', i * 29 + 12, 26, -120 + i * 8, 18, 21, 38);
  }
  if (event === 'train') carriage(model);
  if (event === 'drain' || event === 'mutate') {
    disc(model, dark, 0, 4, 0, 54, 7);
    for (let k = 0; k < 3; k++) {
      const pts = Array.from({ length: 32 }, (_, j) => {
        const a = k * 2.094 + j * 0.13,
          r = 30 + j * 3.9;
        return [Math.cos(a) * r, 8 + j * 0.31, Math.sin(a) * r];
      });
      tube(model, event === 'drain' ? '#c0faff' : '#5bfb89', pts, 7, 32);
    }
  }
  if (event === 'wash' || event === 'rain' || event === 'melt' || event === 'sugar' || event === 'sizzle') {
    const c = { wash: '#7ae7ff', rain: '#67cff7', melt: '#ff8ca6', sugar: ivory, sizzle: '#ff7d22' }[event];
    for (let i = 0; i < 30; i++) {
      const a = i * 2.4,
        r = 20 + i * 3;
      ball(
        model,
        c,
        r * Math.sin(a),
        (i % 5) * 17 + 10,
        r * Math.cos(a),
        8 + (i % 4),
        i % 2 ? 19 : 10,
        9,
        10
      );
    }
    ring(model, c, 0, 8, 0, 124, 4);
  }
  if (event === 'gust' || event === 'belt') {
    for (let j = -3; j <= 3; j++) {
      const v = group(model, (j % 2) * 72 - 50, 18, j * 40);
      if (event === 'gust')
        tube(
          v,
          ivory,
          [
            [-110, 0, 0],
            [1, 0, 8],
            [61, 0, 1],
            [89, 0, -13],
            [67, 0, -22],
            [58, 0, -13],
          ],
          3.2
        );
      else {
        box(v, '#263246', 0, 0, 0, 244, 6, 27);
        tube(
          v,
          gold,
          [
            [-26, 8, -10],
            [0, 8, 0],
            [-26, 8, 10],
          ],
          4
        );
      }
    }
  }
  if (event === 'brush') {
    disc(model, '#feae33', 0, 172, 0, 17, 200);
    box(model, '#9ab4c5', 0, 85, 0, 113, 68, 30);
    for (let j = -5; j <= 5; j++) ball(model, j % 2 ? '#1eeac7' : '#1385ed', j * 10, 34, 0, 9, 36, 14);
    model.rotation.z = -0.5;
  }
  if (event === 'zip') {
    box(model, '#28325c', 0, 18, 0, 288, 16, 78);
    for (let i = -7; i <= 7; i++) box(model, ivory, 18 * i, 27, 8 * (i % 2), 14, 9, 30);
    box(model, gold, 100, 38, 0, 53, 16, 81, 6);
    ring(model, gold, 65, 49, 0, 31, 8);
  }
  batch(model);
  root.visible = false;
  const strings =
    event === 'slice'
      ? [1, 2, 3].map((i) => disc(obj, ivory, i * 18 - 39, 0, 65 - i * 16, 5 - i * 0.5, 1))
      : [];
  return {
    root,
    update(e, board) {
      root.visible = !!e && e.age >= 0 && e.age < 3.5;
      if (!root.visible) {
        if (board.keys) board.keys.press(null, 0);
        return 0;
      }
      const t = e.age,
        k = clamp((t - warningSeconds) / 2, 0, 1),
        power = Math.sin(Math.PI * k);
      root.position.set(e.x, 0, e.y);
      alert.visible = t < warningSeconds;
      alert.scale.setScalar(1 + 0.045 * Math.sin(t * 18));
      m.opacity = 0.23 + 0.17 * Math.sin(t * 16);
      if (del) {
        del.position.y = 24 - Math.max(0, power - 0.6) * 64;
        del.scale.setScalar(Math.min(1, t * 5, (3.5 - t) * 6));
      }
      obj.visible = !alert.visible;
      obj.scale.setScalar(Math.min(1, Math.max(0.01, power * 4)));
      if (event === 'press' || event === 'tap') {
        model.position.y = 222 * (1 - power) ** 2;
        shadow.material.opacity = power;
        board.keys?.press(e, Math.max(0, (power - 0.6) * 2.5));
      } else if (event === 'slice') {
        model.position.y = 150 * power;
        model.rotation.x = power * 0.16;
        strings.forEach((o) => {
          o.scale.y = 150 * power;
          o.position.y = 75 * power;
        });
      } else if (spin.includes(event)) {
        model.rotation.y = k * TAU * 1.8;
        if (event === 'rain') model.position.y = 200 * (1 - k);
      } else obj.position.x = 660 * (0.5 - k);
      if (event === 'gust' || event === 'brush') obj.position.x *= -1;
      return power;
    },
    dispose() {
      dispose(root);
    },
  };
}

export function effects(scene) {
  const all = group(scene),
    items = [],
    transform = new T.Matrix4();
  const follow = ['shield', 'ghost', 'pull', 'dash', 'speed', 'ring'];
  function add(x, y, team, type, life = 1.05) {
    const g = group(all, x, 12, y),
      c = colors[team] || ivory;
    const speed = type === 'dash' || type === 'speed',
      small = type === 'light';
    if (type === 'shield' || type === 'ghost') {
      const bubble = ball(
        g,
        new T.MeshPhongMaterial({ color: '#a1eaff', transparent: true, opacity: 0.32, depthWrite: false }),
        0,
        52,
        0,
        110
      );
      bubble.renderOrder = 4;
    }
    let beacon;
    if (type === 'beacon') {
      beacon = group(g, 0, 0, -104);
      disc(beacon, c, 0, 7, 0, 37, 14, 31);
      disc(beacon, ivory, 0, 54, 0, 18, 84, 11);
      disc(beacon, c, 0, 96, 0, 24, 9);
      mesh(beacon, new T.OctahedronGeometry(31), gold, 0, 132, 0);
      ring(beacon, ivory, 0, 132, 0, 42, 3);
      batch(beacon);
    }
    const hoops = [];
    const count = small ? 0 : speed ? 1 : 3;
    for (let i = 0; i < count; i++)
      hoops.push(
        ring(
          g,
          flat(i === 1 ? c : '#fffbe3', { transparent: true, opacity: 0.95, depthWrite: false }),
          0,
          11 + i * 3,
          0,
          82,
          3 - i * 0.3
        )
      );
    // A burst is one draw even when all 16 particles are active.
    const sparks = new T.InstancedMesh(new T.OctahedronGeometry(1), flat('#fff'), small ? 6 : 16);
    for (let i = 0; i < sparks.count; i++) sparks.setColorAt(i, new T.Color(i % 2 ? c : '#fff2a3'));
    sparks.frustumCulled = false;
    g.add(sparks);
    items.push({ g, type, team, hoops, sparks, speed, beacon, small, t: 0, life });
  }
  return {
    add,
    update(dt, actors) {
      for (let j = items.length - 1; j >= 0; j--) {
        const f = items[j],
          k = (f.t += dt) / f.life;
        if (k >= 1) {
          dispose(f.g);
          items.splice(j, 1);
          continue;
        }
        const travel = f.type === 'pull' ? 1 - k : k;
        if (follow.includes(f.type)) {
          const lead = actors.find((a) => a.team === f.team);
          if (lead) f.g.position.set(lead.x, 7, lead.y);
        }
        if (f.beacon) {
          f.beacon.scale.setScalar(Math.min(1, 6 * Math.sin(k * Math.PI)));
          f.beacon.rotation.y = k * TAU;
        }
        f.hoops.forEach((o, i) => {
          const r =
            f.type === 'ring'
              ? 1.68 - 0.25 * i + 0.12 * Math.sin(12 * k)
              : f.type === 'shield'
                ? 1.1 + 0.08 * i
                : Math.max(0.03, travel * 3 - 0.29 * i + 0.43);
          o.scale.setScalar(r);
          o.material.opacity = (1 - k) * 0.89;
        });
        for (let i = 0; i < f.sparks.count; i++) {
          const a = (i * TAU) / f.sparks.count + k * (f.type === 'pull' ? 5 : 2);
          const r = f.type === 'ring' ? 136 : f.small ? travel * 58 : 60 + travel * 150;
          const size = (i % 3 ? 5 : 9) * (1 - k),
            h = Math.sin(k * Math.PI) * 60;
          if (f.speed) {
            transform
              .makeScale(size * 0.6, size * 0.6, size * 9)
              .setPosition(((i % 8) - 3.5) * 23, h, 66 + ((i * 117 + 440 * k) % 180));
          } else {
            transform.makeScale(size, size, size).setPosition(Math.cos(a) * r, h, Math.sin(a) * r);
          }
          f.sparks.setMatrixAt(i, transform);
        }
        f.sparks.instanceMatrix.needsUpdate = true;
      }
    },
    clear() {
      for (const f of items) dispose(f.g);
      items.length = 0;
    },
  };
}
