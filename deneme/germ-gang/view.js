import { T, TAU, canvas, colors, texture, clamp, dispose, flat } from './art.js';
import { createBoard } from './maps.js';
import { makeLeader, faceSet, lightRig } from './germs.js';
import { paintLayer } from './surfaces.js';
import { effects, hazard } from './effects.js';

const pitch = Math.PI / 3,
  cos = Math.cos(pitch),
  sin = Math.sin(pitch);
const capacity = 1200;

// One instanced, lit billboard pass for all followers, regardless of team.
function flock(scene, atlas) {
  const g = new T.PlaneGeometry(1, 1),
    index = new T.InstancedBufferAttribute(new Float32Array(capacity * 2), 2);
  g.setAttribute('tile', index);
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { atlas: { value: atlas }, clock: { value: 0 } },
    vertexShader: `attribute vec2 tile;varying vec2 v;varying vec2 local;varying float light;
      uniform float clock;
      void main(){
        v=(mix(vec2(.007),vec2(.993),uv)+vec2(tile.x,5.-tile.y))/vec2(8.,6.);
        local=uv;
        vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        light=.96+.08*sin(clock*3.+p.x*.025);
        p.xy+=position.xy*instanceMatrix[0].x;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader: `uniform sampler2D atlas;varying vec2 v;varying vec2 local;varying float light;
      void main(){
        vec4 px=texture2D(atlas,v);
        float sh=max(0.,1.-length((local-vec2(.49,.14))*vec2(2.4,6.)))*.55;
        if(px.a+sh<.04)discard;
        gl_FragColor=vec4(mix(vec3(.22,.06,.20),px.rgb*light,px.a),max(sh,px.a));
      }`,
  });
  atlas.generateMipmaps = false;
  atlas.minFilter = T.LinearFilter;
  const o = new T.InstancedMesh(g, m, capacity),
    matrix = new T.Matrix4();
  o.frustumCulled = false;
  o.renderOrder = 3;
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(o);
  return {
    o,
    draw(actors, t, limit, visible) {
      let j = 0;
      for (const a of actors) {
        const list = a.babies || [],
          n = Math.min(list.length, limit);
        for (let i = 0; i < n && j < capacity; i++) {
          const p = list[i],
            size = p.size || a.size * 0.62;
          if (!visible(p.x, p.y, size)) continue;
          const y = size * (0.29 + 0.15 * Math.abs(Math.sin(t * 5 + i * 1.7)));
          matrix.makeScale(size, 1, 1).setPosition(p.x, y, p.y);
          o.setMatrixAt(j, matrix);
          index.setXY(j, a.team, a.kind);
          j++;
        }
      }
      o.count = j;
      index.needsUpdate = true;
      o.instanceMatrix.needsUpdate = true;
      m.uniforms.clock.value = t;
    },
  };
}

function orbMap() {
  const c = canvas(128),
    g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [i, k] of [
    [0, 'white'],
    [0.16, '#ccffff'],
    [0.27, '#33d1ff'],
    [0.32, '#0762a8'],
    [0.35, 'white'],
    [0.4, '#36cbffd0'],
    [1, '#0ab4ff00'],
  ])
    g.addColorStop(i, k);
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  c.fillStyle = 'white';
  c.beginPath();
  c.arc(55, 53, 7, 0, TAU);
  c.fill();
  return texture(c);
}
function pearls(scene) {
  const g = new T.PlaneGeometry(1, 1);
  g.rotateX(-pitch);
  const m = flat('#fff', { transparent: true, map: orbMap(), depthWrite: false });
  const o = new T.InstancedMesh(g, m, 500),
    mat = new T.Matrix4();
  o.renderOrder = 2;
  o.frustumCulled = false;
  scene.add(o);
  return {
    draw(list, t, visible) {
      let j = 0;
      for (const s of list) {
        if (j >= 500 || !visible(s.x, s.y, 28)) continue;
        const r = (s.size || 54) * (1 + 0.09 * Math.sin(t * 3 + j));
        mat.makeScale(r, r, r).setPosition(s.x, 16 + Math.sin(t * 4 + j) * 5, s.y);
        o.setMatrixAt(j++, mat);
      }
      o.count = j;
      o.instanceMatrix.needsUpdate = true;
    },
  };
}

export async function createView(target) {
  const gl = new T.WebGLRenderer({
    canvas: target,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 8000);
  cam.rotation.x = -pitch;
  scene.background = new T.Color('#24163d');
  lightRig(scene);
  const atlas = await new T.TextureLoader().loadAsync(new URL('./assets/babies.webp', import.meta.url).href);
  const babies = flock(scene, atlas),
    lights = pearls(scene),
    faces = faceSet(),
    heroes = new Map();
  const paint = paintLayer(scene),
    fx = effects(scene);
  let board,
    trap,
    w,
    h,
    quality = 'auto',
    low = false,
    level = 1,
    score = 0;
  function resize(q = quality) {
    if (q !== quality) {
      quality = q;
      level = 1;
      score = 0;
    }
    low = q === 'low' || (q === 'auto' && level === 0);
    const ratio = Math.min(
      devicePixelRatio,
      low ? 1 : q === 'high' ? 2 : 1.6,
      1800 / Math.max(innerWidth, innerHeight)
    );
    gl.setPixelRatio(ratio);
    gl.setSize(innerWidth, innerHeight, false);
  }
  resize();
  function setMap(id) {
    if (id !== board?.id) {
      trap?.dispose();
      board?.dispose();
      board = createBoard(scene, id);
      trap = hazard(scene, board.event);
    }
    board.keys?.reset();
    paint.clear();
    fx.clear();
  }
  function frame({ actors, orbs = [], time, dt, camera, warning, stress = false }) {
    if (quality === 'auto' && !stress) {
      score = clamp(score + (dt > 0.028 ? 1 : -0.4), 0, 100);
      if (level === 1 && score > 80) {
        level = 0;
        resize();
      }
    }
    const aspect = innerWidth / innerHeight;
    w = (camera.span || 650) * Math.max(1, aspect * 1.06);
    h = w / aspect;
    cam.left = -w / 2;
    cam.right = w / 2;
    cam.top = h / 2;
    cam.bottom = -h / 2;
    cam.position.set(camera.x, 3200 * sin, camera.y + 3200 * cos);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    const inside = (x, y, r) =>
      Math.abs(x - camera.x) < w * 0.5 + r && Math.abs(y - camera.y) * sin < h * 0.5 + r;
    const gust = trap.update(warning, board);
    board.update(time, warning && board.id === 'cake' ? gust : 0);
    const active = new Set();
    for (const a of actors) {
      const key = a.id ?? a.team;
      if (!inside(a.x, a.y, a.size * 2)) continue;
      let hero = heroes.get(key);
      if (!hero || hero.kind !== a.kind || hero.team !== a.team) {
        if (hero) {
          hero.face.material.map = null;
          dispose(hero.root);
        }
        hero = makeLeader(a.kind, a.team, faces);
        hero.body.rotation.x = -pitch;
        heroes.set(key, hero);
        scene.add(hero.root);
      }
      active.add(key);
      hero.root.visible = true;
      hero.root.position.set(a.x, a.size + 3, a.y);
      hero.pose(time, a.size, a.mood, a.look || 0, a.hop || 0);
      hero.ghost(Boolean(a.hidden));
    }
    for (const [key, hero] of heroes) if (!active.has(key)) hero.root.visible = false;
    babies.draw(actors, time, stress ? capacity : low ? 32 : 125, inside);
    lights.draw(orbs, time, inside);
    fx.update(dt, actors);
    paint.flush();
    gl.render(scene, cam);
  }
  function project(x, y, height = 0) {
    return [
      ((x - cam.position.x) * innerWidth) / w + innerWidth / 2,
      (((y - cam.position.z + 3200 * cos) * sin - height * cos) * innerHeight) / h + innerHeight / 2,
    ];
  }
  function stamp(x, y, r, o) {
    paint.stamp(x, y, r, o);
    if (board?.keys) board.keys.light(x, y, colors[o]);
  }
  return {
    frame,
    setMap,
    resize,
    fx,
    paint,
    stamp,
    project,
    get board() {
      return board;
    },
    get stats() {
      return {
        children: babies.o.count,
        calls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        low,
      };
    },
    dispose() {
      fx.clear();
      dispose(scene);
      for (const t of Object.values(faces)) t.dispose();
      paint.dispose();
      gl.dispose();
    },
  };
}
