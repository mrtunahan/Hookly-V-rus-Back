// Fixture data and choreography only. The renderer takes snapshots and does not own scoring.
import { rng, clamp, TAU } from './art.js';
import { warningSeconds } from './effects.js';
import { powers as kinds } from './bridge.js';

const slots = [
  [0, 130, 0, 69],
  [-827, 640, 1, 53],
  [-178, -143, 0, 53],
  [940, 400, 2, 52],
  [-950, -350, 3, 52],
  [165, -139, 5, 53],
  [293, -941, 4, 50],
  [812, -846, 1, 41],
];
const seedShares = [18, 7, 14, 6, 4, 21, 5, 3];
const bonuses = ['speed', 'shield', 'grow'];

export function preview(view, emit) {
  let sample,
    drag,
    history = [],
    spawn,
    kick = 0,
    elapsed = 0,
    lastEvent = -10,
    boost = 0,
    guard = 0;
  const key = {};
  const direction = (x, y) => {
    const s = Math.max(1, Math.hypot(x, y));
    return [x / s, y / s];
  };
  function reset(id, kind, mode = 'arena') {
    view.setMap(id);
    const stress = mode === 'stress',
      menu = mode === 'menu';
    const actors = slots.map(([x, y, k, size], team) => {
      if (stress) {
        x = Math.cos((team * TAU) / 8) * 207;
        y = Math.sin((team * TAU) / 8) * 297;
        size = 26;
      }
      if (menu && !team) {
        x = 0;
        y = -20;
        size = 110;
      }
      const n = stress ? 125 : team ? 10 : 14;
      return {
        x,
        y,
        size,
        kind: team ? k : kind,
        team,
        mood: team === 5 ? 'ready' : team === 2 ? 'afraid' : 'happy',
        look: team === 5 ? -1 : 1,
        babies: Array.from({ length: n }, () => ({})),
      };
    });
    const rand = rng(223);
    const orbs = [
      { x: 14, y: -7, size: 66 },
      { x: 51, y: -49, size: 66 },
      { x: 88, y: -91, size: 66 },
    ];
    for (let j = 0; j < 210; j++) {
      const a = rand() * TAU,
        r = 610 + rand() * 809;
      orbs.push({ x: r * Math.sin(a), y: r * Math.cos(a), size: 52 });
    }
    sample = {
      actors,
      orbs,
      menu,
      stress,
      time: 0,
      dt: 0,
      mode,
      camera: { x: 0, y: 0, span: 650 },
      warning: null,
      shares: seedShares.slice(),
      seconds: 131,
      progress: 0.72,
      cooldown: 0,
      pickups: bonuses.map((id, i) => ({ id, x: [-233, 216, 170][i], y: [162, -351, 308][i], until: 0 })),
    };
    elapsed = 0;
    lastEvent = -10;
    drag = null;
    boost = 0;
    guard = 0;
    kick = 0;
    spawn = null;
    for (const a of actors) {
      const d = a.team === 2 ? -1 : 1;
      const trail = Array.from({ length: 110 }, (_, i) => {
        const x = a.team
          ? a.x + d * (0.82 * i + 54 * Math.sin(i * 0.085))
          : a.x - 123 * Math.sin(i * 0.068) + i * 0.23;
        const y = a.y + i * (a.team ? -6 : 6);
        return { x, y };
      });
      a.tail = trail;
      if (!a.team) history = trail;
      for (let i = 0; i < trail.length; i += 2) {
        const p = trail[i];
        view.stamp(p.x, p.y, a.size * 1.48 * (1 + 0.093 * Math.sin(i * 0.45)), a.team);
        if (i % 8 === 0) view.stamp(p.x + (i % 16 ? 1 : -1) * (a.size * 1.62), p.y, 5 + rand() * 7, a.team);
      }
    }
    if (menu) {
      sample.actors = [actors[0]];
      sample.orbs = [];
    }
    return sample;
  }
  function down(x, y) {
    drag = { x, y, u: 0, v: 0 };
  }
  function move(x, y) {
    if (drag) {
      drag.u = (x - drag.x) / 38;
      drag.v = (y - drag.y) / 38;
    }
  }
  function stop() {
    drag = null;
    for (const k in key) delete key[k];
  }
  function power() {
    if (sample.cooldown > 0) return;
    const a = sample.actors[0],
      type = kinds[a.kind];
    view.fx.add(a.x, a.y, 0, type, type === 'ghost' ? 2 : 1.2);
    sample.cooldown = 1;
    a.hidden = type === 'ghost';
    if (type === 'dash') boost = 1.1;
    if (type === 'beacon') view.stamp(a.x, a.y, 182, 0);
    if (type === 'ring')
      for (let j = 0; j < 18; j++)
        view.stamp(a.x + Math.cos((j * TAU) / 18) * 134, a.y + Math.sin((j * TAU) / 18) * 134, 25, 0);
    emit('power', a.kind);
  }
  function split() {
    if (kick > 0) return;
    const a = sample.actors[0];
    kick = 1.6;
    spawn = { x: a.x, y: a.y };
    view.fx.add(a.x, a.y, 0, 'split', 0.48);
    emit('split');
  }
  function bonus(i) {
    const a = sample.actors[0],
      item = sample.pickups[i];
    item.until = elapsed + 5;
    if (i === 0) boost = 3;
    if (i === 1) guard = 3;
    if (i === 2 && !sample.stress) a.babies.push(...Array.from({ length: 5 }, () => ({})));
    view.fx.add(a.x, a.y, 0, bonuses[i], i === 1 ? 3 : 1);
    emit('bonus', i);
  }
  function event() {
    const a = sample.actors[0];
    sample.warning = { x: a.x + 40, y: a.y - 115, age: 0 };
    lastEvent = elapsed;
    emit('warning');
  }
  function tick(dt) {
    const a = sample.actors[0],
      cam = sample.camera;
    const wide = innerWidth > innerHeight && innerHeight <= 800;
    elapsed += dt;
    sample.time = elapsed;
    sample.dt = dt;
    if (sample.menu) {
      const span = wide ? 810 : Math.max(600, Math.min(850, (innerWidth / innerHeight) * 1040));
      const w = span * Math.max(1, (innerWidth / innerHeight) * 1.06),
        h = (w * innerHeight) / innerWidth;
      cam.span = span;
      cam.x = wide ? w * 0.26 : 0;
      cam.y = wide ? -56 : Math.max(54, h * 0.158 - 48);
      a.look = Math.sin(elapsed * 1.9);
    } else if (!sample.stress) {
      const u = drag?.u || +!!key.ArrowRight - +!!key.ArrowLeft,
        v = drag?.v || +!!key.ArrowDown - +!!key.ArrowUp;
      const [dx, dy] = direction(u, v);
      const speed = dt * (boost > 0 ? 412 : 237),
        s = Math.hypot(a.x + dx * speed, a.y + dy * speed);
      const lastX = a.x,
        lastY = a.y;
      a.x = (a.x + dx * speed) * Math.min(1, 1350 / Math.max(1, s));
      a.y = (a.y + dy * speed) * Math.min(1, 1350 / Math.max(1, s));
      const lead = history[0];
      if (Math.hypot(a.x - lead.x, a.y - lead.y) >= 6) {
        history.unshift({ x: a.x, y: a.y });
        history.pop();
        view.stamp(a.x, a.y, 95, 0);
      }
      if (lastX !== a.x || lastY !== a.y) a.look = dx;
      cam.x += (a.x - cam.x) * Math.min(1, dt * 7);
      cam.y += (a.y - 130 - cam.y) * Math.min(1, dt * 7);
      if (elapsed > 9 && elapsed - lastEvent >= 15) event();
      a.mood = guard > 0 ? 'winner' : sample.cooldown > 0.75 ? 'ready' : boost > 0 ? 'smug' : 'happy';
      for (let i = 0; i < 3; i++) {
        const o = sample.pickups[i];
        if (elapsed >= o.until && Math.hypot(o.x - a.x, o.y - a.y) < 57) bonus(i);
      }
      for (const orb of sample.orbs) {
        if (Math.hypot(orb.x - a.x, orb.y - a.y) < 59) {
          view.fx.add(orb.x, orb.y, 0, 'light', 0.36);
          orb.x = -orb.x - 350;
          orb.y = -orb.y - 330;
          sample.progress += 0.058;
        }
      }
      if (sample.progress >= 1) {
        sample.progress = 0;
        emit('evolve');
      }
      sample.seconds = Math.ceil(131 - elapsed);
      if (sample.seconds <= 0) emit('end');
      boost -= dt;
      guard -= dt;
      kick -= dt;
      sample.cooldown = Math.max(0, sample.cooldown - dt / 5);
      if (sample.cooldown < 0.6) a.hidden = false;
    } else {
      cam.span = 860;
      sample.actors.forEach((b, i) => {
        const t = (i * TAU) / 8 + elapsed * 0.32;
        b.x = 235 * Math.cos(t);
        b.y = 276 * Math.sin(t);
        view.stamp(b.x, b.y, 48, i);
      });
    }
    const e = sample.warning;
    if (e) {
      e.age = elapsed - lastEvent;
      if (e.age > warningSeconds + 0.7 && !e.fired) {
        if (['keyboard', 'sink', 'bath'].includes(view.board.id)) view.stamp(e.x, e.y, 125, -1);
        e.fired = true;
      }
      if (e.age >= 3.5) sample.warning = null;
      a.mood = e.age < warningSeconds ? 'alert' : 'dizzy';
    }
    for (const a of sample.actors) {
      const j = a.team;
      if (j && !sample.stress) {
        a.x = slots[j][0] + Math.sin(elapsed * 1.2 + j) * 19;
        a.y = slots[j][1] + Math.cos(elapsed + j) * 9;
        a.mood =
          Math.hypot(a.x - sample.actors[0].x, a.y - sample.actors[0].y) < 140
            ? 'afraid'
            : j === 5
              ? 'ready'
              : j === 2
                ? 'afraid'
                : 'smug';
      }
      a.babies.forEach((b, i) => {
        const t = elapsed * 3 + i * 2.4;
        if (sample.stress) {
          const r = 9.7 * Math.sqrt(i + 1);
          b.x = a.x + r * Math.cos(t * 0.24 + i * 2.4);
          b.y = a.y + r * Math.sin(t * 0.24 + i * 2.4);
          b.size = 18;
          return;
        }
        const pos = a.tail[Math.min(108, 13 + Math.floor(i * 4.4))];
        b.x = pos.x + (i % 2 ? 1 : -1) * (13 + 10 * Math.sin(i * 3.7)) + 6 * Math.sin(t);
        b.y = pos.y + Math.cos(t) * 6;
        if (!j && kick > 0 && i % 2 === 0) {
          const k = Math.sin((kick * Math.PI) / 1.6);
          b.x += (spawn.x - b.x + 90) * k;
          b.y += (spawn.y - b.y - 200 + i * 6) * k;
          view.stamp(b.x, b.y, 27, 0);
        }
        b.size = (j ? 38 : 51) + 5 * Math.sin(t * 0.17);
      });
    }
    return sample;
  }
  return {
    reset,
    down,
    move,
    stop,
    power,
    split,
    event,
    tick,
    bonus,
    key,
    get state() {
      return sample;
    },
  };
}
