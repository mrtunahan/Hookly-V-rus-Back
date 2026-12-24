// Işık Sürüsü: a playable prototype. One thumb steers a swarm of light creatures over a grey round world.
// Sections: data · canvas & sprites · world · swarms · rivals · update · draw · hud · sound · input · loop
'use strict';
{
const $ = id => document.getElementById(id), TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => v < a ? a : v > b ? b : v, pick = a => a[Math.random() * a.length | 0];

/* ---------- data: every number worth tuning is here ---------- */
const ROUND = 180, R = 1500, CELL = 52, STRAYS = 300;       // seconds, world radius, land cell, free lights on the ground
const START_N = 14, CLUMP = .5, EDGE = 1.08;                // first swarm size, strength gained by gathering, lead needed to win lights over
const BIRTHS = 9, SOFT_N = 80, SHED = .035, RIVAL_SPEED = .95; // new lights a second, size where a swarm starts shedding lights and how fast, rivals are a touch slower
const TEAMS = [ // name, ground, plants, light. Index 0 is the player.
  ['Sen', '#8f5f1d', '#f0ab2f', '#ffe596'], ['Mercan', '#8c3440', '#f0646a', '#ffbdb3'], ['Nane', '#1f6b58', '#3cc79a', '#b8ffe2'], ['Buz', '#1f6586', '#45b9e6', '#c8f2ff'],
  ['Gece', '#343d92', '#6f7cf0', '#d2d8ff'], ['Menekşe', '#5f3390', '#a86af0', '#e9d0ff'], ['Gül', '#8c2f6b', '#f065b4', '#ffcbe8'], ['Çimen', '#4c6e22', '#93cc3c', '#e6ffb5']];
const GREY = ['', '#2d2f3d', '#43475a', '#5d627a'];
const speedOf = n => 178 * Math.pow(START_N / Math.max(START_N, n), .16), radiusOf = n => 7.8 * Math.sqrt(n) + 9;

/* ---------- canvas & sprites (all drawn once) ---------- */
const cv = $('cv'), cx = cv.getContext('2d', { alpha:false });
let W = 0, H = 0, DPR = 1, quality = 2;
function resize(){ DPR = Math.min(devicePixelRatio || 1, quality); W = innerWidth; H = innerHeight; cv.width = W * DPR | 0; cv.height = H * DPR | 0; }
addEventListener('resize', resize); resize();
const make = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; };
const blob = (g, x, y, rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); };
const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

// a light creature: a drop with a tail, facing right; two frames make the tail beat
const creature = (T, f, white) => make(64, 40, g => { const body = white ? '#ffffff' : T[3];
  const gr = g.createRadialGradient(36, 20, 2, 36, 20, 20); gr.addColorStop(0, T[2] + '88'); gr.addColorStop(1, T[2] + '00'); g.fillStyle = gr; g.fillRect(12, 0, 48, 40);
  g.fillStyle = T[2]; g.beginPath(); g.moveTo(30, 20); g.quadraticCurveTo(18, f ? 12 : 28, 6, f ? 24 : 16); g.quadraticCurveTo(18, f ? 20 : 20, 30, 25); g.fill();
  blob(g, 37, 20, 13, 7.5, T[2]); blob(g, 38, 19, 11, 5.6, body); });
const leader = T => make(96, 96, g => { const gr = g.createRadialGradient(48, 52, 8, 48, 52, 46); gr.addColorStop(0, T[3] + 'cc'); gr.addColorStop(1, T[3] + '00'); g.fillStyle = gr; g.fillRect(0, 0, 96, 96);
  g.strokeStyle = T[2]; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(48, 32); g.quadraticCurveTo(50, 20, 58, 16); g.stroke(); blob(g, 60, 15, 6, 6, '#fff');
  blob(g, 48, 54, 24, 22, T[2]); blob(g, 48, 51, 23, 20, T[3]); g.globalAlpha = .75; blob(g, 40, 41, 8, 4, '#fff'); });
// what grows on a cell, by kind: 0 flowers 1 grass 2 tree 3 mushroom 4 dome house 5 stones. The grey set is the sleeping version.
const PLANT = [
  (g, d, m, l) => [[32, 62, 13], [58, 46, 16], [74, 68, 11]].forEach(([x, y, r]) => { g.strokeStyle = m; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, 90); g.stroke(); for (let i = 0; i < 5; i++) blob(g, x + Math.cos(i * 1.257) * r * .62, y + Math.sin(i * 1.257) * r * .62, r * .52, r * .52, l); blob(g, x, y, r * .4, r * .4, d); }),
  (g, d, m, l) => { for (let i = 0; i < 7; i++){ const x = 26 + i * 8; g.strokeStyle = i % 2 ? m : l; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(48 + (i - 3) * 4, 90); g.quadraticCurveTo(x, 74, x + (i - 3) * 4, 52 + Math.abs(i - 3) * 6); g.stroke(); } },
  (g, d, m, l) => { g.fillStyle = mix(d, '#15151f', .35); g.fillRect(43, 60, 11, 32); blob(g, 48, 40, 34, 32, mix(m, d, .45)); blob(g, 45, 36, 30, 27, m); g.globalAlpha = .75; blob(g, 36, 25, 13, 9, l); },
  (g, d, m, l) => [[36, 60, 22], [66, 72, 14]].forEach(([x, y, r]) => { g.fillStyle = l; g.fillRect(x - r * .22, y, r * .44, 90 - y); g.fillStyle = m; g.beginPath(); g.ellipse(x, y, r, r * .85, 0, Math.PI, 0); g.fill(); blob(g, x - r * .35, y - r * .4, r * .18, r * .18, l); blob(g, x + r * .3, y - r * .3, r * .14, r * .14, l); }),
  (g, d, m, l, on) => { blob(g, 48, 88, 40, 6, mix(d, '#15151f', .4)); g.fillStyle = mix(l, m, .35); g.beginPath(); g.moveTo(14, 88); g.lineTo(14, 62); g.arc(48, 62, 34, Math.PI, 0); g.lineTo(82, 88); g.fill(); g.fillStyle = m; g.beginPath(); g.arc(48, 60, 34, Math.PI, 0); g.fill(); g.fillStyle = l; g.beginPath(); g.arc(42, 56, 22, Math.PI, -1.2); g.lineTo(38, 56); g.fill();
    const win = on ? '#fff6cf' : d; g.fillStyle = win; g.beginPath(); g.arc(48, 74, 8, Math.PI, 0); g.lineTo(56, 88); g.lineTo(40, 88); g.fill(); blob(g, 26, 74, 4.5, 4.5, win); blob(g, 70, 74, 4.5, 4.5, win); g.fillStyle = m; g.fillRect(46, 12, 4, 16); blob(g, 48, 11, 5, 5, win); },
  (g, d, m, l) => { blob(g, 40, 76, 24, 15, mix(d, m, .5)); blob(g, 38, 72, 21, 11, m); blob(g, 68, 82, 13, 8, mix(d, l, .45)); }
];
const SPR = [], GROW = [];
const tint = (T, on) => PLANT.map(fn => make(96, 96, g => { g.fillStyle = '#0000003d'; g.beginPath(); g.ellipse(50, 90, 30, 5, 0, 0, TAU); g.fill(); fn(g, T[1], T[2], T[3], on); }));
TEAMS.forEach((T, i) => { SPR[i] = { a:creature(T, 0), b:creature(T, 1), w:creature(T, 0, true), lead:leader(T),
  halo:make(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, T[3] + '66'); r.addColorStop(.6, T[3] + '2e'); r.addColorStop(1, T[3] + '00'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }),
  stamp:make(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, T[1]); r.addColorStop(.72, T[1]); r.addColorStop(1, T[1] + '00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }) }; GROW[i] = tint(T, true); });
const SLEEP = tint(GREY, false), FREE = creature(['', '', '#aab0cc', '#ffffff'], 0), FREE2 = creature(['', '', '#aab0cc', '#ffffff'], 1);
const soil = make(256, 256, g => { for (const [n, a, b, c] of [[70, 1, 2.5, '#ffffff12'], [70, 1, 3, '#00000020'], [9, 14, 34, '#0000000f'], [7, 14, 30, '#ffffff08']]) for (let i = 0; i < n; i++){ const x = rnd(0, 256), y = rnd(0, 256), r = rnd(a, b); for (const u of [-256, 0, 256]) for (const v of [-256, 0, 256]) blob(g, x + u, y + v, r, r * .7, c); } });
const soilP = cx.createPattern(soil, 'repeat');

/* ---------- world: land cells and the painted ground ---------- */
const N = Math.ceil(R * 2 / CELL), PX = 6, paint = make(Math.ceil(R * 2 / PX), Math.ceil(R * 2 / PX), () => {}), pg = paint.getContext('2d');
let cells, land, TOTAL = 0;
function newLand(){ cells = []; land = TEAMS.map(() => 0); TOTAL = 0; pg.globalAlpha = 1; pg.fillStyle = GREY[1]; pg.fillRect(0, 0, paint.width, paint.height);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++){ const x = (i + .5) * CELL - R, y = (j + .5) * CELL - R, inside = Math.hypot(x, y) < R - 12; if (inside) TOTAL++;
    const q = Math.random(); cells.push({ on:inside, x:x + rnd(-16, 16), y:y + rnd(-14, 14), o:-1, t:-9, k:q < .17 ? 0 : q < .36 ? 1 : q < .47 ? 2 : q < .55 ? 3 : q < .575 ? 4 : q < .65 ? 5 : -1, s:rnd(.8, 1.15) }); } }
function claim(cl){ const r = radiusOf(cl.n) * 1.05 + 10, o = cl.o; pg.globalAlpha = .55; pg.drawImage(SPR[o].stamp, (cl.x + R - r * 1.15) / PX, (cl.y + R - r * 1.15) / PX, r * 2.3 / PX, r * 2.3 / PX);
  const x0 = Math.max(0, (cl.x - r + R) / CELL | 0), x1 = Math.min(N - 1, (cl.x + r + R) / CELL | 0), y0 = Math.max(0, (cl.y - r + R) / CELL | 0), y1 = Math.min(N - 1, (cl.y + r + R) / CELL | 0);
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++){ const c = cells[j * N + i]; if (!c.on || c.o === o || time - c.t < .7) continue;
    if (Math.hypot((i + .5) * CELL - R - cl.x, (j + .5) * CELL - R - cl.y) < r){ if (c.o >= 0) land[c.o]--; land[o]++; c.o = o; c.t = time; } } }

/* ---------- swarms ---------- */
let time = 0, left = ROUND, mode = 'menu', teams = [], clusters = [], strays = [], me = null, maxShown = 120;
const strength = c => c.n * (1 + CLUMP * c.c);
function cluster(o, x, y, n){ const c = { o, x, y, vx:0, vy:0, hx:1, hy:0, n, c:0, motes:[], spin:rnd(0, 6), carry:0, shield:0, born:time, dash:0, hit:0, main:true };
  for (let i = 0; i < Math.min(n, maxShown); i++) c.motes.push(mote(x + rnd(-30, 30), y + rnd(-30, 30))); clusters.push(c); return c; }
const mote = (x, y) => ({ x, y, vx:0, vy:0, k:rnd(22, 46), ph:rnd(0, 6), t:-9 });
function spot(far){ let best = null, bd = -1e9; for (let i = 0; i < 14; i++){ const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * (R - (far ? 160 : 40)), x = Math.cos(a) * d, y = Math.sin(a) * d; if (!far) return [x, y]; let m = 1e9; for (const c of clusters) m = Math.min(m, Math.hypot(c.x - x, c.y - y) - radiusOf(c.n)); if (m > bd){ bd = m; best = [x, y]; } } return best; }
function stray(){ // coloured land gives birth to more lights than grey land does
  let x, y; for (let i = 0; i < 4; i++){ [x, y] = spot(false); const c = cells[((y + R) / CELL | 0) * N + ((x + R) / CELL | 0)]; if (c && c.o >= 0) break; } return { x, y, ph:rnd(0, 6), a:rnd(0, TAU) }; }
function addMote(c, x, y){ const m = mote(x, y); m.t = time; m.vx = c.vx; m.vy = c.vy; c.motes.push(m); if (c.motes.length > Math.min(Math.ceil(c.n), maxShown)){ const i = Math.random() * (c.motes.length - 1) | 0; c.motes[i] = c.motes[c.motes.length - 1]; c.motes.pop(); } }
function dropMote(c){ if (!c.motes.length) return null; const i = Math.random() * c.motes.length | 0, m = c.motes[i]; c.motes[i] = c.motes[c.motes.length - 1]; c.motes.pop(); return m; }
function winOver(a, b, amount){ // lights fly from b to a and change colour
  amount = Math.min(amount, b.n); b.n -= amount; a.n += amount; a.carry += amount;
  while (a.carry >= 1){ a.carry--; const m = b.motes.length > Math.min(b.n, maxShown) ? dropMote(b) : null; addMote(a, m ? m.x : b.x + rnd(-20, 20), m ? m.y : b.y + rnd(-20, 20)); if (a.o === 0) chime(); }
  b.hit = time; a.hit = time;
  if (b.n < 3){ while (b.motes.length){ const m = dropMote(b); a.n++; addMote(a, m.x, m.y); } b.n = 0; gone(b, a.o); } }
function gone(c, by){ clusters.splice(clusters.indexOf(c), 1); const T = teams[c.o]; if (T.sat === c){ T.sat = null; return; }
  if (T.sat){ T.main = T.sat; T.main.main = true; T.sat = null; } else { T.main = null; T.back = time + (c.o ? 3 : 1.7); }
  if (c.o === 0 && !T.main){ say('Işıkların ' + TEAMS[by][0] + ' sürüsüne katıldı. Yeniden doğuyorsun.', 2.4); buzz(60); } else if (by === 0 && !T.main){ say(TEAMS[c.o][0] + ' sürüsü sana katıldı!', 1.8); T0().joined++; fanfare(); } }
const T0 = () => teams[0];
function split(T){ const m = T.main; if (!m || T.sat || m.n < 16) return false; const half = Math.floor(m.n / 2), s = cluster(m.o, m.x, m.y, 0); s.main = false; s.n = half; m.n -= half;
  for (let i = m.motes.length >> 1; i > 0; i--) s.motes.push(dropMote(m)); s.hx = m.hx; s.hy = m.hy; s.dash = time; s.vx = m.hx * 520; s.vy = m.hy * 520; T.sat = s; return true; }
function newRound(player){ time = 0; left = ROUND; clusters = []; strays = []; newLand(); teams = TEAMS.map((t, o) => ({ o, main:null, sat:null, back:0, joined:0, bot:o > 0 || !player, dx:0, dy:0, think:0, goal:null, bold:rnd(.7, .92), sly:Math.random() < .5 }));
  teams.forEach((T, i) => { const a = i / TEAMS.length * TAU + .4, d = R * .62; T.main = cluster(i, Math.cos(a) * d, Math.sin(a) * d, START_N); T.main.shield = 3; });
  while (strays.length < STRAYS) strays.push(stray()); me = teams[0]; }

/* ---------- rivals ---------- */
function think(T){ const m = T.main; T.think = time + rnd(.22, .42); let fx = 0, fy = 0, danger = 0, prey = null, pd = 1e9;
  for (const e of clusters){ if (e.o === T.o) continue; const dx = m.x - e.x, dy = m.y - e.y, d = Math.hypot(dx, dy) || 1, gap = d - radiusOf(m.n) - radiusOf(e.n);
    if (strength(e) > m.n * EDGE && gap < 150){ const w = (160 - gap) / d; fx += dx * w; fy += dy * w; danger = Math.max(danger, gap < 30 && strength(e) < m.n * (1 + CLUMP) / EDGE ? 2 : 1); }
    else if ((T.sly ? strength(e) : e.n) < m.n * T.bold && gap < 280 && e.shield <= 0 && gap < pd && !(T.tired > time)){ pd = gap; prey = e; } }
  if (danger === 2 && T.sly){ T.dx = T.dy = 0; return; }                    // stand and gather: strong enough that way
  if (danger){ const ed = Math.hypot(m.x, m.y); if (ed > R - 220){ fx -= m.x / ed * 90; fy -= m.y / ed * 90; } const l = Math.hypot(fx, fy) || 1; T.dx = fx / l; T.dy = fy / l; T.goal = null; return; }
  if (prey){ if (T.chase !== prey){ T.chase = prey; T.since = time; } else if (time - T.since > 5){ T.tired = time + 4; T.chase = null; }
    const lead = clamp(pd / 200, 0, .8); go(T, prey.x + prey.vx * lead, prey.y + prey.vy * lead); if (pd > 60 && pd < 190 && strength(prey) < m.n * .38 && Math.random() < .3) split(T); return; }
  if (!T.goal || time > T.goal.until || Math.hypot(T.goal.x - m.x, T.goal.y - m.y) < 30){ let best = -1e9; // nearest lights, or land that is not ours yet
    for (let i = 0; i < 16; i++){ const s = pick(strays); if (s){ const v = 60 - Math.hypot(s.x - m.x, s.y - m.y) * .3; if (v > best){ best = v; T.goal = { x:s.x, y:s.y }; } } const c = pick(cells); if (c.on && c.o !== T.o){ const v = (m.n > 40 ? 75 : 30) - Math.hypot(c.x - m.x, c.y - m.y) * .22; if (v > best){ best = v; T.goal = { x:c.x, y:c.y }; } } }
    T.goal.until = time + 3; }
  go(T, T.goal.x, T.goal.y); }
function go(T, x, y){ const dx = x - T.main.x, dy = y - T.main.y, l = Math.hypot(dx, dy) || 1; T.dx = dx / l; T.dy = dy / l; }

/* ---------- one step ---------- */
let paintT = 0;
function step(dt, quiet){ time += dt; if (mode === 'play') left -= dt;
  for (const T of teams){ if (!T.main){ if (time > T.back){ const [x, y] = spot(true); T.main = cluster(T.o, x, y, START_N + Math.min(16, land[T.o] * .03 | 0)); T.main.shield = 2.5; if (T.o === 0 && mode === 'play') say('Yeni sürün hazır', 1); } continue; }
    if (T.bot){ if (time > T.think) think(T); } else { T.dx = input.x; T.dy = input.y; } }
  for (const c of clusters){ const T = teams[c.o]; let dx = T.dx, dy = T.dy, sp = speedOf(c.n) * (T.bot && c.o ? RIVAL_SPEED : 1); if (c.shield > 0) c.shield -= dt;
    if (!c.main){ const age = time - c.dash, mx = T.main.x - c.x, my = T.main.y - c.y, d = Math.hypot(mx, my) || 1;
      if (age < .75){ dx = c.hx; dy = c.hy; sp = 470; } else if (age > 1.5 || d > 420){ dx = mx / d; dy = my / d; sp = 235; if (d < radiusOf(T.main.n) * .7){ T.main.n += c.n; c.motes.forEach(m => T.main.motes.length < maxShown && T.main.motes.push(m)); clusters.splice(clusters.indexOf(c), 1); T.sat = null; continue; } } else { dx = dy = 0; } }
    const moving = dx || dy; if (time - c.hit < .15) sp *= .93; c.vx += (dx * sp - c.vx) * Math.min(1, dt * 7); c.vy += (dy * sp - c.vy) * Math.min(1, dt * 7); c.c = clamp(c.c + (moving ? -3.2 : 1.9) * dt, 0, 1);
    if (moving){ const l = Math.hypot(c.vx, c.vy); if (l > 20){ c.hx += (c.vx / l - c.hx) * Math.min(1, dt * 9); c.hy += (c.vy / l - c.hy) * Math.min(1, dt * 9); const h = Math.hypot(c.hx, c.hy) || 1; c.hx /= h; c.hy /= h; } }
    c.x += c.vx * dt; c.y += c.vy * dt; const d = Math.hypot(c.x, c.y), lim = R - 26; if (d > lim){ c.x *= lim / d; c.y *= lim / d; }
    if (c.n > SOFT_N) c.n -= (c.n - SOFT_N) * SHED * dt; while (c.motes.length > Math.min(Math.ceil(c.n), maxShown)) dropMote(c); }
  // two swarms touch: the stronger one wins lights over
  for (let i = 0; i < clusters.length; i++) for (let j = i + 1; j < clusters.length; j++){ let a = clusters[i], b = clusters[j]; if (a.o === b.o || a.shield > 0 || b.shield > 0 || !a.n || !b.n) continue;
    if (Math.hypot(a.x - b.x, a.y - b.y) > (radiusOf(a.n) + radiusOf(b.n)) * .82) continue; let sa = strength(a), sb = strength(b); if (sa < sb){ [a, b] = [b, a]; [sa, sb] = [sb, sa]; } if (sa < sb * EDGE) continue;
    winOver(a, b, (8 + .45 * b.n) * clamp((sa / sb - 1) * 1.6, .5, 1.6) * dt); if (!b.n){ i = -1; break; } }
  // free lights drift, and join a swarm that comes near
  for (let i = strays.length - 1; i >= 0; i--){ const s = strays[i]; s.a += rnd(-2, 2) * dt; let vx = Math.cos(s.a) * 9, vy = Math.sin(s.a) * 9, joined = false;
    for (const c of clusters){ const dx = c.x - s.x, dy = c.y - s.y, r = radiusOf(c.n); if (Math.abs(dx) > r + 60 || Math.abs(dy) > r + 60) continue; const d = Math.hypot(dx, dy); if (d < r * .9){ c.n++; addMote(c, s.x, s.y); if (c.o === 0) chime(); joined = true; break; } if (d < r + 46){ vx = dx / d * 190; vy = dy / d * 190; } }
    if (joined){ strays[i] = strays[strays.length - 1]; strays.pop(); continue; } s.x += vx * dt; s.y += vy * dt; if (Math.hypot(s.x, s.y) > R - 30) s.a = Math.atan2(-s.y, -s.x); }
  if (strays.length < STRAYS && Math.random() < dt * BIRTHS) strays.push(stray());
  if ((paintT -= dt) <= 0){ paintT = .06; for (const c of clusters) claim(c); }
  if (!quiet) for (const c of clusters) swarm(c, dt); }
// every creature chases its own place in a slowly turning spiral; the spiral is long when moving and round when gathered
function swarm(c, dt){ const r = radiusOf(c.n) * .95, L = 1 + .8 * (1 - c.c), P = 1 / (1 + .5 * (1 - c.c)), back = (1 - c.c) * r * .55, V = c.motes.length; c.spin += dt * (.25 + c.c * 1.5);
  for (let i = 0; i < V; i++){ const m = c.motes[i], a = i * 2.39996 + c.spin, q = Math.sqrt((i + 1.5) / V) * r, w = Math.sin(time * 3 + m.ph) * 5, u = Math.cos(a) * q * L - back + w, v = Math.sin(a) * q * P + w;
    const tx = c.x + u * c.hx - v * c.hy, ty = c.y + u * c.hy + v * c.hx; m.vx += ((tx - m.x) * m.k + (c.vx * .85 - m.vx) * 8) * dt; m.vy += ((ty - m.y) * m.k + (c.vy * .85 - m.vy) * 8) * dt; m.x += m.vx * dt; m.y += m.vy * dt; } }

/* ---------- drawing ---------- */
const cam = { x:0, y:0, z:.8 }, room = { w:1, h:1 }; // room: the part of the screen the result panel leaves free, where the whole world is shown
function measure(){ const e = $('end'), was = e.hidden; e.hidden = false; const side = W > H && H < 560; room.w = side ? W - e.offsetWidth : W; room.h = side ? H : H - e.offsetHeight + 28; e.hidden = was; }
addEventListener('resize', () => { if (mode === 'end') measure(); });
function camera(dt){ let tx = cam.x, ty = cam.y, tz = cam.z, sp = 5; const base = Math.min(W, H * .62);
  if (mode === 'play'){ const m = me.main; if (m){ tx = m.x; ty = m.y; tz = clamp(base / (radiusOf(m.n) * 2.2 + 330), .4, 1.25); if (me.sat){ tx += (me.sat.x - m.x) * .25; ty += (me.sat.y - m.y) * .25; tz *= .9; } } }
  else if (mode === 'menu'){ const m = teams[0].main || clusters[0]; if (m){ tx = m.x; ty = m.y + 40; } tz = base / 620; sp = 1.5; }
  else { tz = Math.min(room.w - 20, room.h - 20) / (R * 2 + 40); tx = (W - room.w) / 2 / tz; ty = (H - room.h) / 2 / tz; sp = 2.6; }
  const k = 1 - Math.exp(-dt * sp); cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k; cam.z += (tz - cam.z) * (1 - Math.exp(-dt * (mode === 'end' ? 2.6 : 2))); }
const pop = t => t >= 1 ? 1 : 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
function draw(){ const z = cam.z * DPR, ox = W * DPR / 2 - cam.x * z, oy = H * DPR / 2 - cam.y * z, vw = W / cam.z / 2, vh = H / cam.z / 2, x0 = cam.x - vw, x1 = cam.x + vw, y0 = cam.y - vh, y1 = cam.y + vh;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = '#15151f'; cx.fillRect(0, 0, cv.width, cv.height); cx.setTransform(z, 0, 0, z, ox, oy);
  cx.fillStyle = '#0c0c14'; cx.beginPath(); cx.arc(0, 26, R + 14, 0, TAU); cx.fill(); cx.fillStyle = '#5d627a'; cx.beginPath(); cx.arc(0, 0, R + 10, 0, TAU); cx.fill();
  cx.save(); cx.beginPath(); cx.arc(0, 0, R, 0, TAU); cx.clip(); cx.imageSmoothingEnabled = true; cx.drawImage(paint, -R, -R, paint.width * PX, paint.height * PX);
  if (cam.z > .3){ cx.fillStyle = soilP; cx.fillRect(Math.max(x0, -R), Math.max(y0, -R), Math.min(x1, R) - Math.max(x0, -R), Math.min(y1, R) - Math.max(y0, -R)); } cx.restore();
  // plants wake up with a small pop
  const i0 = clamp((x0 - 60 + R) / CELL | 0, 0, N - 1), i1 = clamp((x1 + 60 + R) / CELL | 0, 0, N - 1), j0 = clamp((y0 - 30 + R) / CELL | 0, 0, N - 1), j1 = clamp((y1 + 90 + R) / CELL | 0, 0, N - 1);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++){ const c = cells[j * N + i]; if (!c.on || c.k < 0) continue; const on = c.o >= 0, s = (c.k === 4 ? 86 : c.k === 2 ? 74 : 50) * c.s * (on ? pop((time - c.t) * 2.2) : .92); if (s > 1) cx.drawImage(on ? GROW[c.o][c.k] : SLEEP[c.k], c.x - s / 2, c.y - s * .92, s, s); }
  const seen = (x, y, p) => x > x0 - p && x < x1 + p && y > y0 - p && y < y1 + p;
  for (const s of strays) if (seen(s.x, s.y, 20)){ const p = Math.sin(time * 4 + s.ph), f = Math.cos(s.a) < 0 ? -1 : 1; cx.setTransform(z * f, 0, 0, z, ox + s.x * z, oy + (s.y + p * 3) * z); cx.drawImage(p > 0 ? FREE : FREE2, -13, -8, 26, 16); }
  const order = clusters.slice().sort((a, b) => a.n - b.n), full = maxShown;
  for (const c of order){ const r = radiusOf(c.n); if (!seen(c.x, c.y, r * 2.4)) continue; const S = SPR[c.o]; cx.setTransform(z, 0, 0, z, ox, oy); cx.drawImage(S.halo, c.x - r * 1.7, c.y - r * 1.7, r * 3.4, r * 3.4);
    if (c.c > .15 || c.shield > 0){ cx.globalAlpha = c.shield > 0 ? .55 + Math.sin(time * 9) * .25 : c.c * .85; cx.strokeStyle = TEAMS[c.o][3]; cx.lineWidth = 3 + c.c * 2; cx.beginPath(); cx.arc(c.x, c.y, r * (1.28 - c.c * .16), 0, TAU); cx.stroke(); cx.globalAlpha = 1; }
    const w = 29 * (1 + Math.min(.7, Math.max(0, c.n - full) / 260)), h = w * .625;
    for (const m of c.motes){ let l = Math.hypot(m.vx, m.vy); const ux = l > 8 ? m.vx / l : c.hx, uy = l > 8 ? m.vy / l : c.hy; cx.setTransform(ux * z, uy * z, -uy * z, ux * z, ox + m.x * z, oy + m.y * z); cx.drawImage(time - m.t < .35 ? S.w : Math.sin(time * 13 + m.ph) > 0 ? S.a : S.b, -w * .55, -h / 2, w, h); }
    if (!c.main) continue; const s = 46 + Math.min(26, c.n * .12), bob = Math.sin(time * 5 + c.o) * 2; cx.setTransform(z, 0, 0, z, ox + c.x * z, oy + (c.y + bob) * z); cx.drawImage(S.lead, -s / 2, -s * .56, s, s);
    cx.fillStyle = '#2a1a2e'; const e = s / 46, lx = c.hx * 3 * e, ly = c.hy * 2.4 * e; for (const k of [-1, 1]){ cx.beginPath(); cx.ellipse(k * 4.6 * e + lx, -1.6 * e + ly, 1.9 * e, 2.7 * e, 0, 0, TAU); cx.fill(); } }
  if (mode === 'play') labels(ox, oy, z); if (mode === 'play' && stick) joystick(); }
function labels(ox, oy, z){ const mine = me.main ? strength(me.main) : 0; cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.font = '700 17px Fredoka, system-ui, sans-serif';
  for (const c of clusters){ const x = (ox + c.x * z) / DPR, y = (oy + (c.y - radiusOf(c.n) * 1.12 - 24) * z) / DPR; if (x < -40 || x > W + 40 || y < -20 || y > H + 20) continue;
    const t = String(Math.round(c.n)), foe = c.o !== 0, w = cx.measureText(t).width + (foe ? 40 : 22); cx.fillStyle = '#15151fcc'; cx.beginPath(); cx.roundRect(x - w / 2, y - 14, w, 28, 14); cx.fill();
    if (!foe){ cx.fillStyle = '#ffe596'; cx.fillText(t, x, y + 1); continue; }
    const s = strength(c), up = s > mine * EDGE, down = mine > s * EDGE; cx.fillStyle = up ? '#ff8f86' : down ? '#8ff0bd' : '#fffaf0'; cx.fillText(t, x + 9, y + 1); const tx = x - w / 2 + 16; cx.beginPath();
    if (up){ cx.moveTo(tx - 6, y + 5); cx.lineTo(tx + 6, y + 5); cx.lineTo(tx, y - 6); } else if (down){ cx.moveTo(tx - 6, y - 5); cx.lineTo(tx + 6, y - 5); cx.lineTo(tx, y + 6); } else { cx.rect(tx - 6, y - 5, 12, 3.5); cx.rect(tx - 6, y + 2, 12, 3.5); } cx.fill(); } }
function joystick(){ cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.lineWidth = 3; cx.strokeStyle = '#ffffff59'; cx.beginPath(); cx.arc(stick.x, stick.y, 46, 0, TAU); cx.stroke(); cx.fillStyle = '#ffffff8c'; cx.beginPath(); cx.arc(stick.x + input.x * 34, stick.y + input.y * 34, 19, 0, TAU); cx.fill(); }

/* ---------- hud, messages, end ---------- */
const mg = $('mini').getContext('2d'), pct = o => land[o] / TOTAL * 100, show = v => '%' + (v < 10 ? v.toFixed(1).replace('.', ',') : Math.round(v));
$('share').innerHTML = TEAMS.map(t => `<i style="background:${t[2]};width:0"></i>`).join('');
let hudT = 0, msgUntil = 0, newsUntil = 0, tip = 0, tipT = 0;
function say(t, s, hint){ const now = performance.now(); if (mode !== 'play' || (hint && now < newsUntil)) return; if (!hint) newsUntil = now + s * 1000; $('msg').textContent = t; $('msg').classList.add('on'); msgUntil = now + s * 1000; }
const rankOf = o => 1 + land.filter((v, i) => v > land[o] || (v === land[o] && i < o)).length;
function hud(){ const s = Math.max(0, Math.ceil(left)); $('clock').textContent = (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); $('clock').classList.toggle('hot', s <= 15); $('mine').textContent = show(pct(0)) + ' · ' + rankOf(0) + '. sıra';
  [...$('share').children].forEach((e, i) => { e.style.width = pct(i) + '%'; }); $('split').disabled = !me.main || !!me.sat || me.main.n < 16;
  if (performance.now() > msgUntil) $('msg').classList.remove('on');
  mg.clearRect(0, 0, 176, 176); mg.save(); mg.beginPath(); mg.arc(88, 88, 82, 0, TAU); mg.clip(); mg.drawImage(paint, 6, 6, 164, 164); mg.restore(); mg.lineWidth = 5; mg.strokeStyle = '#fffaf0'; mg.beginPath(); mg.arc(88, 88, 83, 0, TAU); mg.stroke();
  for (const c of clusters){ const x = 88 + c.x / R * 82, y = 88 + c.y / R * 82, r = c.o ? 5 : 8; blob(mg, x, y, r + 2.5, r + 2.5, '#15151f'); blob(mg, x, y, r, r, TEAMS[c.o][3]); } }
function tips(){ if (tip > 3 || !me.main) return; const say2 = t => say(t, .6, true); // first round only
  if (tip === 0){ say2('Parmağını sürükle, ışıkları topla'); if (me.main.n >= START_N + 6) next(); } else if (tip === 1){ say2('Şimdi bırak: sürün toplanır ve güçlenir'); if (me.main.c > .9) next(); }
  else if (tip === 2 && me.main.n >= 26){ say2('Böl düğmesi sürünün yarısını ileri fırlatır'); if (me.sat || time - tipT > 14) next(); } else if (tip === 3 && !me.sat){ say('En çok yeri renklendiren kazanır', 3); next(); try { localStorage.setItem('isik-tip', '1'); } catch (e) {} }
  function next(){ tip++; tipT = time; } }
function finish(){ mode = 'end'; stick = null; input.x = input.y = 0; $('hud').hidden = true; fanfare(); const rows = TEAMS.map((t, i) => [i, t[0], pct(i)]).sort((a, b) => b[2] - a[2]), place = rows.findIndex(r => !r[0]) + 1, top = rows[0][2] || 1, awake = land.reduce((a, b) => a + b, 0) / TOTAL * 100;
  $('endT').textContent = place === 1 ? 'Birinci oldun!' : place + '. oldun'; $('endS').textContent = 'Dünyanın ' + show(awake) + ' kadarı uyandı.' + (T0().joined ? ' Sana ' + T0().joined + ' sürü katıldı.' : '');
  $('rank').innerHTML = rows.map(([i, n, p]) => `<li${i ? '' : ' class="me"'}><span>${n}</span><i style="width:${p / top * 100}%;background:${TEAMS[i][2]}"></i><span>${show(p)}</span></li>`).join(''); measure(); setTimeout(() => { if (mode === 'end') $('end').hidden = false; }, 1500); }
function play(){ newRound(true); mode = 'play'; $('menu').hidden = $('end').hidden = true; $('hud').hidden = false; cam.x = me.main.x; cam.y = me.main.y; let known = false; try { known = !!localStorage.getItem('isik-tip'); } catch (e) {} tip = known ? 9 : 0; newsUntil = 0; warned = false; hudT = 0; }
let warned = false;

/* ---------- sound: a soft scale that climbs while lights keep joining ---------- */
let AC = null, loud = true, note = 0, noteT = 0; const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
function tone(f, v, len, type){ if (!loud || !AC || mode === 'menu') return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + len + .02); }
function chime(){ const n = performance.now(); if (n - noteT < 55) return; note = n - noteT > 900 ? 0 : (note + 1) % SCALE.length; noteT = n; tone(392 * Math.pow(2, SCALE[note] / 12), .05, .22); }
function fanfare(){ [0, 4, 7, 12].forEach((s, i) => setTimeout(() => tone(330 * Math.pow(2, s / 12), .09, .4, 'triangle'), i * 90)); }
const wake = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} }, buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

/* ---------- input: drag anywhere, or arrow keys / WASD and space ---------- */
const input = { x:0, y:0 }, keys = {}; let stick = null;
cv.addEventListener('pointerdown', e => { if (mode !== 'play' || stick) return; stick = { id:e.pointerId, x:e.clientX, y:e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
cv.addEventListener('pointermove', e => { if (!stick || e.pointerId !== stick.id) return; const dx = e.clientX - stick.x, dy = e.clientY - stick.y, l = Math.hypot(dx, dy); if (l < 8){ input.x = input.y = 0; return; } input.x = dx / l; input.y = dy / l; if (l > 64){ stick.x = e.clientX - dx / l * 64; stick.y = e.clientY - dy / l * 64; } });
const lift = e => { if (stick && e.pointerId === stick.id){ stick = null; input.x = input.y = 0; } }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, lift);
const DIR = { ArrowLeft:[-1, 0], KeyA:[-1, 0], ArrowRight:[1, 0], KeyD:[1, 0], ArrowUp:[0, -1], KeyW:[0, -1], ArrowDown:[0, 1], KeyS:[0, 1] };
function key(e, on){ if (mode !== 'play') return; if (e.code === 'Space'){ e.preventDefault(); if (on && !e.repeat) doSplit(); return; } if (!DIR[e.code]) return; e.preventDefault(); keys[e.code] = on; let x = 0, y = 0; for (const k in keys) if (keys[k]){ x += DIR[k][0]; y += DIR[k][1]; } const l = Math.hypot(x, y) || 1; input.x = x / l; input.y = y / l; }
addEventListener('keydown', e => key(e, true)); addEventListener('keyup', e => key(e, false)); addEventListener('blur', () => { for (const k in keys) keys[k] = false; stick = null; input.x = input.y = 0; });
const doSplit = () => { if (mode === 'play' && split(me)){ tone(523, .1, .25, 'triangle'); buzz(20); } };
$('split').addEventListener('pointerdown', e => { e.preventDefault(); doSplit(); }); $('split').addEventListener('click', e => { if (e.detail === 0) doSplit(); });
$('go').onclick = $('again').onclick = () => { wake(); play(); };
$('snd').onclick = () => { loud = !loud; $('snd').setAttribute('aria-pressed', loud); $('snd').setAttribute('aria-label', loud ? 'Sesi kapat' : 'Sesi aç'); };
document.addEventListener('contextmenu', e => e.preventDefault());

/* ---------- loop ---------- */
let last = performance.now(), slow = 0;
function frame(now){ requestAnimationFrame(frame); const raw = (now - last) / 1000, dt = Math.min(.034, raw); last = now; if (raw > .5) return; // came back from the background
  slow = slow * .97 + (raw > .024 ? .03 : 0); if (slow > .6 && (quality > 1 || maxShown > 70)){ slow = 0; if (quality > 1){ quality = Math.max(1, quality - .5); resize(); } else maxShown = 70; } // weak phone: fewer pixels first, then fewer creatures
  if (mode !== 'end') step(dt); else { time += dt; for (const c of clusters){ c.vx = c.vy = 0; c.c = Math.min(1, c.c + dt); swarm(c, dt); } }
  if (mode === 'play'){ if (!warned && left < 30){ warned = true; say('Son 30 saniye!', 1.6); } tips(); if ((hudT -= dt) <= 0){ hudT = .15; hud(); } if (left <= 0) finish(); }
  camera(dt); draw(); }
newRound(false); for (let i = 0; i < 1100; i++) step(1 / 20, true); // the menu shows a world already waking up
cam.x = teams[0].main ? teams[0].main.x : 0; cam.y = teams[0].main ? teams[0].main.y : 0; requestAnimationFrame(frame);
if (location.hash === '#debug') window.__isik = { get s(){ return { mode, left, time, teams, clusters, strays, land, TOTAL, quality, maxShown }; }, play, finish, split:() => split(me), auto:v => { me.bot = v; }, input, set left(v){ left = v; },
  sim(player, sec, keep){ if (!keep) newRound(player); mode = 'play'; for (let i = 0; i < (sec || ROUND) * 30; i++) step(1 / 30, true); mode = 'menu'; return land.map((_, i) => +pct(i).toFixed(1)); } };
}
