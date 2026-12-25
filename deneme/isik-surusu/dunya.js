// Germ Gang, rules: the world, the swarms, their powers and the rivals. Knows nothing about the screen, so it also runs in Node for balance checks.
// It leaves notes for the outside: ev (things that happened) and stamps (ground to paint).
'use strict';
const evoOf = (T, id) => T.evo[id] || 0;
function stats(T){ const e = id => evoOf(T, id), s = SPIRITS[T.spirit].id; // everything a swarm's spirit and evolutions change, in one place
  T.s = { speed:(1 + .1 * e('kanat')), paint:(1 + .15 * e('iz')) * (s === 'balina' ? 1.08 : 1), clump:CLUMP + .15 * e('saf'), reach:46 * (1 + .45 * e('cagri')) * (s === 'deniz' ? 1.5 : 1),
    home:.15 * e('yurt'), grow:.35 * e('bereket'), grab:(1 + .35 * e('kapma')) * (s === 'baykus' ? 1.4 : 1), cool:Math.pow(.8, e('taze')) * (s === 'ejder' ? .72 : 1), slow:.14 * e('batak'), wake:e('uyandiran') ? 2 : 1 }; }

// opt.seed: the same world every time. opt.skill: how clever the rivals are, 0 to 1. opt.cool: how long powers take to fill up, for everyone alike
function makeWorld(map, opt){
  if (opt.seed !== undefined) dice = fixed(opt.seed); const FIRST = map.start || START_N, skill = opt.skill === undefined ? EVEN : opt.skill, cool = opt.cool || 1;
  const N = Math.ceil(R * 2 / CELL), walls = map.walls || [], W = { map, N, time:0, left:ROUND, live:false, skin:opt.skin | 0, shown:opt.shown || 0, teams:[], clusters:[], decoys:[], strays:[], cells:[], open:[], land:TEAMS.map(() => 0),
    marks:map.marks.map(m => ({ ...m, o:-1, by:-1, p:0, t:-9, next:0 })), beacons:[], waves:[], rain:null, rainAt:map.rain > 1 ? 9 : 16, stamps:[], ev:[] };
  const tell = (k, o, x, y, more) => { if (W.shown && W.ev.length < 200) W.ev.push({ k, o, x, y, ...more }); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++){ const x = (i + .5) * CELL - R, y = (j + .5) * CELL - R, on = map.edge(x, y) > 8 && !walls.some(w => Math.hypot(w.x - x, w.y - y) < w.r - 6); const c = { on, i, j, x, y, o:-1, t:-9 }; W.cells.push(c); if (on) W.open.push(c); }
  const cellAt = (x, y) => { const i = (x + R) / CELL | 0, j = (y + R) / CELL | 0; return i < 0 || j < 0 || i >= N || j >= N ? null : W.cells[j * N + i]; };
  W.cellAt = cellAt; W.share = o => W.land[o] / W.open.length * 100;
  const T = o => W.teams[o], strength = c => c.n * (1 + T(c.o).s.clump * c.c); W.strength = strength;

  function claimAt(o, x, y, r, soft){ if (W.shown) W.stamps.push(x, y, r, o); const i0 = Math.max(0, (x - r + R) / CELL | 0), i1 = Math.min(N - 1, (x + r + R) / CELL | 0), j0 = Math.max(0, (y - r + R) / CELL | 0), j1 = Math.min(N - 1, (y + r + R) / CELL | 0);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++){ const c = W.cells[j * N + i]; if (!c.on || c.o === o || (!soft && W.time - c.t < .7) || Math.hypot(c.x - x, c.y - y) > r) continue; if (c.o >= 0) W.land[c.o]--; W.land[o]++; c.o = o; c.t = W.time; } }

  /* ----- lights and swarms ----- */
  const mote = (x, y) => ({ x, y, vx:0, vy:0, k:rnd(20, 42), ph:rnd(0, 6), t:-9 });
  function cluster(o, x, y, n){ const c = { o, x, y, vx:0, vy:0, hx:1, hy:0, n, c:0, motes:[], spin:rnd(0, 6), carry:0, shield:0, dash:0, hit:0, gate:0, ghost:0, main:true }; for (let i = 0; i < Math.min(n, W.shown); i++) c.motes.push(mote(x + rnd(-30, 30), y + rnd(-30, 30))); W.clusters.push(c); return c; }
  function stray(x, y){ if (x === undefined){ let c; for (let i = 0; i < 4; i++){ c = pick(W.open); if (c.o >= 0) break; } x = c.x + rnd(-24, 24); y = c.y + rnd(-24, 24); } return { x, y, ox:x, oy:y, ph:rnd(0, 6), a:rnd(0, TAU), t:W.time }; } // coloured land gives birth to more lights than grey land
  function spot(){ let best = null, bd = -1e9; for (let i = 0; i < 24; i++){ const c = pick(W.open); if (map.edge(c.x, c.y) < 90 || walls.some(w => Math.hypot(w.x - c.x, w.y - c.y) < w.r + 60)) continue; let m = 1e9; for (const k of W.clusters) m = Math.min(m, Math.hypot(k.x - c.x, k.y - c.y) - radiusOf(k.n)); if (m > bd){ bd = m; best = c; } } best = best || W.open[0]; return [best.x, best.y]; }
  function addMote(c, x, y){ if (!W.shown) return; const m = mote(x, y); m.t = W.time; m.vx = c.vx; m.vy = c.vy; c.motes.push(m); if (c.motes.length > Math.min(Math.ceil(c.n), W.shown)) dropMote(c, c.motes.length - 1); }
  function dropMote(c, top){ if (!c.motes.length) return null; const i = dice() * (top || c.motes.length) | 0, m = c.motes[i]; c.motes[i] = c.motes[c.motes.length - 1]; c.motes.pop(); return m; }
  function gain(o, k){ const t = T(o); t.xp += k; while (t.lvl < STEPS.length && t.xp >= STEPS[t.lvl]){ t.lvl++; if (t.bot) W.evolve(t, pick(W.offer(t))); else { t.choices++; tell('evo', o, 0, 0); } } }
  W.offer = t => { const p = EVOS.filter(e => evoOf(t, e.id) < e.max).map(e => e.id), out = []; while (out.length < 3 && p.length) out.push(p.splice(dice() * p.length | 0, 1)[0]); return out; };
  W.evolve = (t, id) => { t.evo[id] = evoOf(t, id) + 1; stats(t); };
  function winOver(a, b, amount){ // lights fly from b to a and change colour
    amount = Math.min(amount, b.n); b.n -= amount; a.n += amount; a.carry += amount; gain(a.o, amount);
    while (a.carry >= 1){ a.carry--; const m = b.motes.length > Math.min(b.n, W.shown) ? dropMote(b) : null, x = m ? m.x : b.x, y = m ? m.y : b.y; addMote(a, x, y); tell('steal', a.o, x, y, { from:b.o }); }
    a.hit = b.hit = W.time; if (b.n >= 3) return; const t = T(b.o);
    if (b.main && !t.sats.length && evoOf(t, 'son') && !t.saved){ t.saved = true; const d = Math.hypot(b.x - a.x, b.y - a.y) || 1; b.n = 18; b.shield = 2.5; b.vx = (b.x - a.x) / d * 900; b.vy = (b.y - a.y) / d * 900; while (b.motes.length < Math.min(18, W.shown)) b.motes.push(mote(b.x, b.y)); tell('saved', b.o, b.x, b.y); return; }
    while (b.motes.length){ const m = dropMote(b); a.n++; addMote(a, m.x, m.y); } b.n = 0; gone(b, a.o); }
  function gone(c, by){ W.clusters.splice(W.clusters.indexOf(c), 1); const t = T(c.o); if (!c.main){ t.sats.splice(t.sats.indexOf(c), 1); return; }
    t.ring = 0; t.pull = 0; if (t.sats.length){ t.main = t.sats.shift(); t.main.main = true; return; } t.main = null; t.back = W.time + (c.o ? 3 : 1.7); T(by).joined++; tell('gone', c.o, c.x, c.y, { by }); }

  /* ----- what a player can do ----- */
  W.split = t => { const m = t.main; if (!m || t.sats.length || m.n < 16) return false; const parts = evoOf(t, 'uclu') && m.n >= 24 ? [-.38, .38] : [0], take = Math.floor(m.n / (parts.length + 1)), each = m.motes.length / (parts.length + 1) | 0;
    for (const a of parts){ const s = cluster(m.o, m.x, m.y, 0); s.main = false; s.n = take; m.n -= take; for (let i = 0; i < each; i++) s.motes.push(dropMote(m)); s.hx = m.hx * Math.cos(a) - m.hy * Math.sin(a); s.hy = m.hx * Math.sin(a) + m.hy * Math.cos(a); s.dash = W.time; s.vx = s.hx * 520; s.vy = s.hy * 520; t.sats.push(s); } tell('split', m.o, m.x, m.y); return true; };
  W.power = t => { const m = t.main, P = SPIRITS[t.spirit]; if (!m || W.time < t.cd || t.ring) return false; if (P.id === 'kaplumbaga' && m.n < 18) return false; t.cdLen = P.cd * t.s.cool * cool; t.cd = W.time + t.cdLen;
    if (P.id === 'kirlangic'){ m.ghost = W.time + .95; t.struck = new Set(); }
    if (P.id === 'balina') W.waves.push({ o:t.o, x:m.x, y:m.y, t:W.time, r:270 + radiusOf(m.n) * .6, push:true, hit:new Set() });
    if (P.id === 'baykus'){ t.hide = W.time + 4; const d = { o:t.o, x:m.x, y:m.y, vx:0, vy:0, hx:-m.hy, hy:m.hx, n:m.n, c:0, motes:[], spin:0, until:W.time + 4 }; for (let i = 0; i < Math.min(m.n, W.shown); i++) d.motes.push(mote(m.x + rnd(-40, 40), m.y + rnd(-40, 40))); W.decoys.push(d); }
    if (P.id === 'kaplumbaga'){ m.n -= 8; for (let i = 0; i < 8 && m.motes.length > m.n; i++) dropMote(m); const mine = W.beacons.filter(b => b.o === t.o); if (mine.length > 2) W.beacons.splice(W.beacons.indexOf(mine[0]), 1); W.beacons.push({ o:t.o, x:m.x, y:m.y, t:W.time, until:W.time + 28, r:205, next:0, loot:0 }); }
    if (P.id === 'deniz') t.pull = W.time + 2.6;
    if (P.id === 'ejder'){ t.ring = W.time + 1.5; t.ringR = radiusOf(m.n) * .8 + 150; }
    tell('power', t.o, m.x, m.y, { id:P.id }); return true; };
  function closeRing(t){ const m = t.main, r = t.ringR; t.ring = 0; if (!m) return; claimAt(t.o, m.x, m.y, r); for (let i = W.strays.length - 1; i >= 0; i--){ const s = W.strays[i]; if (Math.hypot(s.x - m.x, s.y - m.y) < r){ m.n++; addMote(m, s.x, s.y); gain(t.o, 1); W.strays.splice(i, 1); } }
    for (const e of W.clusters.slice()) if (e.o !== t.o && e.n > 0 && e.shield <= 0 && !(e.ghost > W.time) && Math.hypot(e.x - m.x, e.y - m.y) < r && strength(e) < strength(m) * 1.35) winOver(m, e, Math.max(10, e.n * .5)); tell('ring', t.o, m.x, m.y, { r }); }

  /* ----- rivals ----- */
  function think(t){ const m = t.main, id = SPIRITS[t.spirit].id, ready = W.time > t.cd && dice() < .3 + .7 * t.skill; t.think = W.time + rnd(.48 - .34 * t.skill, .74 - .42 * t.skill); let fx = 0, fy = 0, danger = 0, near = 1e9, prey = null, pd = 1e9;
    const look = (e, s, n) => { const dx = m.x - e.x, dy = m.y - e.y, d = Math.hypot(dx, dy) || 1, gap = d - radiusOf(m.n) - radiusOf(e.n);
      if (s > m.n * EDGE && gap < 150){ const w = (160 - gap) / d; fx += dx * w; fy += dy * w; near = Math.min(near, gap); danger = Math.max(danger, gap < 30 && s < m.n * (1 + t.s.clump) / EDGE ? 2 : 1); }
      else if (!e.until && (t.sly ? s : n) < m.n * t.bold && gap < 280 && e.shield <= 0 && gap < pd && !(t.tired > W.time)){ pd = gap; prey = e; } };
    for (const e of W.clusters) if (e.o !== t.o && !(T(e.o).hide > W.time)) look(e, strength(e), e.n); for (const e of W.decoys) if (e.o !== t.o) look(e, e.n * 2, e.n * 2);
    if (ready){ let lit = 0; if (id === 'deniz' || id === 'ejder') for (const s of W.strays) if (Math.hypot(s.x - m.x, s.y - m.y) < (id === 'deniz' ? 380 : 180)) lit++;
      if ((id === 'kirlangic' && ((danger && near < 60) || (prey && pd < 160))) || (id === 'balina' && ((danger && near < 90) || dice() < .05)) || (id === 'baykus' && ((danger && near < 90) || dice() < .07)) || (id === 'kaplumbaga' && m.n > 34 && dice() < .12) || (id === 'deniz' && (lit > 11 || (prey && pd < 200))) || (id === 'ejder' && (lit > 6 || (prey && pd < 80) || dice() < .08))) W.power(t); }
    if (danger === 2 && t.sly){ t.dx = t.dy = 0; return; } // stand and gather: strong enough that way
    if (danger){ const e = map.edge(m.x, m.y), l0 = Math.hypot(m.x, m.y) || 1; if (e < 200){ fx -= m.x / l0 * 90; fy -= m.y / l0 * 90; } t.goal = null; go(t, m.x + fx, m.y + fy); return; }
    if (prey){ if (t.chase !== prey){ t.chase = prey; t.since = W.time; } else if (W.time - t.since > 5){ t.tired = W.time + 4; t.chase = null; }
      const lead = clamp(pd / 200, 0, .8); go(t, prey.x + prey.vx * lead, prey.y + prey.vy * lead); if (pd > 60 && pd < 190 && strength(prey) < m.n * .38 && dice() < .3) W.split(t); return; }
    const g = t.goal; if (g && g.mark && g.mark.o !== t.o && W.time < g.until && Math.hypot(g.x - m.x, g.y - m.y) < 95){ t.dx = t.dy = 0; return; }
    if (!g || W.time > g.until || (g.mark && g.mark.o === t.o) || Math.hypot(g.x - m.x, g.y - m.y) < 30){ let best = -1e9; const offer = (v, x, y, mark) => { if (v > best){ best = v; t.goal = { x, y, mark, until:W.time + (mark ? 11 : 3) }; } };
      for (let i = 0; i < 16; i++){ const s = W.strays.length && pick(W.strays); if (s) offer(60 - Math.hypot(s.x - m.x, s.y - m.y) * .3, s.x, s.y); const c = pick(W.open); if (c.o !== t.o) offer((m.n > 40 ? 75 : 30) - Math.hypot(c.x - m.x, c.y - m.y) * .22, c.x, c.y); }
      if (W.rain) offer(150 - Math.hypot(W.rain.x - m.x, W.rain.y - m.y) * .16, W.rain.x, W.rain.y); if (m.n > 24) for (const k of W.marks) if (k.o !== t.o) offer(105 - Math.hypot(k.x - m.x, k.y - m.y) * .17, k.x + rnd(-50, 50), k.y + 70, k); }
    go(t, t.goal.x, t.goal.y); }
  function go(t, x, y){ const m = t.main; let dx = x - m.x, dy = y - m.y, l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const pad = Math.min(46, radiusOf(m.n) * .5) + 16;
    for (const w of walls){ const rx = w.x - m.x, ry = w.y - m.y, along = rx * dx + ry * dy; if (along < 0 || along > Math.min(l, 190)) continue; const side = rx * dy - ry * dx; if (Math.abs(side) > w.r + pad) continue; const k = (side > 0 ? 1 : -1) * 1.1; dx += -dy * -k * .9; dy += dx * -k * .9; break; }
    l = Math.hypot(dx, dy) || 1; t.dx = dx / l; t.dy = dy / l; }

  /* ----- one step ----- */
  let paintT = 0;
  W.step = dt => { W.time += dt; const time = W.time; if (W.live) W.left -= dt;
    for (const t of W.teams){ if (!t.main){ if (time > t.back){ const [x, y] = spot(); t.main = cluster(t.o, x, y, FIRST + Math.min(16, W.land[t.o] * .03 | 0)); t.main.shield = 2.5; tell('born', t.o, x, y); } continue; }
      if (t.bot){ if (time > t.think) think(t); } else { t.dx = t.ix; t.dy = t.iy; } if (t.ring && time > t.ring) closeRing(t);
      if (t.s.grow && t.main.n < 170){ t.main.carry2 = (t.main.carry2 || 0) + t.s.grow * Math.min(1.8, W.land[t.o] / W.open.length * 9) * dt; if (t.main.carry2 >= 1){ t.main.carry2--; t.main.n++; addMote(t.main, t.main.x + rnd(-60, 60), t.main.y + rnd(-60, 60)); } } }
    for (const c of W.clusters.slice()){ const t = T(c.o); let dx = t.dx, dy = t.dy, sp = speedOf(c.n) * t.s.speed; if (c.shield > 0) c.shield -= dt; const here = cellAt(c.x, c.y), edge = map.edge(c.x, c.y), flow = map.flow && map.flow(c.x, c.y);
      if (here && here.o === c.o) sp *= 1 + t.s.home; else if (here && here.o >= 0) sp *= 1 - T(here.o).s.slow; if (map.road && map.road(c.x, c.y)) sp *= 1.3; for (const b of W.beacons) if (b.o !== c.o && Math.hypot(b.x - c.x, b.y - c.y) < b.r) sp *= .75;
      if (c.main){ if (c.ghost > time){ dx = c.hx + dx * .35; dy = c.hy + dy * .35; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; sp = 560; } else if (t.hide > time) sp *= 1.32; else if (t.ring) sp *= .85; }
      else { const age = time - c.dash, mx = t.main.x - c.x, my = t.main.y - c.y, d = Math.hypot(mx, my) || 1; if (age < .75){ dx = c.hx; dy = c.hy; sp = 470; } else if (age > 1.5 || d > 420){ dx = mx / d; dy = my / d; sp = 245; if (d < radiusOf(t.main.n) * .7){ t.main.n += c.n; for (const m of c.motes) if (t.main.motes.length < W.shown) t.main.motes.push(m); W.clusters.splice(W.clusters.indexOf(c), 1); t.sats.splice(t.sats.indexOf(c), 1); continue; } } else dx = dy = 0; }
      if (map.abyss && edge < -6){ if (!flow){ sp *= .8; if (c.n > 12){ c.n -= dt * (2 + c.n * .03); if (dice() < dt * 5) tell('fall', c.o, c.x, c.y); } } }
      const moving = dx || dy; if (time - c.hit < .15) sp *= .93; const k = Math.min(1, dt * 7); c.vx += (dx * sp - c.vx) * k; c.vy += (dy * sp - c.vy) * k; c.c = clamp(c.c + (moving ? -3.2 : 1.9) * dt, 0, 1);
      if (moving){ const l = Math.hypot(c.vx, c.vy), q = Math.min(1, dt * 9); if (l > 20){ c.hx += (c.vx / l - c.hx) * q; c.hy += (c.vy / l - c.hy) * q; const h = Math.hypot(c.hx, c.hy) || 1; c.hx /= h; c.hy /= h; } }
      c.x += c.vx * dt; c.y += c.vy * dt; if (flow){ c.x += flow[0] * dt; c.y += flow[1] * dt; }
      const pad = Math.min(46, radiusOf(c.n) * .5); for (const w of walls){ const wx = c.x - w.x, wy = c.y - w.y, d = Math.hypot(wx, wy) || 1; if (d < w.r + pad){ c.x = w.x + wx / d * (w.r + pad); c.y = w.y + wy / d * (w.r + pad); } }
      if (map.abyss){ const d = Math.hypot(c.x, c.y); if (d > R - 20){ c.x *= (R - 20) / d; c.y *= (R - 20) / d; } } else { const e = map.edge(c.x, c.y); if (e < 24){ const gx = map.edge(c.x + 4, c.y) - map.edge(c.x - 4, c.y), gy = map.edge(c.x, c.y + 4) - map.edge(c.x, c.y - 4), g = Math.hypot(gx, gy) || 1; c.x += gx / g * (24 - e); c.y += gy / g * (24 - e); } }
      if (map.gates && c.main && time > c.gate) map.gates.forEach((g, i) => { if (time > c.gate && Math.hypot(g.x - c.x, g.y - c.y) < 48){ const to = map.gates[i ^ 1], ax = to.x - c.x, ay = to.y - c.y; tell('gate', c.o, g.x, g.y); c.x = to.x; c.y = to.y; for (const m of c.motes){ m.x += ax; m.y += ay; } c.gate = time + 2.5; tell('gate', c.o, to.x, to.y); } });
      if (c.n > SOFT_N) c.n -= (c.n - SOFT_N) * SHED * dt; while (c.motes.length > Math.min(Math.ceil(c.n), W.shown)) dropMote(c); }
    for (const d of W.decoys.slice()){ const k = Math.min(1, dt * 5); d.vx += (d.hx * 120 - d.vx) * k; d.vy += (d.hy * 120 - d.vy) * k; d.x += d.vx * dt; d.y += d.vy * dt; if (time > d.until){ W.decoys.splice(W.decoys.indexOf(d), 1); tell('puff', d.o, d.x, d.y); } }
    // two swarms touch: the stronger one wins lights over. A comet takes its share at once and cannot be caught.
    const cl = W.clusters; for (let i = 0; i < cl.length; i++) for (let j = i + 1; j < cl.length; j++){ let a = cl[i], b = cl[j]; if (a.o === b.o || a.shield > 0 || b.shield > 0 || !a.n || !b.n) continue; if (Math.hypot(a.x - b.x, a.y - b.y) > (radiusOf(a.n) + radiusOf(b.n)) * .82) continue;
      const ga = a.ghost > time, gb = b.ghost > time; if (ga && gb) continue; if (ga || gb){ if (gb) [a, b] = [b, a]; const hit = T(a.o).struck; if (!hit.has(b)){ hit.add(b); winOver(a, b, Math.min(16, Math.max(4, b.n * .3))); if (!b.n){ i = -1; break; } } continue; }
      let sa = strength(a), sb = strength(b); if (sa < sb){ [a, b] = [b, a]; [sa, sb] = [sb, sa]; } if (sa < sb * EDGE) continue; winOver(a, b, (8 + .45 * b.n) * clamp((sa / sb - 1) * 1.6, .5, 1.6) * T(a.o).s.grab * dt); if (!b.n){ i = -1; break; } }
    for (const t of W.teams) if (t.pull > time && t.main) for (const e of cl) if (e.o !== t.o && e.shield <= 0){ const x = t.main.x - e.x, y = t.main.y - e.y, d = Math.hypot(x, y) || 1; if (d < 400 && strength(e) < strength(t.main)){ e.x += x / d * 105 * dt; e.y += y / d * 105 * dt; } }
    // free lights drift, and join a swarm that comes near
    for (let i = W.strays.length - 1; i >= 0; i--){ const s = W.strays[i]; s.a += rnd(-2, 2) * dt; let vx = Math.cos(s.a) * 9, vy = Math.sin(s.a) * 9, joined = false;
      for (const c of cl){ const t = T(c.o), pull = c.main && t.pull > time, dx = c.x - s.x, dy = c.y - s.y, r = radiusOf(c.n), far = pull ? 420 : t.s.reach; if (Math.abs(dx) > r + far || Math.abs(dy) > r + far) continue; const d = Math.hypot(dx, dy); if (d < r * .9){ c.n++; addMote(c, s.x, s.y); gain(c.o, 1); tell('join', c.o, s.x, s.y); joined = true; break; } if (d < r + far){ const v = pull ? 420 : 200; vx = dx / d * v; vy = dy / d * v; } }
      if (joined){ W.strays[i] = W.strays[W.strays.length - 1]; W.strays.pop(); continue; } s.x += vx * dt; s.y += vy * dt; if (dice() < .1 && (map.edge(s.x, s.y) < 22 || Math.hypot(s.x - s.ox, s.y - s.oy) > 160)) s.a = Math.atan2(s.oy - s.y, s.ox - s.x); }
    if (W.strays.length < STRAYS && dice() < dt * BIRTHS) W.strays.push(stray());
    // landmarks wake when a swarm gathers beside them
    for (const m of W.marks){ let b = null; for (const c of cl) if (c.main && c.c > .5 && Math.hypot(c.x - m.x, c.y - m.y) < 120 + radiusOf(c.n) * .5 && (!b || strength(c) > strength(b))) b = c;
      if (b && b.o !== m.o){ if (m.by !== b.o){ m.p -= dt * .9; if (m.p <= 0){ m.by = b.o; m.p = 0; } } else { m.p += dt * (.3 + b.n * .0035) * T(b.o).s.wake * (map.wake || 1); if (m.p >= 1){ const was = m.o; m.o = b.o; m.p = 0; m.t = time; m.next = time + 5; W.waves.push({ o:b.o, x:m.x, y:m.y, t:time, r:320 }); for (let i = 0; i < 12; i++){ const a = rnd(0, TAU), q = rnd(60, 130); W.strays.push(stray(m.x + Math.cos(a) * q, m.y + Math.sin(a) * q)); } T(b.o).woke++; tell('wake', b.o, m.x, m.y, { was }); } } } else if (!b) m.p = Math.max(0, m.p - dt * .2);
      if (m.o >= 0 && time > m.next){ m.next = time + 5; claimAt(m.o, m.x, m.y, 130); for (let i = 0; i < 2 && W.strays.length < STRAYS + 60; i++){ const a = rnd(0, TAU); W.strays.push(stray(m.x + Math.cos(a) * 100, m.y + Math.sin(a) * 100)); } } }
    for (const b of W.beacons.slice()){ if (time > b.until){ W.beacons.splice(W.beacons.indexOf(b), 1); continue; } if (time > b.next){ b.next = time + .5; claimAt(b.o, b.x, b.y, Math.min(b.r, 70 + (time - b.t) * 90)); } const m = T(b.o).main; for (const e of cl.slice()) if (m && e.o !== b.o && e.n > 6 && e.shield <= 0 && Math.hypot(e.x - b.x, e.y - b.y) < b.r) winOver(m, e, Math.min(e.n - 4, 2.4 * dt)); }
    for (const w of W.waves.slice()){ const age = (time - w.t) / .8, r = w.r * Math.min(1, age); if (w.push) for (const e of cl.slice()) if (e.o !== w.o && e.shield <= 0 && !w.hit.has(e)){ const x = e.x - w.x, y = e.y - w.y, d = Math.hypot(x, y) || 1; if (d < r + radiusOf(e.n) * .5){ w.hit.add(e); e.vx += x / d * 620; e.vy += y / d * 620; const lost = Math.floor(e.n * .14); if (e.n - lost > 6){ e.n -= lost; for (let i = 0; i < lost; i++){ const m = dropMote(e); W.strays.push(stray(m ? m.x : e.x + rnd(-40, 40), m ? m.y : e.y + rnd(-40, 40))); } } } } if (age >= 1) W.waves.splice(W.waves.indexOf(w), 1); }
    if (map.rain){ if (!W.rain && time > W.rainAt){ const [x, y] = spot(); W.rain = { x, y, t:time, until:time + 9 }; W.rainAt = time + (map.rain > 1 ? map.rain : 34); tell('rain', -1, x, y); } if (W.rain){ if (dice() < dt * 5.5){ const a = rnd(0, TAU), d = Math.sqrt(dice()) * 150; W.strays.push(stray(W.rain.x + Math.cos(a) * d, W.rain.y + Math.sin(a) * d)); tell('drop', -1, W.strays[W.strays.length - 1].x, W.strays[W.strays.length - 1].y); } if (time > W.rain.until) W.rain = null; } }
    if ((paintT -= dt) <= 0){ paintT = .06; for (const c of cl) if (!(map.abyss && map.edge(c.x, c.y) < -30)) claimAt(c.o, c.x, c.y, (radiusOf(c.n) * 1.05 + 10) * T(c.o).s.paint * (c.ghost > time ? 1.5 : 1)); for (const w of W.waves) claimAt(w.o, w.x, w.y, w.r * Math.min(1, (time - w.t) / .8), true); } };

  const lot = a => { for (let i = a.length - 1; i > 0; i--){ const j = dice() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }, kinds = lot(SPIRITS.map((_, i) => i)); W.teams = TEAMS.map((_, o) => { const t = { o, spirit:o ? kinds[o % 6] : opt.spirit | 0, main:null, sats:[], evo:{}, xp:0, lvl:0, choices:0, back:0, joined:0, woke:0, bot:o > 0 || !opt.player, dx:0, dy:0, ix:0, iy:0, cd:4, cdLen:4, pull:0, hide:0, ring:0, ringR:0, struck:new Set(), think:0, goal:null, skill, bold:rnd(.55 + .2 * skill, .8 + .15 * skill), sly:dice() < .15 + .6 * skill }; stats(t); return t; });
  // everyone starts alike: places are drawn by lot, every swarm has the same number of lights, and the same number of free lights lie at the same distances around it
  let home, wide = -1; for (let k = 0; k < 16; k++){ const l = [], gap = c => l.reduce((m, [x, y]) => Math.min(m, Math.hypot(x - c.x, y - c.y)), 1e9); let least = 1e9; while (l.length < TEAMS.length){ let best = null, bd = -1; for (let i = 0; i < 40; i++){ const c = pick(W.open), g = gap(c); if (g <= bd || map.edge(c.x, c.y) < 90 || walls.some(w => Math.hypot(w.x - c.x, w.y - c.y) < w.r + 60)) continue; bd = g; best = c; } if (!best) continue; if (l.length) least = Math.min(least, bd); l.push([best.x, best.y]); } if (least > wide){ wide = least; home = l; } } // of sixteen layouts the one with the most room between neighbours
  lot(home); for (const t of W.teams){ t.main = cluster(t.o, ...home[t.o], FIRST); t.main.shield = 3; }
  const far = NEAR[NEAR.length - 1] + 30, dry = (x, y) => map.edge(x, y) > 24 && !walls.some(w => Math.hypot(w.x - x, w.y - y) < w.r + 14);
  for (const [hx, hy] of home) for (const q of NEAR){ let x = hx, y = hy; for (let i = 0; i < 60; i++){ const a = rnd(0, TAU); x = hx + Math.cos(a) * q; y = hy + Math.sin(a) * q; if (dry(x, y)) break; } W.strays.push(stray(x, y)); }
  while (W.strays.length < STRAYS){ const s = stray(); if (!home.some(([x, y]) => Math.hypot(s.x - x, s.y - y) < far)) W.strays.push(s); } for (const s of W.strays) s.t = -9;
  dice = Math.random; return W; }
