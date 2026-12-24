import { T, canvas, texture, rng, TAU, flat, plane, colors } from './art.js';

// Tileable surface detail. The outer table and the ground use separate UV scales.
export function surface(id, base) {
  const c = canvas(768),
    rand = rng(538);
  c.fillStyle = base;
  c.fillRect(0, 0, 768, 768);
  const dot = (x, y, r, fill) => {
    c.fillStyle = fill;
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fill();
  };
  if (id === 'gingham') {
    c.fillStyle = '#ea173772';
    for (let j = 0; j < 768; j += 128) {
      c.fillRect(j, 0, 64, 768);
      c.fillRect(0, j, 768, 64);
    }
  } else if (id === 'water' || id === 'glass') {
    // Caustic bands wander at two spatial frequencies.
    const pix = c.getImageData(0, 0, 768, 768),
      p = pix.data;
    for (let y = 0; y < 768; y++)
      for (let x = 0; x < 768; x++) {
        const u = (x * TAU) / 768,
          v = (y * TAU) / 768;
        const a =
          Math.sin(4 * u + 1.2 * Math.cos(5 * v)) +
          Math.cos(6 * v + 0.9 * Math.sin(4 * u)) +
          0.33 * Math.sin(10 * u + 7 * v);
        const b = Math.sin(4 * v + Math.cos(6 * u)) + 0.75 * Math.cos(7 * u - Math.sin(3 * v));
        const f =
          Math.pow(Math.max(0, 1 - Math.abs(a) * 1.15), 5) * 60 +
          Math.pow(Math.max(0, 1 - Math.abs(b) * 1.15), 6) * 39 +
          9 * b;
        const i = (y * 768 + x) * 4;
        p[i] += f * 1.6;
        p[i + 1] += f;
        p[i + 2] += f * 0.81;
      }
    c.putImageData(pix, 0, 0);
  } else if (id === 'cheese' || id === 'meat' || id === 'sponge' || id === 'soil' || id === 'fuzz') {
    const pal = {
      cheese: ['#ffbd5a', '#ffc683', '#fffdf2', '#fff9e6', '#e58729'],
      meat: ['#951520', '#ff9b5c', '#ffc48a', '#d63012'],
      sponge: ['#d59446', '#fff2ce', '#b5723e'],
      soil: ['#462639', '#f8853a', '#271c32'],
      fuzz: ['#b066ac', '#ffffff', '#ffabcd'],
    }[id];
    for (let i = 0; i < 3000; i++) {
      const r = (i < 250 ? 80 : 16) * rand() + 2,
        x = rand() * 768,
        y = rand() * 768,
        col = pal[i % pal.length];
      for (const dx of [0, x < 384 ? 768 : -768])
        for (const dy of [0, y < 384 ? 768 : -768]) {
          if (x + dx < -r || x + dx > 768 + r || y + dy < -r || y + dy > 768 + r) continue;
          const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
          g.addColorStop(0, col + (i < 250 ? '80' : 'a0'));
          g.addColorStop(1, col + '00');
          dot(x + dx, y + dy, r, g);
        }
    }
    if (id === 'cheese')
      for (let i = 0; i < 250; i++) {
        const x = rand() * 760 + 4,
          y = rand() * 760 + 4,
          r = rand() ** 3 * 11 + 1.5;
        dot(x, y + r * 0.45, r * 1.24, '#fff7ddac');
        dot(x, y, r * 1.25, '#ff9d4560');
        dot(x, y, r * 0.8, '#cb640755');
      }
  } else if (id === 'tub' || id === 'tiles' || id === 'desk') {
    c.strokeStyle = '#ffffff55';
    c.lineWidth = 5;
    for (let i = 0; i <= 768; i += 192) c.strokeRect(i, 0, 192, 768);
    if (id !== 'desk') for (let i = 0; i <= 768; i += 192) c.strokeRect(0, i, 768, 192);
  } else if (id === 'cream') {
    for (let i = 0; i < 48; i++) {
      c.strokeStyle = i % 2 ? '#e098ae28' : '#fff8ef48';
      c.lineWidth = rand() * 9;
      c.beginPath();
      c.moveTo(0, i * 16);
      c.bezierCurveTo(300, i * 16 - 57, 530, i * 16 + 57, 768, i * 16);
      c.stroke();
    }
  }
  for (let i = 0; i < 18000; i++) {
    c.fillStyle = i % 2 ? '#ffffff1a' : '#2813170b';
    c.fillRect(rand() * 768, rand() * 768, 2, 2);
  }
  const tex = texture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  return tex;
}

export const radius = 1500;
export function paintLayer(parent, res = 1024) {
  const c = canvas(res),
    ratio = res / (radius * 2);
  c.translate(res / 2, res / 2);
  c.scale(ratio, ratio);
  const tex = new T.CanvasTexture(c.canvas);
  tex.generateMipmaps = false;
  tex.minFilter = T.LinearFilter;
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ink: { value: tex }, px: { value: 1 / res } },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v; uniform sampler2D ink; uniform float px;
    void main(){
      vec2 p=v+.00095*vec2(sin(157.*v.y+sin(v.x*44.)),sin(209.*v.x+v.y*41.));
      if(length(p-.5)>.5)discard;
      vec2 d=vec2(px*1.65,0.);
      vec4 s=texture2D(ink,p);
      float up=texture2D(ink,p+d.yx).a,lt=texture2D(ink,p-d).a;
      float dn=texture2D(ink,p-d.yx).a,rt=texture2D(ink,p+d).a;
      float edge=clamp(2.-up-lt,0.,1.);
      vec3 col=s.rgb*(.82+.08*sin(p.x*84.+p.y*65.)+.08*dn+.08*rt);
      col=mix(col,vec3(1.,.985,.91),.76*edge+.10*(1.-dn*rt));
      float shade=texture2D(ink,p+vec2(-.001,.0025)).a;
      gl_FragColor=vec4(mix(vec3(.16,.065,.12),col,s.a),max(s.a*.97,shade*.34));
    }`,
  });
  const sheet = plane(parent, m, 0, 1, 0, 3000, 3000);
  sheet.renderOrder = -3;
  let dirty = false;
  function stamp(x, y, r, o) {
    c.globalCompositeOperation = o < 0 ? 'destination-out' : 'source-over';
    c.fillStyle = colors[o] || '#fff';
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fill();
    dirty = true;
  }
  return {
    sheet,
    canvas: c.canvas,
    stamp,
    clear() {
      c.clearRect(-1501, -1501, 3002, 3002);
      dirty = true;
    },
    stamps(a) {
      for (let j = 0; j + 3 < a.length; j += 4) stamp(a[j], a[j + 1], a[j + 2], a[j + 3]);
    },
    flush() {
      if (dirty) tex.needsUpdate = true;
      dirty = false;
    },
    dispose() {
      sheet.geometry.dispose();
      m.dispose();
      tex.dispose();
      sheet.removeFromParent();
    },
  };
}
