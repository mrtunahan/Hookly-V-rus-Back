// Germ Gang: what lasts from round to round. Gems, cups and ranks, the weekly table, workshop levels, daily tasks, events and duels by code. No drawing here; the pages are in sekmeler.js, the numbers in veri.js.
// Everything is counted from rounds that were really played on this phone. There is no server.
'use strict';
const Prog = (() => {
const KEY = 'isik-ilerleme', DAY = 864e5, me = { now:() => new Date() }, whole = (v, top = 1e9) => clamp(Math.floor(+v) || 0, 0, top), list = (a, n, top) => Array.from({ length:n }, (_, i) => whole(Array.isArray(a) ? a[i] : 0, top));
const today = () => { const d = me.now(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }, weekOf = d => Math.floor((d + 3) / 7); // days since 1970 by the phone's own calendar; weeks begin on Monday

/* ---------- the saved part. Whatever is broken or missing falls back to the start ---------- */
let s = {}; const noWeek = no => ({ no, tur:0, kim:0, p:list([], LOOKS.length + 1) }), noDay = no => ({ no, n:[0, 0, 0], al:[0, 0, 0], ruh:0, har:0 });
function read(){ let o; try { o = JSON.parse(store.get(KEY)); } catch (e) {} if (!o || typeof o !== 'object') o = { gem:PURSE }; const w = o.hafta || {}, g = o.gun || {}, k = o.odul;
  s = { gem:whole(o.gem), kupa:whole(o.kupa), rutbe:whole(o.rutbe, RANKS.length - 1), lv:list(o.lv, SPIRITS.length, LEVELS.length).map(v => Math.max(1, v)), renk:list(o.renk, SPIRITS.length, 2), alinan:whole(o.alinan, 2 ** SPIRITS.length - 1), hafta:{ no:whole(w.no), tur:whole(w.tur), kim:whole(w.kim, 2 ** (LOOKS.length + 1) - 1), p:list(w.p, LOOKS.length + 1) }, odul:k && whole(k.gem) ? { yer:whole(k.yer, LOOKS.length + 1), gem:whole(k.gem, 1000) } : null,
    gun:{ no:whole(g.no), n:list(g.n, 3), al:list(g.al, 3, 1), ruh:whole(g.ruh), har:whole(g.har) }, duello:(Array.isArray(o.duello) ? o.duello : []).filter(d => d && MAPS[d.map] && d.seed >= 0).slice(0, 12) }; roll(); }
const save = () => store.set(KEY, JSON.stringify(s));
// a new day or a new week. A finished task that was not collected pays by itself, and last week's prize waits until it is taken
function roll(){ const d = today(), w = weekOf(d); if (s.gun.no !== d){ if (s.gun.no) tasks(s.gun.no).forEach(t => { if (t.done && !t.taken) s.gem += t.gem; }); s.gun = noDay(d); save(); }
  if (s.hafta.no !== w){ if (s.hafta.tur){ const yer = table().findIndex(r => r.me) + 1; s.odul = { yer, gem:(WEEKLY[yer - 1] || WEEKLY[WEEKLY.length - 1]) + (s.odul ? s.odul.gem : 0) }; } s.hafta = noWeek(w); save(); } }

/* ---------- ranks and the weekly table ---------- */
// the table holds the swarms of your own rounds: every one of them collects cups for its place, just like you. Row 0 is you, the others go by their colour (LOOKS)
function table(){ return s.hafta.p.map((p, i) => ({ me:!i, look:i - 1, p })).filter(r => r.me || s.hafta.kim >> r.look + 1 & 1).sort((a, b) => b.p - a.p || a.look - b.look); }
function rank(){ const i = s.rutbe, [name, from, , skill] = RANKS[i], next = RANKS[i + 1]; return { i, name, cups:s.kupa, skill, next:next && next[0], left:next ? next[1] - s.kupa : 0, part:next ? (s.kupa - from) / (next[1] - from) : 1 }; }

/* ---------- today's three tasks: the same for the whole day ---------- */
const bits = v => { let n = 0; for (; v; v >>= 1) n += v & 1; return n; };
function tasks(day = s.gun.no){ const q = fixed(day * 7919); q(); return TASKS.map((row, i) => { const t = row[q() * row.length | 0], n = t.kinds ? bits(t.k === 'karakter' ? s.gun.ruh : s.gun.har) : s.gun.n[i]; return { ...t, now:Math.min(n, t.n), done:n >= t.n, taken:!!s.gun.al[i] }; }); }
function collect(i){ roll(); const t = tasks()[i]; if (!t || !t.done || t.taken) return 0; s.gun.al[i] = 1; s.gem += t.gem; save(); return t.gem; }
function prize(){ const o = s.odul; if (!o) return 0; s.odul = null; s.gem += o.gem; save(); return o.gem; }

/* ---------- events ---------- */
function event(){ const d = me.now(), y = d.getFullYear(), at = ([m, k], j) => Date.UTC(j, m - 1, k) / DAY, t = today(); for (const j of [y, y - 1]){ const a = at(NEWYEAR.from, j), b = at(NEWYEAR.to, j + 1); if (t >= a && t <= b) return { ...NEWYEAR, left:b - t + 1 }; } const w = weekOf(t); return { ...EVENTS[w % EVENTS.length], left:7 - (t + 3) % 7 }; }

/* ---------- the workshop ---------- */
const cool = lv => 1 - LEVELS.slice(0, lv).reduce((a, l) => a + (l && l.cool || 0), 0), has = (spirit, id) => LEVELS.slice(0, s.lv[spirit]).some(l => l && l.id === id);
function buy(spirit){ const l = LEVELS[s.lv[spirit]]; if (!l || s.gem < l.gem) return null; s.gem -= l.gem; s.lv[spirit]++; if (l.id === 'gece') s.renk[spirit] = 1; if (l.id === 'cimen') s.renk[spirit] = 2; save(); return l; }
const free = (spirit, skin) => !skin || has(spirit, skin === 1 ? 'gece' : 'cimen');
function wear(spirit, skin){ if (!free(spirit, skin)) return false; s.renk[spirit] = skin; save(); return true; }
const skin = spirit => free(spirit, s.renk[spirit]) ? s.renk[spirit] : 0, look = spirit => lookOf(spirit, skin(spirit));
// the shop: four characters, for gems only
const mine = spirit => !SPIRITS[spirit].gem || !!(s.alinan >> spirit & 1);
function adopt(spirit){ const c = SPIRITS[spirit].gem; if (mine(spirit) || s.gem < c) return false; s.gem -= c; s.alinan |= 1 << spirit; save(); return true; }

/* ---------- duels: eight signs carry the world's number, its map, a character and a share. Whoever types them in plays the same world from the same start.
   Codes for the first five worlds and six characters keep their first form; everything newer lies above OLD ---------- */
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', check = v => { let h = 7; for (let i = 0; i < 4; i++) h = (h * 31 + (Math.floor(v / 256 ** i) & 255) * 17 + 5) % 509; return h; };
const OLD = 30 * 32768 * 1001, SEEDS = 8192;
function encode({ seed, map, spirit, share }){ const old = map < 5 && (spirit < 6 || seed >= SEEDS), v = old ? (map * 6 + spirit % 6) * 32768 * 1001 + seed * 1001 + share : OLD + ((map * 10 + spirit) * SEEDS + seed % SEEDS) * 1001 + share; let n = v * 512 + (check(v % 4294967296) ^ (v % 512)), out = ''; for (let i = 0; i < 8; i++){ out = ABC[(n % 32 + i * 11) % 32] + out; n = Math.floor(n / 32); } return out.slice(0, 4) + '-' + out.slice(4); }
function decode(t){ const c = String(t).toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length !== 8 || [...c].some(k => !ABC.includes(k))) return null; let n = 0; for (let i = 0; i < 8; i++) n = n * 32 + (ABC.indexOf(c[i]) - (7 - i) * 11 % 32 + 32) % 32; const v = Math.floor(n / 512); if ((n % 512 ^ (v % 512)) !== check(v % 4294967296)) return null;
  const isOld = v < OLD, u = isOld ? v : v - OLD, many = isOld ? 6 : 10, seeds = isOld ? 32768 : SEEDS, share = u % 1001, seed = Math.floor(u / 1001) % seeds, k = Math.floor(u / 1001 / seeds), map = Math.floor(k / many); return map < MAPS.length ? { seed, map, spirit:k % many, share } : null; }
const same = d => s.duello.find(o => o.seed === d.seed && o.map === d.map);
function invite(map){ let seed; do seed = Math.random() * SEEDS | 0; while (same({ seed, map })); return { seed, map }; }
// a friend's code: a new duel to play, or the friend's answer to one that was already played here
function accept(text){ const c = decode(text); if (!c) return { error:'Bu kod doğru değil. Arkadaşının gönderdiği 8 harf ve rakamı aynen yaz.' }; const d = same(c); if (d && d.ben && d.ben.share === c.share && d.ben.spirit === c.spirit) return { error:'Bu senin kodun. Onu arkadaşına gönder.' };
  const o = { spirit:c.spirit, share:c.share }; if (d){ d.dost = o; save(); return { duel:d }; } const n = { seed:c.seed, map:c.map, ben:null, dost:o }; keep(n); return { duel:n }; }
function keep(d){ s.duello = [d, ...s.duello.filter(o => o !== d)].slice(0, 12); save(); }
const code = d => encode({ seed:d.seed, map:d.map, ...d.ben }), verdict = d => !d.ben || !d.dost ? null : Math.sign(d.ben.share - d.dost.share);

/* ---------- the end of a round. kind: '' a normal round, 'etkinlik' an event, 'duello' a duel. Only normal rounds move the cups. Longer rounds bring more, shorter ones less; three minutes is the measure ---------- */
function round(W, kind, duel){ roll(); const t = W.teams[0], duo = W.duo, land = W.teams.map(q => W.land[W.own(q.o)]), places = duo ? land.map((v, o) => o < 3 === land[0] >= land[3] ? 0 : 1) : land.map((v, o) => land.filter((x, i) => x > v || (x === v && i < o)).length), place = places[0], share = W.share(0), long = clamp((W.goal ? W.ran : W.len) / ROUND, .5, 2), worth = (a, i) => Math.round(a[i] * long), CUP = duo ? SIDES.cup : CUPS;
  const out = { place:place + 1, duo, kind, cups:0, gems:worth(duo ? SIDES.gem : GEMS, place) * (kind === 'etkinlik' ? 2 : 1), loot:t.gems * LOOT.worth, up:null, duel:null };
  if (!kind){ const was = s.kupa; s.kupa = Math.max(RANKS[s.rutbe][1], was + worth(CUP, place)); out.cups = s.kupa - was; while (RANKS[s.rutbe + 1] && s.kupa >= RANKS[s.rutbe + 1][1]){ s.rutbe++; out.up = { name:RANKS[s.rutbe][0], gem:RANKS[s.rutbe][2] }; s.gem += RANKS[s.rutbe][2]; }
    s.hafta.tur++; W.teams.forEach((q, o) => { const i = o ? LOOK[o] + 1 : 0; s.hafta.kim |= 1 << i; s.hafta.p[i] += Math.max(0, worth(CUP, places[o])); }); }
  const g = s.gun, n = { tur:1, anit:t.woke, evrim:t.lvl - t.choices, isik:Math.floor(t.xp), ilk3:place < (duo ? 1 : 3) ? 1 : 0, yut:t.joined, alan:Math.floor(share) }, before = tasks(); g.ruh |= 1 << t.spirit; g.har |= 1 << MAPS.findIndex(m => m.id === W.map.id); before.forEach((q, i) => { if (!q.kinds) g.n[i] = q.best ? Math.max(g.n[i], n[q.k]) : g.n[i] + n[q.k]; }); out.tasks = tasks().filter((q, i) => q.done && !before[i].done).length;
  if (duel){ duel.ben = { spirit:t.spirit, share:Math.min(1000, Math.round(share * 10)) }; keep(duel); out.duel = duel; } s.gem += out.gems + out.loot; save(); return out; }

read(); return Object.assign(me, { read, roll:() => roll(), table, rank, tasks, collect, prize, event, cool, has, buy, free, wear, skin, look, mine, adopt, encode, decode, invite, accept, code, verdict, round, day:() => 7 - (today() + 3) % 7, waiting:() => (roll(), { siralama:!!s.odul, etkinlikler:tasks().some(t => t.done && !t.taken) }), get s(){ return s; } });
})();
