import {
  T,
  TAU,
  mesh,
  ball,
  tube,
  batch,
  group,
  flat,
  gloss,
  texture,
  canvas,
  colors,
  shadowMap,
  plane,
} from './art.js';

export const expressions = ['happy', 'afraid', 'smug', 'alert', 'ready', 'dizzy', 'winner', 'blink', 'baby'];
function faceArt(mood) {
  const c = canvas(384);
  c.scale(2, 2);
  function ellipse(x, y, w, h, col, a = 0) {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(x, y, w, h, a, 0, TAU);
    c.fill();
  }
  function stroke(d, w = 5, col = '#512036') {
    c.strokeStyle = col;
    c.lineCap = c.lineJoin = 'round';
    c.lineWidth = w;
    c.stroke(new Path2D(d));
  }
  const baby = mood === 'baby',
    small = mood === 'afraid' || mood === 'alert',
    mean = mood === 'smug' || mood === 'ready';
  const mirror = mood === 'afraid' ? -1 : 1;
  for (const dir of [-1, 1]) {
    c.save();
    c.translate(96 + dir * 36, 75);
    const blush = c.createRadialGradient(dir * 27, 37, 2, dir * 27, 37, 22);
    blush.addColorStop(0, '#ff7887');
    blush.addColorStop(1, '#ff668600');
    ellipse(dir * 27, 37, 23, 15, blush);
    if (mood === 'blink') stroke('M-19 5 Q0 -10 19 5', 8);
    else if (mood === 'dizzy') stroke('M-14 -14 L14 14 M14 -14 L-14 14', 9);
    else if (mood !== 'winner') {
      const eye = c.createLinearGradient(0, -34, 0, 34);
      eye.addColorStop(0, '#ffffff');
      eye.addColorStop(0.65, '#fffceb');
      eye.addColorStop(1, '#e7bdc6');
      ellipse(0, 1, baby ? 31 : 29, 35, '#6e192a55', dir * 0.08);
      ellipse(0, -1, 29, 34, eye, dir * 0.08);
      const px = -dir * 6 + mirror * 5,
        py = small ? -6 : -3,
        s = small ? 14 : 20;
      const iris = c.createLinearGradient(0, -22, 0, 20);
      iris.addColorStop(0, '#200e20');
      iris.addColorStop(0.72, '#451725');
      iris.addColorStop(1, '#a04c19');
      ellipse(px, py, s, s * 1.16, iris);
      ellipse(px - 4, py - 10, s * 0.37, s * 0.4, 'white');
      ellipse(px + 6, py - 1, 2.8, 2.8, '#fffaef');
    }
    if (!baby && mood !== 'winner' && mood !== 'dizzy') {
      c.scale(dir, 1);
      const brow = mean
        ? 'M-23 -18 Q-6 -23 16 -41'
        : small
          ? 'M-12 -48 Q0 -45 16 -40'
          : 'M-10 -44 Q2 -53 14 -45';
      stroke(brow, mean ? 11 : 7, '#401427');
    }
    c.restore();
  }
  if (mood === 'winner') {
    c.fillStyle = '#251736';
    c.fill(
      new Path2D('M26 50 H166 L159 88 Q151 111 120 100 Q105 94 101 70 H91 Q87 94 70 100 Q40 111 33 88Z')
    );
    stroke('M42 78 L57 61 M57 82 L76 61 M115 80 L132 61 M129 86 L150 61', 5, '#a5e9ff');
  }
  if (small || mood === 'dizzy') {
    ellipse(96, 137, small ? 16 : 12, small ? 22 : 10, '#501022');
    ellipse(97, 150, 10, 6, '#fa5568');
  } else if (mood === 'smug' || baby)
    stroke(baby ? 'M78 124 Q95 146 114 124' : 'M67 135 Q102 153 128 119', baby ? 9 : 7);
  else {
    const mouth = new Path2D('M59 117 Q94 119 130 110 C153 110 125 170 98 168 C67 167 42 116 59 117');
    c.fillStyle = '#4a1021';
    c.fill(mouth);
    c.save();
    c.clip(mouth);
    ellipse(95, 168, 31, 22, '#fb3e57');
    ellipse(89, 153, 14, 5, '#ff7788');
    c.fillStyle = '#fffaf2';
    c.beginPath();
    c.roundRect(88, 105, 18, 24, 5);
    c.fill();
    c.restore();
  }
  return texture(c);
}
export function faceSet() {
  return Object.fromEntries(expressions.map((k) => [k, faceArt(k)]));
}

// All six profiles have their own silhouette even with the facial layer hidden.
export function makeLeader(kind, team, faces) {
  const root = new T.Group(),
    body = group(root),
    shell = group(body);
  const hue = colors[team],
    warm = new T.Color(hue).lerp(new T.Color('#ffef84'), 0.13);
  const skin = gloss(hue, { shininess: 60, specular: 0x8e8983 });
  const hi = gloss(warm, { shininess: 48, specular: 0x847273 });
  const round = kind === 0,
    curly = kind === 5,
    ghost = kind === 2,
    spiky = kind === 1;
  ball(shell, skin, 0, 0, 0, 1, ghost ? 1.1 : 1, 0.95, 36);
  const n = [11, 13, 6, 8, 9, 8][kind];
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n + 0.12,
      x = Math.cos(a),
      y = Math.sin(a),
      arm = group(shell);
    arm.rotation.z = a;
    if (round || spiky) {
      const l = 1.25 + Math.cos(i * 4) * 0.07;
      const peg = mesh(
        arm,
        new T.CylinderGeometry(spiky ? 0.024 : 0.09, 0.135, l - 0.84, 10),
        skin,
        (l + 0.84) / 2,
        0,
        0
      );
      peg.rotation.z = -Math.PI / 2;
      ball(arm, hi, l, 0, 0, spiky ? 0.09 : 0.16, spiky ? 0.075 : 0.16, spiky ? 0.085 : 0.16, 12);
    } else if (curly) {
      tube(
        arm,
        skin,
        [
          [0.84, 0, 0],
          [1.16, 0, 0],
          [1.36, 0.08, 0],
          [1.36, 0.27, 0],
          [1.18, 0.3, 0],
          [1.17, 0.19, 0],
        ],
        0.085,
        16
      );
      ball(arm, hi, 1.17, 0.19, 0, 0.095);
    } else if (ghost) {
      if (y < -0.25) ball(shell, skin, x * 0.92, -0.77, 0, 0.36, 0.44, 0.34);
      else if (y > 0.3) {
        tube(
          arm,
          skin,
          [
            [0.75, 0, 0],
            [1.15, 0, 0],
            [1.28, 0.09, 0],
          ],
          0.07
        );
        ball(arm, hi, 1.28, 0.09, 0, 0.14);
      }
    } else if (kind === 3) {
      const facet = mesh(arm, new T.DodecahedronGeometry(0.35), hi, 0.97, 0, -0.04);
      facet.scale.set(0.95, 1.08, 1);
      ball(arm, '#ffe39a', 1.1, 0, 0.25, 0.08);
    } else {
      const d = i % 2 ? -1 : 1;
      tube(
        arm,
        skin,
        [
          [0.8, 0, 0],
          [1.12, 0.11 * d, 0],
          [1.36, -0.05 * d, 0],
        ],
        0.09
      );
      const cup = ball(arm, hi, 1.38, -0.05 * d, 0, 0.1, 0.205, 0.185);
      cup.rotation.z = -0.24 * d;
      ball(arm, '#ff92aa', 1.41, -0.05 * d, 0.075, 0.07, 0.125, 0.13);
    }
  }
  for (const [x, y, r] of [
    [-0.47, 0.63, 0.052],
    [-0.33, 0.72, 0.075],
    [0.68, 0.39, 0.045],
    [0.73, 0.25, 0.025],
  ]) {
    ball(shell, hi, x, y, Math.sqrt(1 - x * x - y * y) * 0.94, r, r, r * 0.65, 10);
  }
  batch(shell);
  // Rim glint plus soft colour bounce, without a post-processing pass.
  for (const o of shell.children)
    o.material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      float rim = pow(1.0-max(dot(normal, normalize(vViewPosition)),0.0), 3.0);
      outgoingLight += rim*vec3(.85,.66,.49)+diffuseColor.rgb*.12;
      #include <opaque_fragment>`
      );
    };
  const m = flat('white', { map: faces.happy, transparent: true, depthWrite: false });
  const face = mesh(body, new T.PlaneGeometry(1.85, 1.85), m, 0, -0.09, 1.01);
  face.renderOrder = 5;
  const sh = plane(root, shadowMap(), 0.035, -1, 0.18, 3.45, 2.95);
  return {
    root,
    body,
    face,
    sh,
    kind,
    team,
    ghost(enabled) {
      // Keep the player's expression readable while the body fades.
      if (enabled === !sh.visible) return;
      sh.visible = !enabled;
      m.opacity = enabled ? 0.74 : 1;
      for (const part of shell.children) {
        const skin = part.material;
        skin.transparent = enabled;
        skin.opacity = enabled ? 0.19 : 1;
        skin.depthWrite = !enabled;
        skin.needsUpdate = true;
      }
    },
    pose(t, scale, mood = 'happy', look = 0, hop = 0) {
      const blink = (t + 0.75 + team * 0.83) % 4.8 < 0.105 && mood !== 'baby';
      m.map = faces[blink ? 'blink' : mood] || faces.happy;
      face.position.x = look * 0.1;
      root.scale.setScalar(scale);
      const bounce = Math.abs(Math.sin(3.1 * t + team)) * 0.054 + hop;
      body.position.y = bounce;
      body.scale.set(1 - bounce * 0.25, 1 + bounce * 0.28, 1);
      body.rotation.z = Math.sin(2 * t + team) * 0.043 - look * 0.06;
      sh.material.opacity = 0.92 - bounce * 0.6;
    },
  };
}
export function lightRig(scene) {
  scene.add(new T.HemisphereLight(0xfff8ff, 0xffb7bf, 1.57));
  const light = (c, v, x, y, z) => {
    const l = new T.DirectionalLight(c, v);
    l.position.set(x, y, z);
    scene.add(l);
  };
  light(0xfff9ea, 2.22, -4, 9, 4);
  light(0xfffdff, 2.38, 4, 6, -6);
}
