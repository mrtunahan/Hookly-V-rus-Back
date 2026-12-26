// Germ Gang: what lasts from round to round. Gems, cups, the road of the ranks and its seasons, the weekly table, the laboratory (substances, recipes, upgrades), daily tasks, events and duels by code. No drawing here; the pages are in sekmeler.js, the numbers in veri.js.
// Everything is counted from rounds that were really played on this phone. There is no server.
'use strict';
const Prog = (() => {
const KEY = 'isik-ilerleme', DAY = 864e5, me = { now:() => new Date() }, whole = (v, top = 1e9) => clamp(Math.floor(+v) || 0, 0, top), list = (a, n, top) => Array.from({ length:n }, (_, i) => whole(Array.isArray(a) ? a[i] : 0, top));
const today = () => { const d = me.now(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }, weekOf = d => Math.floor((d + 3) / 7), monthOf = () => { const d = me.now(); return d.getFullYear() * 12 + d.getMonth(); }; // days since 1970 by the phone's own calendar; weeks begin on Monday, seasons on the first of a month
const rung = cups => YOL.reduce((a, q, k) => cups >= q.kupa ? k : a, 0); // the last step of the road that so many cups reach

/* ---------- the saved part. Whatever is broken or missing falls back to the start ---------- */
const s = {}; const noWeek = no => ({ no, tur:0, kim:0, p:list([], LOOKS.length + 1) }), noDay = no => ({ no, n:[0, 0, 0], al:[0, 0, 0], ruh:0, har:0, tek:owned() < 2 ? 1 : 0 }), KINDS = MADDE.length, SIX = 2 ** 6 - 1;
const bits = v => { let n = 0; for (; v; v >>= 1) n += v & 1; return n; }, owned = () => bits(s.alinan);
// a game saved before the laboratory was built: its six germs stay, and the levels of the old workshop become upgrades, rounded up
const fromLevels = lv => [(lv >= 5) + (lv >= 9), +(lv >= 7), +(lv >= 10), +(lv >= 3), (lv >= 2) + (lv >= 6)];
// zirve: the highest step reached in this season, whose prizes are paid; gordu: what the page of the ranks showed last, so that it can go on from there; sonuc: the prize of the season before, until it is taken. A game saved before there were steps: what lies behind it counts as paid
function read(){ let o; try { o = JSON.parse(store.get(KEY)); } catch (e) {} const old = !!o && typeof o === 'object' && !Array.isArray(o); if (!old) o = { gem:PURSE }; const before = old && !Array.isArray(o.madde), w = o.hafta || {}, g = o.gun || {}, k = o.odul, z = o.sezon || {}, e = o.sonuc, v = o.gordu, kupa = Math.max(whole(o.kupa), RANKS[whole(o.rutbe, RANKS.length - 1)][1]), at = rung(kupa), zirve = Math.max(at, whole(o.zirve, YOL.length - 1));
  Object.assign(s, { gem:whole(o.gem), kupa, rutbe:YOL[at].r, zirve, gordu:v ? { kupa:whole(v.kupa), zirve:whole(v.zirve, zirve) } : { kupa, zirve }, sezon:{ no:whole(z.no), tur:whole(z.tur) }, sonuc:e && whole(e.gem) ? { ay:whole(e.ay, 11), rutbe:whole(e.rutbe, RANKS.length - 1), gem:whole(e.gem, 5000) } : null, madde:Array.isArray(o.madde) ? list(o.madde, KINDS, 9999) : [...HEDIYE], up:before ? list(o.lv, SPIRITS.length, 10).flatMap(fromLevels) : list(o.up, SPIRITS.length * KINDS, UPS.length), renk:list(o.renk, SPIRITS.length, 2), alinan:whole(o.alinan, 2 ** SPIRITS.length - 1) | (before ? SIX : 0), hafta:{ no:whole(w.no), tur:whole(w.tur), kim:whole(w.kim, 2 ** (LOOKS.length + 1) - 1), p:list(w.p, LOOKS.length + 1) }, odul:k && whole(k.gem) ? { yer:whole(k.yer, LOOKS.length + 1), gem:whole(k.gem, 1000) } : null,
    gun:{ no:whole(g.no), n:list(g.n, 3), al:list(g.al, 3, 1), ruh:whole(g.ruh), har:whole(g.har), tek:whole(g.tek, 1) }, duello:(Array.isArray(o.duello) ? o.duello : []).filter(d => d && MAPS[d.map] && d.seed >= 0).slice(0, 12), can:o.can && typeof o.can === 'object' ? { n:whole(o.can.n, CAN.top), at:whole(o.can.at, 1e14), gun:whole(o.can.gun), reklam:whole(o.can.reklam, CAN.reklam) } : { n:CAN.top, at:0, gun:0, reklam:0 } }); roll(); }
const save = () => store.set(KEY, JSON.stringify(s));
// a new day, a new week or a new season. A finished task that was not collected pays by itself, and last week's prize waits until it is taken
function roll(){ const d = today(), w = weekOf(d); if (s.gun.no !== d){ if (s.gun.no) tasks(s.gun.no).forEach(t => { if (t.done && !t.taken) paid(t); }); s.gun = noDay(d); save(); }
  if (s.hafta.no !== w){ if (s.hafta.tur){ const yer = table().findIndex(r => r.me) + 1; s.odul = { yer, gem:(WEEKLY[yer - 1] || WEEKLY[WEEKLY.length - 1]) + (s.odul ? s.odul.gem : 0) }; } s.hafta = noWeek(w); save(); }
  const m = monthOf(), z = s.sezon; if (m > z.no || m < z.no - 1){ if (m > z.no && z.tur){ s.sonuc = { ay:z.no % 12, rutbe:s.rutbe, gem:SEZON[s.rutbe] + (s.sonuc ? s.sonuc.gem : 0) }; s.rutbe = Math.max(0, s.rutbe - 1); s.kupa = RANKS[s.rutbe][1]; s.zirve = rung(s.kupa); s.gordu = { kupa:s.kupa, zirve:s.zirve }; } s.sezon = { no:m, tur:0 }; save(); } } // a month without a round costs nothing, and a clock that was wrong for a day neither

/* ---------- lives. at: since when the next one has been growing, 0 when all are there. A clock that was set back starts the quarter of an hour again, and the day of the ads only moves on, unless it was far wrong ---------- */
function lives(){ const t = +me.now(), d = today(), c = s.can, was = JSON.stringify(c); if (d > c.gun || d < c.gun - 1){ c.gun = d; c.reklam = 0; } if (c.n < CAN.top){ if (!c.at || c.at > t) c.at = t; const k = Math.floor((t - c.at) / CAN.ms); c.n = Math.min(CAN.top, c.n + k); c.at += k * CAN.ms; } if (c.n >= CAN.top) c.at = 0; if (JSON.stringify(c) !== was) save(); return { n:c.n, left:c.at ? CAN.ms - (t - c.at) : 0, ads:CAN.reklam - c.reklam }; }
function spend(){ if (!lives().n) return false; s.can.n--; if (!s.can.at) s.can.at = +me.now(); save(); return true; }
function gift(){ const c = lives(); if (c.n >= CAN.top || c.ads < 1) return false; s.can.n++; s.can.reklam++; lives(); save(); return true; } // an ad was watched to its end

/* ---------- ranks and the weekly table ---------- */
// the table holds the swarms of your own rounds: every one of them collects cups for its place, just like you. Row 0 is you, the others go by their colour (LOOKS)
function table(){ return s.hafta.p.map((p, i) => ({ me:!i, look:i - 1, p })).filter(r => r.me || s.hafta.kim >> r.look + 1 & 1).sort((a, b) => b.p - a.p || a.look - b.look); }
// cups: what the page is showing just now, while it catches up
function rank(cups = s.kupa){ const k = rung(cups), i = YOL[k].r, [name, from, , skill] = RANKS[i], next = RANKS[i + 1]; return { i, name, k, step:YOL[k].adim, to:YOL[k + 1] && YOL[k + 1].kupa, cups, skill, next:next && next[0], left:next ? next[1] - cups : 0, part:next ? (cups - from) / (next[1] - from) : 1 }; }
// the substances of a step: known before, and others every month. A rank brings different ones, a step brings one kind
function haul(k){ const q = YOL[k], a = Array(KINDS).fill(0); for (let i = 0; i < q.madde; i++) a[(k * 2 + s.sezon.no + (q.adim ? 0 : i)) % KINDS]++; return a; }
function bonus(){ const o = s.sonuc; if (!o) return 0; s.sonuc = null; s.gem += o.gem; save(); return o.gem; }
const season = () => { const d = me.now(), y = d.getFullYear(), m = d.getMonth(); return { ay:m, left:Math.round(Date.UTC(y, m + 1, 1) / DAY) - today() }; }, news = () => !!s.sonuc || s.zirve > s.gordu.zirve;
// the page has shown where you stand; it gets what it had shown before
function seen(){ const v = s.gordu; s.gordu = { kupa:s.kupa, zirve:s.zirve }; if (v.kupa !== s.kupa || v.zirve !== s.zirve) save(); return v; }

/* ---------- today's three tasks: the same for the whole day. Each brings gems and one substance. Whoever has only one germ (tek) is not asked to play with two ---------- */
function tasks(day = s.gun.no){ const q = fixed(day * 7919), e = fixed(day * 104729); q(); e(); return TASKS.map((row, i) => { let t = row[q() * row.length | 0]; if (t.k === 'karakter' && s.gun.tek) t = row[0]; const n = t.kinds ? bits(t.k === 'karakter' ? s.gun.ruh : s.gun.har) : s.gun.n[i]; return { ...t, madde:e() * KINDS | 0, now:Math.min(n, t.n), done:n >= t.n, taken:!!s.gun.al[i] }; }); }
const paid = t => { s.gem += t.gem; s.madde[t.madde]++; };
function collect(i){ roll(); const t = tasks()[i]; if (!t || !t.done || t.taken) return 0; s.gun.al[i] = 1; paid(t); save(); return t.gem; }
function prize(){ const o = s.odul; if (!o) return 0; s.odul = null; s.gem += o.gem; save(); return o.gem; }

/* ---------- events ---------- */
function event(){ const d = me.now(), y = d.getFullYear(), at = ([m, k], j) => Date.UTC(j, m - 1, k) / DAY, t = today(); for (const j of [y, y - 1]){ const a = at(NEWYEAR.from, j), b = at(NEWYEAR.to, j + 1); if (t >= a && t <= b) return { ...NEWYEAR, left:b - t + 1 }; } const w = weekOf(t); return { ...EVENTS[w % EVENTS.length], left:7 - (t + 3) % 7 }; }

/* ---------- the laboratory: five substances make a locked germ or change one of yours. The four of the shop are for gems only ---------- */
const mine = spirit => !!(s.alinan >> spirit & 1), needs = spirit => SPIRITS[spirit].tarif || null, short = spirit => needs(spirit).reduce((a, n, i) => a + Math.max(0, n - s.madde[i]), 0), ripe = spirit => !!needs(spirit) && !mine(spirit) && !short(spirit);
function brew(spirit){ if (!ripe(spirit) || !s.alinan) return false; needs(spirit).forEach((n, i) => { s.madde[i] -= n; }); s.alinan |= 1 << spirit; save(); return true; }
// the first germ of a new player, one of two
const fresh = () => !s.alinan; function begin(spirit){ if (!fresh() || !ILK.includes(spirit)) return false; s.alinan = 1 << spirit; save(); return true; }
function reset(){ const can = s.can; store.set(KEY, ''); read(); s.can = can; save(); } // the lives stay as they are
const step = (spirit, kind) => s.up[spirit * KINDS + kind], price = (spirit, kind) => UPS[step(spirit, kind)] || 0, of = id => MADDE.findIndex(m => m.id === id), GENE = of('sarmal');
function upgrade(spirit, kind){ const n = price(spirit, kind); if (!n || !mine(spirit) || s.madde[kind] < n) return false; s.madde[kind] -= n; s.up[spirit * KINDS + kind]++; if (kind === GENE) s.renk[spirit] = step(spirit, kind); save(); return true; }
const cool = spirit => 1 - step(spirit, of('fokur')) * MADDE[of('fokur')].cool, gear = spirit => ({ iz:step(spirit, of('hapsu')), halka:step(spirit, of('kabuk')), tac:step(spirit, of('kanca')) });
const free = (spirit, skin) => skin <= step(spirit, GENE); function wear(spirit, skin){ if (!free(spirit, skin)) return false; s.renk[spirit] = skin; save(); return true; }
const skin = spirit => free(spirit, s.renk[spirit]) ? s.renk[spirit] : 0, look = spirit => lookOf(spirit, skin(spirit));
// a substance by chance; the ones you have little of come more often, so that nobody waits long for the last piece
function draw(){ const w = s.madde.map(n => 1 / (1 + n)); let q = Math.random() * w.reduce((a, b) => a + b, 0); return Math.max(0, w.findIndex(v => (q -= v) < 0)); }
// the shop
function adopt(spirit){ const c = SPIRITS[spirit].gem; if (!c || mine(spirit) || s.gem < c) return false; s.gem -= c; s.alinan |= 1 << spirit; save(); return true; }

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

/* ---------- the end of a round. kind: '' a normal round, 'etkinlik' an event, 'duello' a duel. Only normal rounds move the cups. Longer rounds bring more, shorter ones less; three minutes is the measure. Up to five minutes a minute is worth the same, after that a little less: 1.7 times for five, 2.6 for ten, 3.5 for fifteen ---------- */
const worthOf = s => s <= 300 ? Math.max(.5, s / ROUND) : 300 / ROUND + (Math.min(s, 900) - 300) / 600 * (3.5 - 300 / ROUND);
function round(W, kind, duel){ roll(); const t = W.teams[0], duo = W.duo, land = W.teams.map(q => W.land[W.own(q.o)]), places = duo ? land.map((v, o) => o < 3 === land[0] >= land[3] ? 0 : 1) : land.map((v, o) => land.filter((x, i) => x > v || (x === v && i < o)).length), place = places[0], share = W.share(0), long = worthOf(W.goal ? W.ran : W.len), worth = (a, i) => Math.round(a[i] * long), CUP = duo ? SIDES.cup : CUPS;
  const out = { place:place + 1, duo, kind, cups:0, gems:worth(duo ? SIDES.gem : GEMS, place) * (kind === 'etkinlik' ? 2 : 1), loot:t.gems * LOOT.worth, madde:Array(KINDS).fill(0), found:t.madde.length, up:null, odul:{ gem:0, madde:Array(KINDS).fill(0), basamak:[] }, duel:null };
  for (const k of t.madde){ out.madde[k]++; s.madde[k]++; } if (kind === 'etkinlik') for (let i = 0; i < BULUNUR.olay[place]; i++){ const k = i ? draw() : event().madde; out.madde[k]++; s.madde[k]++; } // what lay in the round, and what the event brings: first the one it is known for
  if (!kind){ const was = s.kupa, old = s.rutbe; s.kupa = Math.max(RANKS[old][1], was + worth(CUP, place)); out.cups = s.kupa - was; s.rutbe = YOL[rung(s.kupa)].r; if (s.rutbe > old) out.up = { i:s.rutbe, name:RANKS[s.rutbe][0], gem:RANKS[s.rutbe][2] };
    while (s.zirve < rung(s.kupa)){ const k = ++s.zirve; out.odul.basamak.push(k); out.odul.gem += YOL[k].gem; haul(k).forEach((n, i) => { out.odul.madde[i] += n; s.madde[i] += n; }); } s.gem += out.odul.gem; s.sezon.tur++; // the prizes of the road, each once in a season
    s.hafta.tur++; W.teams.forEach((q, o) => { const i = o ? LOOK[o] + 1 : 0; s.hafta.kim |= 1 << i; s.hafta.p[i] += Math.max(0, worth(CUP, places[o])); }); }
  const g = s.gun, n = { tur:1, anit:t.woke, evrim:t.lvl - t.choices, isik:Math.floor(t.xp), ilk3:place < (duo ? 1 : 3) ? 1 : 0, yut:t.joined, alan:Math.floor(share) }, before = tasks(); g.ruh |= 1 << t.spirit; g.har |= 1 << MAPS.findIndex(m => m.id === W.map.id); before.forEach((q, i) => { if (!q.kinds) g.n[i] = q.best ? Math.max(g.n[i], n[q.k]) : g.n[i] + n[q.k]; }); out.tasks = tasks().filter((q, i) => q.done && !before[i].done).length;
  if (duel){ duel.ben = { spirit:t.spirit, share:Math.min(1000, Math.round(share * 10)) }; keep(duel); out.duel = duel; } s.gem += out.gems + out.loot; save(); return out; }

read(); return Object.assign(me, { read, lives, spend, gift, roll:() => roll(), table, rank, tasks, collect, prize, haul, bonus, season, seen, news, event, cool, gear, step, price, upgrade, needs, short, ripe, brew, fresh, begin, reset, draw, free, wear, skin, look, mine, adopt, encode, decode, invite, accept, code, verdict, round, day:() => 7 - (today() + 3) % 7, waiting:() => (roll(), { siralama:!!s.odul || news(), atolye:SPIRITS.some((_, i) => ripe(i)), etkinlikler:tasks().some(t => t.done && !t.taken) }), s });
})();
