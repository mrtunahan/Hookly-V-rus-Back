// Germ Gang: the music. Nothing is downloaded and nothing is recorded: the instruments are worked out here when the game opens (bake), and the pieces below are played on them note by note. So the music can follow the game: more instruments join while the swarm grows, it hurries in the last half minute, and it goes under water while an evolution is chosen.
// Everything is in G major or its sister E minor, on the same five notes as the sounds of the lights (oyun.js, chime), so whatever is heard at the same time fits together.
'use strict';
const Muzik = (() => {
const TAU = Math.PI * 2, LOUD = .42, BURST = .6, /* how loud the music is, and the powers: about as loud as the opening film, and quieter than the sounds that tell something */ hz = m => 440 * 2 ** ((m - 69) / 12), sin = Math.sin, exp = Math.exp, pick = a => a[Math.random() * a.length | 0];

/* ---------- instruments. Each gives the height of the wave at second t; one or two notes of it are worked out, the others are the same wave played faster or slower ---------- */
const noise = () => Math.random() * 2 - 1, low = (r, f) => { let y = 0; const k = 1 - exp(-TAU * f / r); return (x, g) => y += (x - y) * (g || k); };
// a voice: the first ten overtones, louder where the mouth of a small creature would make them louder ("u" opening to "o")
const voice = (f, r) => { let p = 0; const part = [...Array(10)].map((_, i) => { const h = f * (i + 1); return (exp(-(((h - 420) / 260) ** 2)) + .55 * exp(-(((h - 980) / 330) ** 2)) + .12 * exp(-(((h - 2700) / 500) ** 2)) + .05) / (1 + i * .12); }); return t => { p += TAU * f / r * (1 - .11 * exp(-t * 26) + .006 * Math.min(1, t * 4) * sin(TAU * 5.3 * t)); let v = 0; for (let i = 0; i < 10; i++) v += part[i] * sin(p * (i + 1)); return v * Math.min(1, t * 28) * exp(-t * 1.5) * Math.min(1, (.95 - t) * 7); }; };
const BAKE = [
  // name, notes, seconds, wave, samples a second
  ['mar', [64, 76], .9, (f, r) => t => sin(TAU * f * t) * exp(-t * 6) + .3 * sin(TAU * f * 3.98 * t) * exp(-t * 17) + .1 * sin(TAU * f * 9.6 * t) * exp(-t * 46) + (t < .006 ? noise() * .25 : 0)],
  ['cam', [79], 1.9, f => t => (sin(TAU * f * t) + .5 * sin(TAU * f * 1.003 * t)) * exp(-t * 2.6) + .34 * sin(TAU * f * 2.756 * t) * exp(-t * 5) + .15 * sin(TAU * f * 5.404 * t) * exp(-t * 11)],
  ['ses', [64, 74], .95, voice],
  ['flut', [76], .85, (f, r) => { let p = 0; const l = low(r, 2600); return t => { p += TAU * f / r * (1 - .05 * exp(-t * 40) + .005 * Math.min(1, t * 3) * sin(TAU * 5.6 * t)); return (sin(p) + .22 * sin(p * 2) + .07 * sin(p * 3) + l(noise()) * (.1 + .3 * exp(-t * 30))) * Math.min(1, t * 45) * exp(-t * 1.7) * Math.min(1, (.85 - t) * 8); }; }],
  // the bass is bent a little and full of overtones: the loudspeaker of a phone plays nothing below 200
  ['bas', [40, 48], .8, (f, r) => { let p = 0; return t => { p += TAU * f / r * (1 + .5 * exp(-t * 60)); return Math.tanh(1.9 * (sin(p) + .55 * sin(p * 2 + .4) + .34 * sin(p * 3) + .16 * sin(p * 5) * exp(-t * 9))) * Math.min(1, t * 300) * exp(-t * 4.4); }; }],
  ['ped', [57], 3.4, f => t => { let v = 0; for (let k = 1; k < 5; k++) v += (sin(TAU * f * k * 1.0025 * t) + sin(TAU * f * k * .9975 * t + k)) / (k * k); return v * Math.min(1, t * 2.4) * Math.min(1, (3.4 - t) * 1.1); }, 16000],
  ['kik', [36], .32, (f, r) => { let p = 0; return t => { p += TAU * (48 + 150 * exp(-t * 34)) / r; return Math.tanh(2.2 * sin(p)) * exp(-t * 11) + (t < .004 ? noise() * .4 : 0); }; }],
  ['kon', [57], .26, (f, r) => { let p = 0; return t => { p += TAU * f * (1 + .35 * exp(-t * 55)) / r; return (sin(p) + .3 * sin(p * 2.3)) * exp(-t * 17); }; }],
  ['tak', [81], .12, f => t => (sin(TAU * f * t) + .6 * sin(TAU * f * 1.52 * t)) * exp(-t * 52)],
  ['sna', [55], .22, (f, r) => { const l = low(r, 1500); return t => { const n = noise(); return (n - l(n)) * .8 * exp(-t * 21) + .6 * sin(TAU * f * t) * exp(-t * 30); }; }],
  ['hat', [90], .07, (f, r) => { const l = low(r, 7000); return t => { const n = noise(); return (n - l(n)) * exp(-t * 62); }; }],
  ['dam', [76], .17, (f, r) => { let p = 0; return t => { p += TAU * f * (.55 + 1.05 * Math.min(1, t * 9)) / r; return sin(p) * Math.min(1, t * 260) * exp(-t * 21); }; }], // a drop: the note climbs while the bubble shrinks
  ['gum', [40], 1.5, (f, r) => { let p = 0; const l = low(r, 700); return t => { p += TAU * (42 + 130 * exp(-t * 13)) / r; return Math.tanh(1.8 * sin(p)) * exp(-t * 3.4) + l(noise()) * 1.5 * exp(-t * 6); }; }],
  ['dal', [60], 1.3, (f, r) => { let a = 0, b = 0; return t => { const q = t / 1.3, c = 1 - exp(-TAU * (300 + 4200 * sin(Math.PI * q ** .7)) / r); a += (noise() - a) * c; b += (a - b) * c; return b * sin(Math.PI * Math.min(1, q)) ** .8; }; }], // a wave of water that comes and goes
  ['yuk', [60], 1.25, (f, r) => { let p = 0, a = 0; return t => { const q = t / 1.25; p += TAU * (110 * 5 ** q) / r; a += (noise() - a) * (1 - exp(-TAU * (400 + 5000 * q * q) / r)); return (Math.tanh(1.5 * sin(p)) * (.55 + .45 * sin(TAU * (5 + 13 * q) * t)) * .55 + a * .8 * q) * q ** 1.3; }; }], // something swells up and boils over
  ['zap', [64], .3, (f, r) => { let p = 0; return t => { p += (240 + 2600 * exp(-t * 15)) / r; const w = p % 1; return ((w * 2 - 1) * .7 + noise() * .3) * exp(-t * 13); }; }],
  ['buz', [88], 1.1, f => { const k = [1, 1.19, 1.5, 1.83, 2.41]; return t => { let v = 0; for (let i = 0; i < 5; i++) v += sin(TAU * f * k[i] * t) * (.6 + .4 * sin(TAU * (7 + i * 3) * t + i * 2)); return v * Math.min(1, t * 60) * exp(-t * 4.5); }; }]
];
const raw = {}, SR = 32000; let ready = false, baking = null;
function* bake(){ for (const [name, notes, sec, make, r = SR] of BAKE){ const list = []; for (const root of notes){ const n = sec * r | 0, d = new Float32Array(n), w = make(hz(root), r); let top = 0; for (let i = 0; i < n; i++){ const v = w(i / r); d[i] = v; if (v > top) top = v; else if (-v > top) top = -v; if (!(i & 511)) yield; } const end = r * .006 | 0; for (let i = 0; i < n; i++) d[i] *= (i > n - end ? (n - i) / end : 1) / top; list.push({ root, d, r }); yield; } raw[name] = list; } }
// a few thousandths of a second at a time, so that the home screen goes on moving meanwhile
function warm(){ if (ready || baking) return; baking = bake(); (function more(){ const t0 = performance.now(); while (performance.now() - t0 < 3) if (baking.next().done){ ready = true; return look(); } setTimeout(more, 12); })(); }

/* ---------- the pieces. A bar is written as eight or sixteen places: a note, or a dot where nothing new begins ---------- */
const NAME = { c:0, d:2, e:4, f:5, g:7, a:9, b:11 }, note = s => s === '.' ? 0 : 12 * (+s[s.length - 1] + 1) + NAME[s[0]] + (s[1] === '#' ? 1 : 0), tune = t => t.trim().split(/\s*\|\s*/).map(b => { const l = b.split(/\s+/).map(note), k = 16 / l.length, r = Array(16).fill(0); l.forEach((n, i) => { r[i * k] = n; }); return r; });
const CHORD = { G:[43, 55, 59, 62], Em:[40, 55, 59, 64], C:[48, 55, 60, 64], D:[50, 54, 57, 62], Am:[45, 57, 60, 64], Bm:[47, 54, 59, 62] }, path = t => t.split(' ').map(c => CHORD[c]);
const part = (chords, notes) => ({ yol:path(chords), ezgi:tune(notes) });
const PARCA = {
  // outside the round: a quiet laboratory, drops, glass, a small wooden melody
  sise:part('G Em C D G Em Am D', `b4 . d5 . g5 . . d5 | e5 . . d5 b4 . . . | c5 . e5 . g5 . . e5 | d5 . . . a4 . . . | b4 . d5 . g5 . a5 b5 | g5 . . e5 d5 . b4 . | c5 . e5 . a4 . c5 . | d5 . . . f#4 . a4 .`),
  koro:part('C D Bm Em C D G G', `e5 . . g5 e5 . d5 . | f#5 . . a5 f#5 . . . | d5 . . f#5 d5 . b4 . | e5 . . . b4 . . . | g5 . e5 . c5 . e5 . | a5 . f#5 . d5 . f#5 . | g5 . . . d5 . b4 . | g4 . . . . . . .`),
  // in the round: the bright one and the sly one, then what they share
  gun:part('G Em C D G Em Am D', `g5 . . d5 . . b4 . d5 . . g5 . . a5 . | b5 . . g5 . . e5 . g5 . . . . . . . | e5 . . g5 . . c6 . b5 . . g5 . . e5 . | f#5 . . a5 . . d5 . . . . . . . . . | g5 . . d5 . . b4 . d5 . . g5 . . a5 . | b5 . . d6 . . b5 . g5 . . e5 . . g5 . | a5 . . c6 . . b5 . a5 . . g5 . . e5 . | f#5 . . g5 . . a5 . d5 . . . . . . .`),
  gece:part('Em Em C D Em G Am Bm', `e5 . . e5 g5 . e5 . a5 . g5 . e5 . d5 . | e5 . . . . . b4 . d5 . e5 . . . . . | e5 . . e5 g5 . e5 . c6 . b5 . g5 . e5 . | f#5 . . f#5 a5 . f#5 . d5 . . . . . . . | e5 . . e5 g5 . e5 . a5 . b5 . d6 . b5 . | g5 . . . b5 . . . d6 . . . b5 . . . | c6 . a5 . e5 . a5 . c6 . b5 . a5 . g5 . | f#5 . . . b5 . a5 . f#5 . d5 . . . . .`),
  yayil:part('C D Em Em C D G D', `g5 . e5 . c5 . e5 . | a5 . f#5 . d5 . f#5 . | b5 . . . g5 . a5 . | g5 . e5 . . . . . | g5 . e5 . c5 . e5 g5 | a5 . f#5 . a5 . b5 . | d6 . . . b5 . g5 . | a5 . . . f#5 . . .`),
  pusu:part('Am Em Am Em C G D D', `a5 . . . . . c6 . | b5 . . . . . . . | a5 . . . e5 . a5 . | g5 . . . . . . . | e5 . g5 . c6 . . . | b5 . . . d5 . . . | a5 . . . . . . . | . . . . . . . .`)
};
// every map has its own pace, its own instrument for the melody, its own drums and one of the two tunes
const EZGI = { cayir:[116, 'mar', 0, 'gun'], deniz:[106, 'cam', 2, 'gun'], magara:[110, 'cam', 1, 'gece'], bulut:[112, 'flut', 2, 'gun'], sehir:[122, 'mar', 3, 'gece'], volkan:[126, 'ses', 1, 'gece'], buz:[108, 'cam', 0, 'gece'], kuf:[104, 'flut', 1, 'gece'], seker:[128, 'mar', 3, 'gun'], nabiz:[118, 'ses', 1, 'gun'] };
// drums: heavy, light, small. A digit is how loud
const DRUM = [['9...7...9...7...', '....7.......7..3', '...4..3....4..4.'], ['9..6....9..6....', '....6.......6...', '..3...4...3..43.'], ['8.......7..5....', '....4.......4...', '3..3..4...3..3..'], ['9..5..7...7..5..', '....8.......8...', '..3...3...3..3.4']].map(d => d.map(s => [...s].map(c => +c / 9 || 0)));
const BASS = [[0, 9, 0], [3, 6, 0], [6, 7, 12], [8, 8, 0], [11, 6, 0], [12, 7, 7], [14, 6, 12]], TIP = [1, 2, 3, 2, 1, 3, 2, 3], LEAD = { mar:.5, cam:.3, flut:.34, ses:.27 }, SAHNE = { menu:['sise', 'sise', 'koro'], tur:['', '', 'yayil', '', 'pusu', 'yayil'] };

/* ---------- the short pieces: [instrument, second, note, how loud, side] ---------- */
const PENTA = [64, 67, 69, 71, 74, 76, 79, 81, 83, 86, 88], BUBBLE = [76, 79, 81, 83, 86, 88], run = (tool, list, from, gap, v, bend = 1) => list.map((n, i) => [tool, from + gap * i ** bend, n, v, i % 2 ? 1 : -1]);
// one for every power. It says what the power does: the comet shoots up, the wave rolls down, the ring runs round and closes
const GUC = {
  kirlangic:() => [...run('mar', PENTA, 0, .036, .55), ['dal', 0, 72, .5], ['cam', .4, 88, .34], ['cam', .47, 95, .2]],
  balina:() => [['gum', 0, 40, .5], ['dal', 0, 53, .9], ['ses', .02, 64, .4], ['ses', .08, 67, .34], ['ses', .14, 71, .3], ...run('cam', [83, 79, 76, 74, 71, 67], .1, .095, .26)],
  baykus:() => [...[83, 81, 79, 76, 74].map((n, i) => ['flut', i * .11, n, .5 - i * .08, i % 2 ? 1 : -1]), ['buz', .1, 83, .12], ['dal', .1, 67, .3]],
  kaplumbaga:() => [['tak', 0, 76, .5], ['gum', 0, 45, .3], ...run('cam', [67, 71, 74, 79], .05, .085, .36), ['ped', .05, 55, .3], ['ped', .05, 62, .24], ['cam', .52, 83, .22]],
  deniz:() => [...PENTA.map((n, i) => ['dam', .95 * (1 - (1 - i / 11) ** 1.0) ** .72, n, .3 + i * .035, i % 2 ? 1 : -1]), ['ses', .1, 64, .22], ['ses', .5, 71, .26], ['bas', .98, 40, .7], ['kon', .98, 52, .7]],
  ejder:() => [...run('mar', [64, 71, 76, 83, 76, 71, 64, 71, 76, 83], 0, .078, .5), ['dal', .1, 69, .4], ['gum', .82, 40, .45], ['cam', .82, 88, .36], ['cam', .82, 83, .3]],
  ayaz:() => [['buz', 0, 88, .36], ...run('cam', [95, 91, 88, 83, 79], .02, .055, .24), ['tak', .34, 93, .4, -1], ['tak', .4, 88, .34, 1], ['tak', .44, 95, .3, -1], ['ses', .05, 71, .16]],
  diken:() => [...[0, .115, .23].flatMap((t, i) => [['kon', t, 52 + i * 3, .75], ['tak', t, 76 + i * 5, .45], ['bas', t, [40, 40, 52][i], .7]]), ['ses', .23, 64, .4], ['ses', .23, 71, .36], ['gum', .23, 40, .3]],
  pitir:() => [...[...PENTA].reverse().flatMap((n, i) => [['dam', i * .072, n, .42, i % 2 ? 1 : -1], ['mar', i * .072 + .03, pick(PENTA), .2, i % 2 ? -1 : 1]]), ['flut', 0, 83, .24], ['flut', .16, 86, .2]],
  volt:() => [['zap', 0, 64, .5, -1], ['zap', .12, 69, .42, 1], ['zap', .24, 76, .36, -1], ['sna', 0, 60, .4], ...run('mar', [88, 83, 76, 71, 64], .02, .05, .42), ['cam', .26, 88, .22]],
  zipir:() => [['kon', 0, 52, .6], ...run('mar', [64, 69, 74, 79, 83, 88], .03, .055, .46, .9), ['flut', .1, 83, .24], ['gum', .72, 40, .6], ['kon', .72, 47, .6], ...run('dam', [76, 71, 81, 74, 86], .74, .05, .34)],
  leke:() => [['gum', 0, 45, .5], ...[0, .1, .2, .31, .43, .56, .7, .85].map((t, i) => ['kon', t, 64 - i * 2, .5, i % 2 ? 1 : -1]), ...run('dam', [67, 71, 69, 74, 71, 76], .05, .13, .32), ['bas', .05, 45, .5], ['gum', 1.05, 40, .6], ['dal', 1.02, 60, .5]],
  tikir:() => [...[0, .13, .25, .36, .46, .55, .63, .7].map((t, i) => ['tak', t, i % 2 ? 71 : 79, .5 - i * .03, i % 2 ? 1 : -1]), ...run('cam', [88, 86, 83, 81, 79, 76, 74, 71], 0, .078, .28), ['ses', .05, 67, .22], ['cam', .68, 83, .34], ['cam', .74, 91, .28], ['bas', .68, 47, .5]],
  faj:() => [...[0, .07, .14, .21].map((t, i) => ['tak', t, 64 + i * 3, .5, i % 2 ? 1 : -1]), ['zap', .24, 57, .24], ['bas', .24, 40, .7], ['ses', .26, 59, .3], ['ses', .38, 64, .32], ['ses', .5, 67, .32], ['ses', .62, 71, .34], ...run('mar', [64, 67, 71, 76, 79, 83], .3, .09, .36), ['gum', .9, 43, .5], ['cam', .9, 88, .26]]
};
const chord = (tool, t, list, v) => list.map((n, i) => [tool, t, n, v, i % 3 - 1]);
const KISA = {
  // the outbreak: something swells in the flask, drops hurry after each other, the gang hums. The three beats of the countdown and its end follow on their own
  istila:() => [['gum', 0, 40, .8], ['yuk', 0, 60, .85], ...PENTA.map((n, i) => ['dam', 1.12 * (i / 11) ** .7, n, .3 + i * .03, i % 2 ? 1 : -1]), ...chord('ses', .03, [64, 59, 67], .34), ...chord('ses', .6, [69, 62, 66], .3), ['bas', 0, 40, .8], ['bas', .6, 50, .7]],
  say3:() => [['kik', 0, 36, .9], ['tak', 0, 76, .4], ...chord('ses', 0, [64, 67, 71], .3), ['bas', 0, 40, .75]],
  say2:() => [['kik', 0, 36, .9], ['tak', 0, 79, .45], ...chord('ses', 0, [67, 71, 74], .32), ['bas', 0, 43, .75]],
  say1:() => [['kik', 0, 36, 1], ['kik', .3, 36, .7], ['tak', 0, 83, .5], ...chord('ses', 0, [66, 69, 74], .36), ['bas', 0, 50, .75], ...[.3, .375, .45, .525].map((t, i) => ['sna', t, 55, .22 + i * .08])],
  basla:() => [['gum', 0, 40, .8], ['dal', 0, 67, .6], ...chord('cam', 0, [79, 83, 86], .22)],
  // the cork is out and the colour runs over the home screen
  tasma:() => [['dal', .02, 64, .55], ...run('dam', [67, 71, 74, 76, 79, 83, 86, 88], .03, .085, .3, .92), ...chord('ses', .12, [67, 71, 74], .24)],
  boya:() => [['yuk', 0, 62, .4], ...run('dam', [62, 67, 69, 74, 76, 81], .1, .12, .28, .9)],
  // the end of a round: first, on the steps, or further down
  son1:() => [...chord('mar', 0, [76, 79, 84], .5), ...chord('ses', 0, [64, 67, 72], .3), ['bas', 0, 48, .8], ['kik', 0, 36, .9], ...chord('mar', .24, [78, 81, 86], .5), ...chord('ses', .24, [66, 69, 74], .3), ['bas', .24, 50, .8], ['kik', .24, 36, .9], ['gum', .6, 43, .7], ...chord('mar', .6, [79, 83, 91], .55), ...chord('ses', .6, [67, 71, 79], .36), ...chord('ped', .6, [55, 62, 67], .3), ['bas', .6, 43, .9], ['dal', .6, 67, .5], ...run('cam', [83, 86, 91, 95], .72, .11, .26), ...run('dam', PENTA, .7, .09, .24)],
  son2:() => [...chord('mar', 0, [72, 76, 79], .45), ['bas', 0, 48, .7], ...chord('mar', .24, [74, 78, 81], .45), ['bas', .24, 50, .7], ...chord('mar', .6, [74, 79, 83], .5), ...chord('ses', .6, [62, 67, 71], .28), ...chord('ped', .6, [55, 62, 67], .28), ['bas', .6, 43, .8], ['cam', .78, 86, .22]],
  son3:() => [['mar', 0, 76, .45], ['mar', .2, 74, .42], ['mar', .4, 71, .4], ['ses', .4, 64, .26], ...chord('ped', .55, [55, 59, 62], .3), ['bas', .62, 43, .7], ['mar', .62, 67, .45], ['cam', .8, 79, .2]]
};

/* ---------- the desk: the music goes through a filter (under water) and a dip (while a power is heard), the sounds go straight, and a limiter at the end keeps everything together clean ---------- */
let AC = null, desk = null, kit = null, on = false, song = null, beat = 0, held = 0, soft = null, map = 'cayir', loop = 0;
function set(ctx){ const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; }, d = { ctx }; const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -9; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = .003; lim.release.value = .16; lim.connect(ctx.destination); d.out = lim; d.dip = gain(1, lim); d.deep = ctx.createBiquadFilter(); d.deep.type = 'lowpass'; d.deep.frequency.value = 16000; d.deep.Q.value = .4; d.deep.connect(d.dip); d.vol = gain(LOUD, d.deep); d.echo = ctx.createDelay(1); d.echo.delayTime.value = .36; const back = gain(.3, d.echo), dull = ctx.createBiquadFilter(); dull.type = 'lowpass'; dull.frequency.value = 2400; d.echo.connect(dull); dull.connect(back); dull.connect(d.vol); d.sfx = bus(ctx, lim, BURST); d.tone = gain(1, lim); return d; }
// three places to stand: left, middle, right
function bus(ctx, to, v = 1){ const g = ctx.createGain(); g.gain.value = v; g.connect(to); const side = p => { if (!ctx.createStereoPanner) return g; const n = ctx.createStereoPanner(); n.pan.value = p; n.connect(g); return n; }; return [side(-.5), g, side(.5)]; }
function tools(ctx){ const k = {}; for (const n in raw) k[n] = raw[n].map(({ root, d, r }) => { const b = ctx.createBuffer(1, d.length, r); b.getChannelData(0).set(d); return { root, b }; }); return k; }
function hit(to, tool, t, n, v, side = 0, len = 0, echo = 0){ const list = kit[tool], s = list.length > 1 && Math.abs(list[1].root - n) < Math.abs(list[0].root - n) ? list[1] : list[0], c = desk.ctx, q = c.createBufferSource(), g = c.createGain(); q.buffer = s.b; q.playbackRate.value = 2 ** ((n - s.root) / 12); g.gain.value = v * .5; q.connect(g); g.connect(to[side + 1]); if (echo){ const e = c.createGain(); e.gain.value = echo; g.connect(e); e.connect(desk.echo); } q.start(t); if (len){ g.gain.setTargetAtTime(0, t + len, .035); q.stop(t + len + .25); } }
const cast = (list, to, t, v = 1) => { for (const [tool, at, n, loud, side] of list) hit(to, tool, t + at, n, loud * v, side || 0); };

/* ---------- playing: every piece is a row of sixteenths, worked out a moment ahead ---------- */
function begin(name, t, fade = .05){ end(t, .35); const b = bus(desk.ctx, desk.vol, 0); b[1].gain.setTargetAtTime(1, t, fade); song = name ? { name, i:0, t, bus:b, layer:0, hurry:false } : null; }
function end(t, fade){ if (!song) return; const b = song.bus; b[1].gain.cancelScheduledValues(t); b[1].gain.setTargetAtTime(0, t, fade / 3); song = null; if (loop) setTimeout(() => b.forEach(n => n.disconnect()), fade * 1000 + 3500); }
function fill(until, now = 0){ while (song && song.t < until){ if (song.t >= now - .01) step(song); song.t += pace() / 4; song.i++; } } // what is late is left out, so the beat stays where it was
const pace = () => song.name === 'menu' ? 60 / 90 : song.name === 'bekle' ? .6 : 60 / (EZGI[map][0] * (song.hurry ? 1.12 : 1));
function step(S){ const s = S.i % 16, bar = S.i >> 4, t = S.t, d = pace() / 4, B = S.bus, near = (v, k = .12) => v * (1 - k * Math.random());
  if (!s){ S.layer = me.heat(); S.hurry = S.name === 'tur' && me.hurry(); }
  if (S.name === 'bekle'){ if (s === 0 || s === 3) hit(B, 'kik', t, 36, s ? .4 : .6); if (Math.random() < .12) hit(B, 'dam', t, pick(PENTA), .12, pick([-1, 1])); return; }
  const list = SAHNE[S.name], P = PARCA[list[(bar >> 3) % list.length] || EZGI[map][3]], c = P.yol[bar & 7], n = P.ezgi[bar & 7][s];
  if (S.name === 'menu'){ const late = s % 4 === 2 ? d * .22 : 0, choir = P === PARCA.koro; // a little swing
    if (n) hit(B, choir ? 'ses' : 'cam', t + late, n, near(choir ? .3 : .27), 0, 0, .3); if (n && !choir && bar % 16 > 7) hit(B, 'mar', t + late, n - 12, .22);
    if (s % 2 === 0){ const k = TIP[s / 2]; hit(B, 'mar', t + late, k === 3 ? c[1] + 12 : c[k], near(.2), s % 4 ? 1 : -1); } if (s === 0) for (const k of [1, 2, 3]) hit(B, 'ped', t, c[k], .13); if (s === 0 || s === 10) hit(B, 'bas', t, c[0], s ? .26 : .4, 0, s ? .2 : .5);
    if (Math.random() < .05) hit(B, 'dam', t, pick(BUBBLE), .1, pick([-1, 1])); if (S.layer){ if (s === 0 || s === 8) hit(B, 'kik', t, 36, .4); if (s === 4 || s === 12) hit(B, 'tak', t, 76, .16, 1); if (s % 4 === 2) hit(B, 'hat', t, 90, .14, -1); if (s === 7 || s === 14) hit(B, 'kon', t, 57, .22, -1); } return; }
  const [, tool, drum] = EZGI[map], L = S.hurry ? 3 : S.layer, D = DRUM[drum], quiet = P === PARCA.pusu && !S.hurry, last = (bar & 7) === 7;
  if (D[0][s] && (!quiet || s < 4)) hit(B, 'kik', t, 36, D[0][s] * .7); else if (S.hurry && s % 4 === 0) hit(B, 'kik', t, 36, .55); if (D[1][s] && !quiet) hit(B, drum === 1 ? 'kon' : 'sna', t, drum === 1 ? 64 : 55, D[1][s] * .42); if (D[2][s]) hit(B, 'tak', t, s % 3 ? 69 : 74, near(D[2][s] * .4), s % 2 ? 1 : -1);
  if (L > 0 && s % 2 === 0) hit(B, 'hat', t, 90, near(s % 4 ? .26 : .14), 1); if (L > 2 && s % 2) hit(B, 'hat', t, 93, near(.12), -1); if (last && s > 11) hit(B, 'sna', t, 57, .1 + (s - 11) * .06);
  for (const [at, v, up] of BASS) if (at === s && (!quiet || up === 0)) hit(B, 'bas', t, c[0] + up - (c[0] + up > 55 ? 12 : 0), v / 9 * .52, 0, d * 1.5);
  if (n){ hit(B, quiet ? 'cam' : tool, t, n, near(quiet ? .26 : LEAD[tool]), 0, 0, tool === 'mar' && !quiet ? .12 : .26); if (L > 2 && !quiet) hit(B, tool === 'cam' ? 'mar' : 'cam', t, n + (n > 79 ? 0 : 12), .15, 1); }
  if (L > 0 && !quiet) hit(B, 'mar', t, c[TIP[s % 8]] + 12, near(s % 4 ? .11 : .16), s % 2 ? 1 : -1); if (L > 1 && s === 0) for (const k of [1, 2, 3]) hit(B, 'ped', t, c[k], .15); if (L > 1 && (s === 4 || s === 12) && !quiet) for (const k of [1, 3]) hit(B, 'ses', t, c[k] + 12, .13, k - 2, .12); if (Math.random() < .035) hit(B, 'dam', t, pick(BUBBLE), .13, pick([-1, 1])); }

/* ---------- following the game. oyun.js answers ask, heat, hurry and calm; they are asked a dozen times a second, never in the frames of the round ---------- */
function look(){ if (!AC || !ready) return; if (!kit) kit = tools(AC); if (!loop && on) loop = setInterval(tick, 80); }
function tick(){ if (!on || !kit || AC.state !== 'running') return; const now = AC.currentTime, want = me.ask(), calm = me.calm(); if (want !== (song && song.name) && now > held) begin(want, now + .04, want === 'menu' ? .5 : .05);
  if (calm !== soft){ soft = calm; desk.deep.frequency.setTargetAtTime(calm ? 520 : 16000, now, calm ? .06 : .2); desk.vol.gain.setTargetAtTime(LOUD * (calm ? .6 : 1), now, .12); } fill(now + .32, now); }
const plain = () => { desk.tone.gain.value = on ? 1.5 : 1; }; // the small sounds have to be heard over the music
const live = () => kit && AC.state === 'running', short = (name, to, v) => cast(KISA[name](), to, AC.currentTime + .02, v);
const me = {
  ask:() => null, heat:() => 0, hurry:() => false, calm:() => false, warm, // set by oyun.js
  use(ctx){ if (AC) return; AC = ctx; desk = set(ctx); plain(); warm(); look(); }, get out(){ return desk && desk.tone; }, get on(){ return on; }, get name(){ return song && song.name; },
  set(v){ on = v; if (!AC) return; plain(); soft = null; desk.vol.gain.setTargetAtTime(on ? LOUD : 0, AC.currentTime, .07); /* the echo as well */ if (!on){ end(AC.currentTime, .3); clearInterval(loop); loop = 0; } else look(); },
  // the round begins: the outbreak takes the place of whatever was playing, until the countdown is there
  invade(id){ if (EZGI[id]) map = id; if (!on || !live()) return; end(AC.currentTime, .3); held = AC.currentTime + 1; short('istila', bus(desk.ctx, desk.vol)); },
  count(n){ if (on && live() && song && song.name === 'bekle') short('say' + Math.min(3, n), song.bus); },
  go(){ if (!on || !live() || song && song.name === 'tur') return; begin('tur', AC.currentTime + .02, .01); short('basla', song.bus); },
  finish(place){ if (!on || !live()) return false; end(AC.currentTime, .15); held = AC.currentTime + 2.2; short(place === 1 ? 'son1' : place < 4 ? 'son2' : 'son3', bus(desk.ctx, desk.vol)); return true; },
  // these two belong to the sounds, not to the music, so they are heard without it too. false: the instruments are not ready yet
  power(id){ if (!live() || !GUC[id]) return false; const t = AC.currentTime; cast(GUC[id](), desk.sfx, t + .005, 1.1); dip(id === 'baykus' ? 2.4 : .8, id === 'baykus' ? .3 : .5); return true; }, spread(name){ if (!live()) return false; short(name, desk.sfx); return true; }
};
function dip(sec, to){ const t = AC.currentTime; desk.dip.gain.cancelScheduledValues(t); desk.dip.gain.setTargetAtTime(to, t, .04); desk.dip.gain.setTargetAtTime(1, t + sec, .25); }
// for the checks and the listening page: a piece as it sounds, written into a file instead of the loudspeaker
if (typeof location !== 'undefined' && location.hash === '#debug') window.__muzik = { get desk(){ return desk; }, PARCA, EZGI, GUC, KISA, get song(){ return song; }, get ready(){ return ready; }, get soft(){ return soft; }, async film(sec, play, rate = 44100){ warm(); while (!ready) await new Promise(r => setTimeout(r, 20)); const keep = [AC, desk, kit, song, map, loop], c = new OfflineAudioContext(2, sec * rate, rate); desk = set(c); kit = tools(c); song = null; loop = 0; const ahead = until => { fill(.5); for (let t = .25; t < until; t += .25) c.suspend(t).then(() => { const was = [AC, desk, kit, song, map]; [desk, kit, song, map] = now; fill(Math.min(until, t + .5)); now[2] = song; [AC, desk, kit, song, map] = was; c.resume(); }); }; let now; play({ ahead, begin:(n, t, id) => { if (id) map = id; begin(n, t, .02); }, fill, cast:(l, t, music) => cast(l, music ? bus(c, desk.vol) : desk.sfx, t, music ? 1 : 1.1), end }); now = [desk, kit, song, map]; const p = c.startRendering(); [AC, desk, kit, song, map, loop] = keep; return p; } };
return me; })();
