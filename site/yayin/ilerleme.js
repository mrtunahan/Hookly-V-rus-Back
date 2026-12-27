// Germ Gang: what lasts from round to round. Gems, cups, the road of the ranks and its seasons, the weekly table, the laboratory (substances, recipes, the ten steps of a germ), the worlds a rank wakes, the shop, the road of the season, daily tasks, events and duels by code. No drawing here; the pages are in sekmeler.js, the numbers in veri.js.
// Everything is counted from rounds that were really played on this phone. There is no server.
// What was bought stands here too: Premium, hours without counting lives, no ads between rounds, the pack for the beginning. None of it changes anything in a round.
'use strict';
const Prog = (() => {
const KEY = 'isik-ilerleme', DAY = 864e5, me = { now:() => new Date() }, whole = (v, top = 1e9) => clamp(Math.floor(+v) || 0, 0, top), list = (a, n, top) => Array.from({ length:n }, (_, i) => whole(Array.isArray(a) ? a[i] : 0, top));
const today = () => { const d = me.now(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }, weekOf = d => Math.floor((d + 3) / 7), monthOf = () => { const d = me.now(); return d.getFullYear() * 12 + d.getMonth(); }; // days since 1970 by the phone's own calendar; weeks begin on Monday, seasons on the first of a month
const rung = cups => YOL.reduce((a, q, k) => cups >= q.kupa ? k : a, 0); // the last step of the road that so many cups reach

/* ---------- the saved part. Whatever is broken or missing falls back to the start ---------- */
const s = {}; const noWeek = no => ({ no, tur:0, kim:0, p:list([], LOOKS.length + 1) }), noDay = no => ({ no, n:[0, 0, 0], al:[0, 0, 0], ruh:0, har:0, tek:owned() < 2 ? 1 : 0 }), KINDS = MADDE.length, SIX = 2 ** 6 - 1, ROAD = 2 ** BAG.son - 1, FOKUR = 4;
const KEPT = 500, counts = (o, tops) => Object.fromEntries(Object.entries(tops).map(([k, top]) => [k, whole(o && o[k], top)])); // KEPT: how many payments are remembered
const bits = v => { let n = 0; for (; v; v >>= 1) n += v & 1; return n; }, owned = () => bits(s.alinan);
// a game saved before the laboratory was built: its six germs stay, and the levels of the old workshop become upgrades, rounded up. up: what a germ got before the ten steps came (or from the season card), two steps for each of the first four substances
const fromLevels = lv => [(lv >= 5) + (lv >= 9), +(lv >= 7), +(lv >= 10), +(lv >= 3), (lv >= 2) + (lv >= 6)];
// zirve: the highest step reached in this season, whose prizes are paid; gordu: what the page of the ranks showed last, so that it can go on from there; sonuc: the prize of the season before, until it is taken. A game saved before there were steps: what lies behind it counts as paid
function read(){ let o; try { o = JSON.parse(store.get(KEY)); } catch (e) {} const old = !!o && typeof o === 'object' && !Array.isArray(o); if (!old) o = { gem:PURSE }; const before = old && !Array.isArray(o.madde), w = o.hafta || {}, g = o.gun || {}, k = o.odul, z = o.sezon || {}, e = o.sonuc, v = o.gordu, kupa = Math.max(whole(o.kupa), RANKS[whole(o.rutbe, RANKS.length - 1)][1]), at = rung(kupa), zirve = Math.max(at, whole(o.zirve, YOL.length - 1));
  Object.assign(s, { acik:Math.max(whole(o.acik, RANKS.length - 1), YOL[zirve].r, e ? whole(e.rutbe, RANKS.length - 1) : 0), yas:list(o.yas, SPIRITS.length, YAS.length - 1), desenler:whole(o.desenler, 2 ** DESENLER.length - 1), desen:whole(o.desen, DESENLER.length), hediye:whole(o.hediye), ilk:whole(o.ilk, 1), reklamsiz:whole(o.reklamsiz, 1), baslangic:whole(o.baslangic, 1), sinirsiz:whole(o.sinirsiz, 1e14), alim:whole(o.alim), kur:whole(o.kur, 1e14), an:whole(o.an, 1e14), dogum:whole(o.dogum), pre:counts(o.pre, { bit:1e14, hediye:2, saat:PREMIUM.hediye[1], haber:1, tur:1e6, reklam:1e6, gem:1e9 }), ara:counts(o.ara, { tur:1e9, son:1e9 }), islem:(Array.isArray(o.islem) ? o.islem : []).filter(t => typeof t === 'string' && t.length < 120).slice(-KEPT), gem:whole(o.gem), kupa, rutbe:YOL[at].r, zirve, gordu:v ? { kupa:whole(v.kupa), zirve:whole(v.zirve, zirve) } : { kupa, zirve }, sezon:{ no:whole(z.no), tur:whole(z.tur), is:whole(z.is), sol:whole(z.sol, ROAD), sag:whole(z.sag, ROAD), kart:whole(z.kart, 1) }, sonuc:e && whole(e.gem) ? { ay:whole(e.ay, 11), rutbe:whole(e.rutbe, RANKS.length - 1), gem:whole(e.gem, 5000) } : null, madde:Array.isArray(o.madde) ? list(o.madde, KINDS, 9999) : [...HEDIYE], up:before ? list(o.lv, SPIRITS.length, 10).flatMap(fromLevels) : list(o.up, SPIRITS.length * KINDS, UPS.length), renk:list(o.renk, SPIRITS.length, 2), alinan:whole(o.alinan, 2 ** SPIRITS.length - 1) | (before ? SIX : 0), hafta:{ no:whole(w.no), tur:whole(w.tur), kim:whole(w.kim, 2 ** (LOOKS.length + 1) - 1), p:list(w.p, LOOKS.length + 1) }, odul:k && whole(k.gem) ? { yer:whole(k.yer, LOOKS.length + 1), gem:whole(k.gem, 1000) } : null,
    gun:{ no:whole(g.no), n:list(g.n, 3), al:list(g.al, 3, 1), ruh:whole(g.ruh), har:whole(g.har), tek:whole(g.tek, 1) }, duello:(Array.isArray(o.duello) ? o.duello : []).filter(d => d && MAPS[d.map] && d.seed >= 0).slice(0, 12), can:o.can && typeof o.can === 'object' ? { n:whole(o.can.n, CAN.top), at:whole(o.can.at, 1e14), gun:whole(o.can.gun), reklam:whole(o.can.reklam, CAN.reklam) } : { n:CAN.top, at:0, gun:0, reklam:0 } });
  if (!Array.isArray(o.yas)) SPIRITS.forEach((_, i) => { const k = i * KINDS + FOKUR; s.madde[FOKUR] += UPS.slice(0, s.up[k]).reduce((a, b) => a + b, 0); s.up[k] = 0; ahead(i); }); /* saved before the ten steps: everything that can be seen stays, the enzyme of the faster power comes back */ if (!has(s.desen)) s.desen = 0; const first = !s.kur || (s.alinan && !s.dogum); s.kur ||= +me.now(); if (s.alinan) s.dogum ||= today(); /* played before there were presents: today is the first day */ if (s.dogum > today() + 1) s.dogum = today(); steady(); roll(); if (first && s.alinan) save(); }
const save = () => store.set(KEY, JSON.stringify(s));
// a new day, a new week or a new season. A finished task that was not collected pays by itself, and last week's prize waits until it is taken
function roll(){ const d = today(), w = weekOf(d); if (s.gun.no !== d){ if (s.gun.no) tasks(s.gun.no).forEach(t => { if (t.done && !t.taken) paid(t); }); s.gun = noDay(d); save(); }
  if (s.hafta.no !== w){ if (s.hafta.tur){ const yer = table().findIndex(r => r.me) + 1; s.odul = { yer, gem:(WEEKLY[yer - 1] || WEEKLY[WEEKLY.length - 1]) + (s.odul ? s.odul.gem : 0) }; } s.hafta = noWeek(w); save(); }
  const m = monthOf(), z = s.sezon; if (m > z.no || m < z.no - 1){ if (m > z.no && z.tur){ s.sonuc = { ay:z.no % 12, rutbe:s.rutbe, gem:SEZON[s.rutbe] + (s.sonuc ? s.sonuc.gem : 0) }; s.rutbe = Math.max(0, s.rutbe - 1); s.kupa = RANKS[s.rutbe][1]; s.zirve = rung(s.kupa); s.gordu = { kupa:s.kupa, zirve:s.zirve }; } while (waits()) take(...waits()); /* what lay on the road is not lost */ s.sezon = { no:m, tur:0, is:0, sol:0, sag:0, kart:0 }; save(); } } // a month without a round costs nothing, and a clock that was wrong for a day neither

/* ---------- Premium. pre.bit: until when; hediye: 0 the present is still to come, 1 it was given, 2 bought; saat: how long the present is for this player; tur, reklam, gem: what it has spared and brought so far; haber: its end has not been told yet ---------- */
const HOUR = 36e5, later = (until, from, hours) => Math.max(until, from) + hours * HOUR;
// an: when the clock was last looked at. Setting it back must not make a time that was given any longer: what was left stays what was left
function steady(){ const t = +me.now(), p = s.pre, d = s.an - t, back_ = d > 6e4; if (back_){ if (s.sinirsiz > s.an) s.sinirsiz -= d; if (p.bit > s.an) p.bit -= d; } if (p.hediye === 1) p.bit = Math.min(p.bit, t + p.saat * HOUR); s.an = t; if (back_) save(); }
const premium = () => Math.max(0, s.pre.bit - me.now()), endless = () => Math.max(premium(), s.sinirsiz - me.now()); // how much longer, in ms
function crown(from, hours, kind){ const p = s.pre; if (p.bit <= from) p.tur = p.reklam = p.gem = 0; p.bit = later(p.bit, from, hours); p.hediye = kind; p.haber = 1; }
// the present, once for every player: when the lives have run out for the first time, or on the second day (second). By chance one half gets the short one and the other half the long one, so that both can be compared. Gives its hours, or 0
function treat(){ const p = s.pre; if (p.hediye || !s.alinan || endless()) return 0; p.saat = PREMIUM.hediye[Math.random() < .5 ? 0 : 1]; crown(+me.now(), p.saat, 1); save(); return p.saat; }
const second = () => !s.pre.hediye && !!s.dogum && today() > s.dogum && !endless();
// it has ended: what it brought, until that was told
const over = () => s.pre.haber && s.pre.bit && !premium() ? { gift:s.pre.hediye === 1, tur:s.pre.tur, reklam:s.pre.reklam, gem:s.pre.gem } : null, told = () => { s.pre.haber = 0; save(); };
const skipped = () => { s.pre.reklam++; save(); }; // a reward came without its ad

/* ---------- the ad after a round: only when it is due, and it counts once it was really shown ---------- */
const due = () => !s.reklamsiz && !premium() && s.ara.tur > REKLAM.ilk && s.ara.tur - s.ara.son >= REKLAM.her, shown = () => { s.ara.son = s.ara.tur; save(); };

/* ---------- lives. at: since when the next one has been growing, 0 when all are there. A clock that was set back starts the quarter of an hour again, and the day of the ads only moves on, unless it was far wrong ---------- */
function lives(){ steady(); const t = +me.now(), d = today(), c = s.can, was = JSON.stringify(c); if (d > c.gun || d < c.gun - 1){ c.gun = d; c.reklam = 0; } if (c.n < CAN.top){ if (!c.at || c.at > t) c.at = t; const k = Math.floor((t - c.at) / CAN.ms); c.n = Math.min(CAN.top, c.n + k); c.at += k * CAN.ms; } if (c.n >= CAN.top) c.at = 0; if (JSON.stringify(c) !== was) save(); return { n:c.n, left:c.at ? CAN.ms - (t - c.at) : 0, ads:CAN.reklam - c.reklam, free:endless() }; }
let spared = false; // the round that runs has cost no life, so none comes back for it
function spend(){ const c = lives(); spared = c.free > 0; if (spared){ if (premium()){ s.pre.tur++; save(); } return true; } if (!c.n) return false; s.can.n--; if (!s.can.at) s.can.at = +me.now(); save(); return true; }
// down to the third place, or on the winning side: the life of this round comes back
function back(){ if (spared || lives().n >= CAN.top) return false; s.can.n++; lives(); return true; }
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

/* ---------- the worlds: a rank wakes them, and what is awake stays awake, whatever becomes of the rank ---------- */
const awake = i => ACAR[i] <= s.acik;

/* ---------- the road of the season. is: tasks finished in this month; sol and sag: the bonds whose prize was taken, on the side for everyone and on the side of the card ---------- */
const bonds = () => Math.min(BAG.son, Math.floor(s.sezon.is / BAG.is)), who = () => { const i = clamp(+store.get('isik-ruh') | 0, 0, SPIRITS.length - 1); return mine(i) ? i : Math.max(0, SPIRITS.findIndex((_, k) => mine(k))); };
// what lies at bond k (1 to 30) on a side, just now: { gem } or { kind, n } or { renk, spirit } or { desen }
function gives(k, side){ const v = BAG[side][k - 1]; if (typeof v === 'number') return { gem:v }; if (Array.isArray(v)) return { kind:v[0], n:v[1] }; if (v.renk) return free(who(), v.renk) ? { gem:YERINE.renk } : { renk:v.renk, spirit:who() }; const i = v.ay ? special() : v.desen; return has(i) ? { gem:YERINE.desen } : { desen:i }; }
const special = () => AYDESEN[s.sezon.no % 12]; // the pattern that only this month has
// is the card still sold, and how far the road can still be walked: three tasks a day, today's that are not done yet with them
const selling = () => season().left > KART.dur, reach = () => Math.min(BAG.son, Math.floor((s.sezon.is + (season().left - 1) * TASKS.length + tasks().filter(t => !t.done).length) / BAG.is));
const had = (k, side) => !!(s.sezon[side] >> k - 1 & 1), lies = (k, side) => k <= bonds() && !had(k, side) && (side === 'sol' || !!s.sezon.kart);
function waits(){ for (let k = 1; k <= bonds(); k++) for (const side of ['sol', 'sag']) if (lies(k, side)) return [k, side]; return null; }
function take(k, side){ if (!lies(k, side)) return null; const g = gives(k, side); s.sezon[side] |= 1 << k - 1; if (g.gem) s.gem += g.gem; else if (g.n) s.madde[g.kind] += g.n; else if (g.renk){ s.up[g.spirit * KINDS] = Math.max(s.up[g.spirit * KINDS], g.renk); s.renk[g.spirit] = g.renk; ahead(g.spirit); } else s.desenler |= 1 << g.desen - 1; save(); return g; }

/* ---------- today's three tasks: the same for the whole day. Each brings gems and one substance. Whoever has only one germ (tek) is not asked to play with two ---------- */
function tasks(day = s.gun.no){ const q = fixed(day * 7919), e = fixed(day * 104729); q(); e(); return TASKS.map((row, i) => { let t = row[q() * row.length | 0]; if (t.k === 'karakter' && s.gun.tek) t = row[0]; const n = t.kinds ? bits(t.k === 'karakter' ? s.gun.ruh : s.gun.har) : s.gun.n[i]; return { ...t, madde:e() * KINDS | 0, now:Math.min(n, t.n), done:n >= t.n, taken:!!s.gun.al[i] }; }); }
const paid = t => { s.gem += t.gem; s.madde[t.madde]++; };
function collect(i){ roll(); const t = tasks()[i]; if (!t || !t.done || t.taken) return 0; s.gun.al[i] = 1; paid(t); save(); return t.gem; }
function prize(){ const o = s.odul; if (!o) return 0; s.odul = null; s.gem += o.gem; save(); return o.gem; }

/* ---------- events ---------- */
function event(){ const d = me.now(), y = d.getFullYear(), at = ([m, k], j) => Date.UTC(j, m - 1, k) / DAY, t = today(); for (const j of [y, y - 1]){ const a = at(NEWYEAR.from, j), b = at(NEWYEAR.to, j + 1); if (t >= a && t <= b) return { ...NEWYEAR, left:b - t + 1 }; } const w = weekOf(t); return { ...EVENTS[w % EVENTS.length], left:7 - (t + 3) % 7 }; }

/* ---------- the laboratory: five substances make a locked germ or let one of yours grow up. The four of the shop are for gems only ---------- */
const mine = spirit => !!(s.alinan >> spirit & 1), needs = spirit => SPIRITS[spirit].tarif || null, short = spirit => needs(spirit).reduce((a, n, i) => a + Math.max(0, n - s.madde[i]), 0), ripe = spirit => !!needs(spirit) && !mine(spirit) && !short(spirit);
function brew(spirit){ if (!ripe(spirit) || !s.alinan) return false; needs(spirit).forEach((n, i) => { s.madde[i] -= n; }); s.alinan |= 1 << spirit; save(); return true; }
// the first germ of a new player, one of two
const fresh = () => !s.alinan; function begin(spirit){ if (!fresh() || !ILK.includes(spirit)) return false; s.alinan = 1 << spirit; if (s.baslangic) packed(); s.dogum ||= today(); save(); return true; }
function reset(){ const { can, ilk, reklamsiz, baslangic, sinirsiz, alim, kur, dogum, pre, ara, islem, sezon:{ kart } } = s; store.set(KEY, ''); read(); Object.assign(s, { can, ilk, reklamsiz, baslangic, sinirsiz, alim, kur, dogum, pre, ara, islem }); s.sezon.kart = kart; if (baslangic) s.desenler |= 1 << BASLA.desen - 1; save(); } // the lives stay as they are, and so does what was paid for; the germ of the pack comes back with the first one (begin)
// growing up. s.yas: how many steps of YAS lie behind a germ, 0 to 9. A part (colour, ring, trail, crown) has come as far as its steps, or as far as it was before there were steps
const PARTS = ['renk', 'halka', 'tac', 'iz'], part = (spirit, p) => YAS.slice(0, s.yas[spirit] + 1).reduce((a, y) => Math.max(a, y[p] || 0), (PARTS.includes(p) && s.up[spirit * KINDS + PARTS.indexOf(p)]) || 0), gear = spirit => ({ iz:part(spirit, 'iz'), halka:part(spirit, 'halka'), tac:part(spirit, 'tac') });
const next = spirit => YAS[s.yas[spirit] + 1] || null, toll = spirit => next(spirit) && next(spirit).tarif, lacks = spirit => (toll(spirit) || []).reduce((a, n, i) => a + Math.max(0, n - s.madde[i]), 0), grown = spirit => mine(spirit) && !!toll(spirit) && !lacks(spirit);
// a step whose part is there already is behind it
function ahead(spirit){ for (let y; (y = next(spirit)) && PARTS.some(p => y[p] && s.up[spirit * KINDS + PARTS.indexOf(p)] >= y[p]);) s.yas[spirit]++; }
function grow(spirit){ if (!grown(spirit)) return null; const y = next(spirit); y.tarif.forEach((n, i) => { s.madde[i] -= n; }); s.yas[spirit]++; if (y.renk) s.renk[spirit] = y.renk; ahead(spirit); save(); return y; }
const free = (spirit, skin) => skin <= part(spirit, 'renk'); function wear(spirit, skin){ if (!free(spirit, skin)) return false; s.renk[spirit] = skin; save(); return true; }
const skin = spirit => free(spirit, s.renk[spirit]) ? s.renk[spirit] : 0, look = spirit => lookOf(spirit, skin(spirit));
// a substance by chance; the ones you have little of come more often, so that nobody waits long for the last piece
function draw(){ const w = s.madde.map(n => 1 / (1 + n)); let q = Math.random() * w.reduce((a, b) => a + b, 0); return Math.max(0, w.findIndex(v => (q -= v) < 0)); }
// the shop. A pattern is worn by all germs, 0 is none; a substance is sold by the piece, and once a day one is given for an ad: the one you have least of
const has = i => !i || !!(s.desenler >> i - 1 & 1), dress = i => { if (!has(i)) return false; s.desen = i; save(); return true; };
function paint(i){ const c = DESENLER[i - 1].gem; if (!c || has(i) || s.gem < c) return false; s.gem -= c; s.desenler |= 1 << i - 1; s.desen = i; save(); return true; }
function buy(kind){ if (s.gem < GRAM) return false; s.gem -= GRAM; s.madde[kind]++; save(); return true; }
const least = () => s.madde.indexOf(Math.min(...s.madde)), daily = () => today() > s.hediye || today() < s.hediye - 1; function present(){ if (!daily()) return -1; const k = least(); s.hediye = today(); s.madde[k]++; save(); return k; }
/* something was paid for at the counter (kasa.js). no: the number of the payment, if the store gave one; the same payment never counts twice. The very first bottle holds twice as much when it is the small one */
const fills = q => q.iksir * (s.ilk || q.id !== PAKET[0].id ? 1 : ILKKAT), known = no => !!no && s.islem.includes(no), note = no => { if (no && !known(no)) s.islem = [...s.islem, no].slice(-KEPT); };
const packed = () => { s.alinan |= 1 << BASLA.spirit; s.desenler |= 1 << BASLA.desen - 1; }, starter = () => !s.baslangic && !mine(BASLA.spirit); // the pack is there for whoever does not have its germ yet
function pour(q){ s.gem += fills(q); s.ilk = 1; }
function bought(id, no){ if (known(no)) return true; roll(); const t = +me.now(), q = PAKET.find(q => q.id === id), u = UZUN.find(q => q.id === id && !q.gem);
  if (q) pour(q); else if (u) s.sinirsiz = later(s.sinirsiz, t, u.saat); else if (id === 'premium') crown(t, PREMIUM.gun * 24, 2); else if (id === 'baslangic'){ if (has(BASLA.desen)) s.gem += YERINE.desen; if (!fresh()) packed(); s.baslangic = 1; s.sinirsiz = later(s.sinirsiz, t, BASLA.saat); } else if (id === 'kart') s.sezon.kart = 1; else if (id === 'reklamsiz') s.reklamsiz = 1; else return false; s.alim++; note(no); save(); return true; }
// an hour without counting lives, for iksir
function hours(){ const u = UZUN[0]; if (s.gem < u.gem) return false; s.gem -= u.gem; s.sinirsiz = later(s.sinirsiz, +me.now(), u.saat); save(); return true; }
/* what the store knows of this account, a list of { id, at, no }. It is asked for by hand ("Satın alımları geri yükle"), and comes by itself when a payment took longer. What lasts is there again, what runs out only for the time it still has. Iksir is used up and does not come back, but a bottle
   that was paid for on this phone and has not arrived yet does. Asking twice changes nothing. Gives the names of what is new */
function restored(list){ roll(); const t = +me.now(), got = []; let crowned = 0, free_ = 0; for (const { id, at, no } of [...list].sort((a, b) => a.at - b.at)){ const q = PAKET.find(q => q.id === id), u = UZUN.find(q => q.id === id), d = new Date(at);
    if (id === 'reklamsiz' && !s.reklamsiz){ s.reklamsiz = 1; got.push('Reklamsız'); } else if (id === 'baslangic'){ free_ = later(free_, at, BASLA.saat); if (!s.baslangic){ s.baslangic = 1; if (fresh()) s.desenler |= 1 << BASLA.desen - 1; else packed(); got.push('Başlangıç paketi'); } } else if (id === 'kart' && !s.sezon.kart && d.getFullYear() * 12 + d.getMonth() === s.sezon.no){ s.sezon.kart = 1; got.push('Sezon Kartı'); }
    else if (id === 'premium') crowned = later(crowned, at, PREMIUM.gun * 24); else if (u) free_ = later(free_, at, u.saat); else if (q && no && !known(no) && at >= s.kur){ pour(q); got.push(`${q.iksir.toLocaleString('tr')} iksir`); } note(no); }
  if (crowned > t && crowned > s.pre.bit){ if (!premium()) got.push('Premium'); Object.assign(s.pre, { bit:crowned, hediye:2, haber:1 }); } if (free_ > t && free_ > s.sinirsiz){ if (s.sinirsiz <= t) got.push('Sınırsız can'); s.sinirsiz = free_; } save(); return got; }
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
function round(W, kind, duel){ roll(); s.ara.tur++; const t = W.teams[0], duo = W.duo, land = W.teams.map(q => W.land[W.own(q.o)]), places = duo ? land.map((v, o) => o < 3 === land[0] >= land[3] ? 0 : 1) : land.map((v, o) => land.filter((x, i) => x > v || (x === v && i < o)).length), place = places[0], share = W.share(0), long = worthOf(W.goal ? W.ran : W.len), worth = (a, i) => Math.round(a[i] * long), CUP = duo ? SIDES.cup : CUPS;
  const out = { place:place + 1, duo, kind, cups:0, gems:worth(duo ? SIDES.gem : GEMS, place) * (kind === 'etkinlik' ? 2 : 1), loot:t.gems * LOOT.worth, madde:Array(KINDS).fill(0), found:t.madde.length, up:null, odul:{ gem:0, madde:Array(KINDS).fill(0), basamak:[] }, duel:null, can:(duo ? !place : place < CAN.geri) && back(), harita:[] }; twice = out.gems + out.loot;
  for (const k of t.madde){ out.madde[k]++; s.madde[k]++; } if (kind === 'etkinlik') for (let i = 0; i < BULUNUR.olay[place]; i++){ const k = i ? draw() : event().madde; out.madde[k]++; s.madde[k]++; } // what lay in the round, and what the event brings: first the one it is known for
  if (!kind){ const was = s.kupa, old = s.rutbe; s.kupa = Math.max(RANKS[old][1], was + worth(CUP, place)); out.cups = s.kupa - was; s.rutbe = YOL[rung(s.kupa)].r; if (s.rutbe > old) out.up = { i:s.rutbe, name:RANKS[s.rutbe][0], gem:RANKS[s.rutbe][2] }; if (s.rutbe > s.acik){ out.harita = MAPS.map((_, i) => i).filter(i => ACAR[i] > s.acik && ACAR[i] <= s.rutbe); s.acik = s.rutbe; } // a new rank wakes worlds
    while (s.zirve < rung(s.kupa)){ const k = ++s.zirve; out.odul.basamak.push(k); out.odul.gem += YOL[k].gem; haul(k).forEach((n, i) => { out.odul.madde[i] += n; s.madde[i] += n; }); } s.gem += out.odul.gem; s.sezon.tur++; // the prizes of the road, each once in a season
    s.hafta.tur++; W.teams.forEach((q, o) => { const i = o ? LOOK[o] + 1 : 0; s.hafta.kim |= 1 << i; s.hafta.p[i] += Math.max(0, worth(CUP, places[o])); }); }
  const g = s.gun, n = { tur:1, anit:t.woke, evrim:t.lvl - t.choices, isik:Math.floor(t.xp), ilk3:place < (duo ? 1 : 3) ? 1 : 0, yut:t.joined, alan:Math.floor(share) }, before = tasks(); g.ruh |= 1 << t.spirit; g.har |= 1 << MAPS.findIndex(m => m.id === W.map.id); before.forEach((q, i) => { if (!q.kinds) g.n[i] = q.best ? Math.max(g.n[i], n[q.k]) : g.n[i] + n[q.k]; }); s.sezon.is += out.tasks = tasks().filter((q, i) => q.done && !before[i].done).length;
  if (duel){ duel.ben = { spirit:t.spirit, share:Math.min(1000, Math.round(share * 10)) }; keep(duel); out.duel = duel; } s.gem += out.gems + out.loot; save(); return out; }
// what the last round brought in iksir, once more: for an ad that was watched to its end
let twice = 0; function double(){ const n = twice; twice = 0; s.gem += n; if (premium()) s.pre.gem += n; if (n) save(); return n; }

read(); return Object.assign(me, { read, lives, spend, gift, premium, endless, treat, second, over, told, skipped, due, shown, special, selling, reach, hours, starter, restored, roll:() => roll(), table, rank, tasks, collect, prize, haul, bonus, season, seen, news, event, gear, part, next, toll, lacks, grown, grow, awake, bonds, gives, had, lies, waits, take, has, dress, paint, buy, least, daily, present, fills, bought, double, needs, short, ripe, brew, fresh, begin, reset, draw, free, wear, skin, look, mine, adopt, encode, decode, invite, accept, code, verdict, round, day:() => 7 - (today() + 3) % 7, waiting:() => (roll(), { siralama:!!s.odul || news() || !!waits(), atolye:SPIRITS.some((_, i) => ripe(i)) || grown(who()), magaza:s.sezon.tur > 0 && daily(), etkinlikler:tasks().some(t => t.done && !t.taken) }), s });
})();
