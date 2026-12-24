// Optional read-only adapter for deneme/isik-surusu/dunya.js. No tick or rule changes.
// The caller supplies the fresh stamp / event buffers and clears them after all consumers read them.
import { clamp, TAU } from './art.js';
export const powers = ['wave', 'dash', 'ghost', 'beacon', 'pull', 'ring'];
export const spiritIds = ['balina', 'kirlangic', 'baykus', 'kaplumbaga', 'deniz', 'ejder'];
export const legacyIndex = [1, 0, 2, 3, 4, 5]; // index is Germ Gang kind, value is SPIRITS index
export const evolutions = [
  'kanat',
  'iz',
  'saf',
  'cagri',
  'yurt',
  'bereket',
  'kapma',
  'taze',
  'uclu',
  'batak',
  'uyandiran',
  'son',
];

export function worldBridge(view) {
  const pools = new WeakMap();
  let target = { x: 0, y: 0, span: 800 };
  return function snapshot(
    world,
    dt,
    { camera, warning, stamps = world.stamps, events = world.ev, pickups = [], progress = 0 } = {}
  ) {
    const t = world.time,
      player = world.teams[0],
      top = Math.max(...world.land);
    const groups = [...world.clusters, ...world.decoys],
      actors = [];
    for (const c of groups) {
      const team = world.teams[c.o],
        kind = legacyIndex.indexOf(team.spirit),
        size = (7.8 * Math.sqrt(c.n) + 9) * 0.87;
      const id =
        c === team.main
          ? c.o
          : world.decoys.includes(c)
            ? 'ghost' + c.o
            : 'part' + c.o + '-' + team.sats.indexOf(c);
      let a = pools.get(c);
      if (!a) {
        a = { babies: [] };
        pools.set(c, a);
      }
      const facing = Math.atan2(c.hy, c.hx),
        r = size * 0.6,
        number = Math.min(125, Math.ceil(c.n));
      a.babies.length = number;
      for (let j = 0; j < number; j++) {
        const b = (a.babies[j] ??= { x: c.x, y: c.y });
        const offset = (j % 2 ? 1 : -1) * r * (0.48 + 0.27 * Math.sin(t * 2 + j));
        const dist = size + j * r * 0.39,
          angle = facing + Math.sin(t * 3 + j * 0.28) * 0.17;
        const ring = team.ring > t && c.main;
        const x = ring
          ? c.x + team.ringR * Math.cos((j * TAU) / number + t)
          : c.x - dist * Math.cos(angle) - offset * Math.sin(angle);
        const y = ring
          ? c.y + team.ringR * Math.sin((j * TAU) / number + t)
          : c.y - dist * Math.sin(angle) + offset * Math.cos(angle);
        const smooth = 1 - Math.exp(-dt * (12 - j * 0.05));
        b.x += (x - b.x) * smooth;
        b.y += (y - b.y) * smooth;
        b.size = Math.max(17, r);
      }
      const danger = world.clusters.some(
        (b) =>
          b.o !== c.o && Math.hypot(b.x - c.x, b.y - c.y) < size * 4 && world.strength(b) > world.strength(c)
      );
      const mood =
        warning && Math.hypot(c.x - warning.x, c.y - warning.y) < 140
          ? 'alert'
          : t - c.hit < 0.32
            ? 'dizzy'
            : danger
              ? 'afraid'
              : top && world.land[c.o] === top
                ? 'winner'
                : team.cd <= t
                  ? 'ready'
                  : 'happy';
      Object.assign(a, {
        id,
        kind,
        team: c.o,
        x: c.x,
        y: c.y,
        look: c.hx,
        size,
        mood,
        hidden: team.hide > t && c.main,
      });
      if (c === player.main) actors.unshift(a);
      else actors.push(a);
    }
    for (let i = 0; i < stamps.length; i += 4)
      view.stamp(stamps[i], stamps[i + 1], stamps[i + 2], stamps[i + 3]);
    for (const e of events) {
      if (e.k === 'power') view.fx.add(e.x, e.y, e.o, powers[spiritIds.indexOf(e.id)]);
      if (['split', 'wake', 'saved', 'gone'].includes(e.k)) view.fx.add(e.x, e.y, e.o, e.k, 0.72);
    }
    if (player.main)
      target = { x: player.main.x, y: player.main.y, span: Math.max(700, actors[0].size * 14) };
    return {
      actors,
      dt,
      time: t,
      orbs: world.strays,
      camera: camera || target,
      warning,
      pickups,
      progress,
      seconds: Math.ceil(world.left),
      shares: world.teams.map((_, i) => world.share(i)),
      cooldown: clamp((player.cd - t) / (player.cdLen || 1), 0, 1),
    };
  };
}
