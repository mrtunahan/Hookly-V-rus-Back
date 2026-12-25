// Germ Gang, data: every number and text worth tuning. No drawing and no rules here.
'use strict';
// every chance in the rules goes through dice(): a duel sets it to a fixed row of numbers while the world is built, so that both friends get the same one
let dice = Math.random; const fixed = s => { s = s % 2147483646 + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const TAU = Math.PI * 2, rnd = (a, b) => a + dice() * (b - a), clamp = (v, a, b) => v < a ? a : v > b ? b : v, pick = a => a[dice() * a.length | 0];
const ROUND = 180, R = 1500, CELL = 52, STRAYS = 300;      // seconds, world radius, land cell, free lights on the ground
const START_N = 14, CLUMP = .5, EDGE = 1.08;               // first swarm size, strength gained by gathering, lead needed to win lights over
const BIRTHS = 9, SOFT_N = 80, SHED = .045;               // new lights a second, size where a swarm starts shedding and how fast
const NEAR = [95, 120, 145, 170, 195, 220, 245, 270, 295, 320]; // a fair start: how far the first lights lie from every swarm
const speedOf = n => 178 * Math.pow(START_N / Math.max(START_N, n), .16), radiusOf = n => 7.8 * Math.sqrt(n) + 9;

// Colours belong to characters: the first six rows are the six characters, the last two are for twins (eight swarms, six characters).
const LOOKS = [['Fişek', '#f5483a', '#ffcdb8'], ['Şıpır', '#2cb0f0', '#cdf3ff'], ['Puf', '#a058f0', '#ecd6ff'], ['Lümen', '#ffb01c', '#fff0b0'], ['Çekçek', '#1fcb98', '#c4ffe8'], ['Kıvıl', '#f552a4', '#ffd0ea'], ['Gece', '#5566f2', '#d3d9ff'], ['Çimen', '#8ccf2b', '#ecffbd']];
// name, colour, light of the eight swarms of this round. Index 0 is the player. LOOK says which row of LOOKS each one wears; dress() fills both when a round opens.
const TEAMS = LOOKS.map(l => [...l]), LOOK = LOOKS.map((_, i) => i);
// skin: what the player wears, 0 the character's own colour, 1 Gece, 2 Çimen (won in the workshop). Then a rival with the same character gets the free colour
function dress(spirits, skin){ const used = new Set(), twin = [6, 7]; spirits.forEach((s, o) => { LOOK[o] = !o && skin ? twin.splice(skin - 1, 1)[0] : used.has(s) ? twin.shift() : s; if (o || !skin) used.add(s); }); LOOK.forEach((l, o) => { TEAMS[o][0] = o ? LOOKS[l][0] : 'Sen'; TEAMS[o][1] = LOOKS[l][1]; TEAMS[o][2] = LOOKS[l][2]; }); }

/* ---------- worlds. edge(x, y) is the distance to the rim, positive on land ---------- */
const wobble = (a, s, k) => Math.sin(a * 3 + s) * k + Math.sin(a * 5 - s * 2) * k * .6 + Math.sin(a * 9 + s * 3) * k * .3;
const round = (s, k) => (x, y) => R - 45 - Math.hypot(x, y) + wobble(Math.atan2(y, x), s, k);
const at = (deg, d) => { const a = deg * Math.PI / 180; return { x:Math.cos(a) * d, y:Math.sin(a) * d }; };
const ISLES = [{ x:0, y:0, r:520 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ ...at(i * 60 - 90, 1080), r:i % 2 ? 345 : 390 }))];
const seg = (x, y, b) => { const t = clamp((x * b.x + y * b.y) / (b.x * b.x + b.y * b.y), 0, 1); return Math.hypot(x - b.x * t, y - b.y * t); };
const hex = (x, y) => Math.max(Math.abs(x), Math.abs(x * .5 + y * .866), Math.abs(x * .5 - y * .866));
const MAPS = [
  { id:'cayir', name:'Uyanan Çayır', rule:'Ara ara gökten ışık yağar. Yağmura ilk varan hızla büyür.', mark:'Ulu ağaç', cliff:120, edge:round(1, 22), rain:true,
    marks:[{ x:0, y:0 }, at(45, 850), at(135, 850), at(225, 850), at(315, 850)],
    sleep:['#28325a', '#46568a', '#8b9ccc'], stone:['#33262c', '#f2dfc4'], sky:['#141b45', '#7f8fd6'], rock:['#1d1f45', '#6a6796'] },
  { id:'deniz', name:'Mercan Derinliği', rule:'Halka akıntılara gir, hiç yorulmadan hızla sürüklen.', mark:'Dev inci', cliff:100, edge:round(4, 34),
    flow(x, y){ const d = Math.hypot(x, y) || 1, f = 175 * Math.exp(-(((d - 1020) / 95) ** 2)) - 150 * Math.exp(-(((d - 470) / 80) ** 2)); return Math.abs(f) < 8 ? null : [-y / d * f, x / d * f]; },
    marks:[{ x:0, y:0 }, at(0, 745), at(90, 745), at(180, 745), at(270, 745)],
    sleep:['#12324c', '#2a5f78', '#8cc6cc'], stone:['#22303f', '#f6e6d2'], sky:['#03182a', '#0d5a70'], rock:['#062639', '#1f6072'] },
  { id:'magara', name:'Kristal Mağara', rule:'Kristal duvarların arkasına saklan, geçitlerden karşıya ışınlan.', mark:'Kristal kalp', cliff:80, edge:round(2, 40),
    walls:[...[20, 110, 200, 290].flatMap(a => [0, 1, 2, 3, 4, 5].map(i => ({ ...at(a + i * 9.5, 600), r:56 }))), ...[0, 72, 144, 216, 288].flatMap(a => [0, 1, 2, 3, 4].map(i => ({ ...at(a + 12 + i * 5.6, 1090), r:58 })))],
    gates:[at(0, 1290), at(180, 1290), at(90, 1290), at(270, 1290)], marks:[{ x:0, y:0 }, at(45, 850), at(135, 850), at(225, 850), at(315, 850)],
    sleep:['#291f3c', '#47376a', '#8f7bc0'], stone:['#1d1629', '#cdbce4'], sky:['#05050d', '#0f4c58'], rock:['#130f20', '#43345f'] },
  { id:'bulut', name:'Bulut Adaları', rule:'Rüzgâr seni adadan adaya taşır. Boşlukta uçarken ışık kaybedersin.', mark:'Gök feneri', cliff:170, abyss:true,
    edge(x, y){ let e = -1e9; for (const i of ISLES) e = Math.max(e, i.r - Math.hypot(x - i.x, y - i.y) + wobble(Math.atan2(y - i.y, x - i.x), i.r, 9)); for (const k of [1, 3, 5]) e = Math.max(e, 62 - seg(x, y, ISLES[k])); return e; },
    flow(x, y){ const d = Math.hypot(x, y) || 1; if (Math.abs(d - 1080) > 105 || MAPS[3].edge(x, y) > 10) return null; return [-y / d * 230 - x / d * (d - 1080) * .8, x / d * 230 - y / d * (d - 1080) * .8]; },
    marks:[{ x:0, y:0 }, ...[1, 2, 3, 4, 5, 6].filter(i => i % 2 === 0).map(i => ({ x:ISLES[i].x, y:ISLES[i].y }))],
    sleep:['#7f86b8', '#a9b0da', '#eceefc'], stone:['#6b5876', '#fff8ee'], sky:['#5b4696', '#f0a9c6'], rock:['#6f6aa8', '#d9c3d8'] },
  { id:'sehir', name:'Uyuyan Şehir', rule:'Caddelerde %30 daha hızlısın. Kuleler ise yolunu keser.', mark:'Enerji kulesi', cliff:70, edge:(x, y) => Math.min(1400 - hex(x, y), 1505 - Math.hypot(x, y)), // the corners are rounded: the ground picture ends at 1570
    road(x, y){ const h = hex(x, y); if (Math.abs(h - 480) < 42 || Math.abs(h - 960) < 42) return true; if (h < 150) return true; const a = ((Math.atan2(y, x) * 180 / Math.PI + 360) % 60) - 30; return Math.abs(Math.sin(a * Math.PI / 180) * Math.hypot(x, y)) < 42; },
    walls:[0, 60, 120, 180, 240, 300].flatMap(a => [{ ...at(a - 13, 735), r:62 }, { ...at(a + 13, 735), r:62 }, { ...at(a, 300), r:44 }, { ...at(a - 16, 1215), r:66 }, { ...at(a, 1190), r:70 }, { ...at(a + 16, 1215), r:66 }]),
    marks:[{ x:0, y:0 }, at(30, 1108), at(150, 1108), at(270, 1108)],
    sleep:['#1a2c40', '#30495f', '#7698ad'], stone:['#1a2740', '#d5e6f2'], sky:['#041322', '#125068'], rock:['#0a1a2a', '#3c5a70'] }
];

/* ---------- characters: the babies follow in a shape that tells the power, and each has one power. `pic` is the picture in resim/, ids are the ones the rules use ---------- */
const SPIRITS = [
  { id:'kirlangic', pic:'fisek', name:'Fişek', power:'Kuyruklu yıldız', cd:9, text:'İleri atılırken rakip sürülerden ışık kapar.', trait:'Hızlandıkça daha geniş bir iz bırakır.', bend:.12 },
  { id:'balina', pic:'sipir', name:'Şıpır', power:'Işık dalgası', cd:12, text:'Işık dalgasıyla rakipleri geriye savurur.', trait:'Geçtiği yeri daha geniş bir alanda boyar.', bend:.1 },
  { id:'baykus', pic:'puf', name:'Puf', power:'Görünmezlik', cd:14, text:'Görünmez olur ve geride sahte bir sürü bırakır.', trait:'Işıkları daha hızlı toplar.', bend:.1 },
  { id:'kaplumbaga', pic:'lumen', name:'Lümen', power:'Fener', cd:10, text:'8 ışıkla bir fener kurup rakipleri yavaşlatır.', trait:'Fener zemini boyar ve rakiplerden ışık çalar.', bend:.06 },
  { id:'deniz', pic:'cekcek', name:'Çekçek', power:'Çekim', cd:11, text:'Yakındaki ışıkları ve zayıf sürüleri kendine çeker.', trait:'Işıkları daha uzaktan toplar.', bend:.16 },
  { id:'ejder', pic:'kivil', name:'Kıvıl', power:'Çember', cd:10, text:'Çember kapanınca içindekiler sürüsüne katılır.', trait:'Gücü daha çabuk dolar.', bend:.3 }
];

/* ---------- evolutions: chosen during the round, one of three each time ---------- */
const STEPS = [16, 44, 84, 136, 200, 280, 380]; // lights won in total before each choice
const EVOS = [
  { id:'kanat', name:'Hafif kanat', text:'%10 daha hızlı uç', max:3 }, { id:'iz', name:'Geniş iz', text:'%15 daha geniş boya', max:3 },
  { id:'saf', name:'Sıkı saf', text:'Toplanınca daha da güçlen', max:3 }, { id:'cagri', name:'Çağrı', text:'Işıkları daha uzaktan çek', max:3 },
  { id:'yurt', name:'Yurt', text:'Kendi renginde %15 hızlan', max:2 }, { id:'bereket', name:'Bereket', text:'Toprağın sana ışık doğurur', max:3 },
  { id:'kapma', name:'Kapma', text:'Rakipten daha hızlı ışık al', max:2 }, { id:'taze', name:'Taze güç', text:'Gücün %20 çabuk dolsun', max:3 },
  { id:'uclu', name:'Üçe bölün', text:'Böl iki parça birden fırlatır', max:1 }, { id:'batak', name:'Ağır toprak', text:'Toprağın rakipleri yavaşlatır', max:2 },
  { id:'uyandiran', name:'Uyandıran', text:'Anıtları 2 kat hızlı uyandır', max:1 }, { id:'son', name:'Son ışık', text:'Yutulurken bir kez kaçıp kurtul', max:1 }
];


/* ---------- what lasts from round to round (ilerleme.js keeps it) ---------- */
const PURSE = 100, GEMS = [40, 32, 26, 20, 16, 12, 10, 8]; // VirusGem at the very start, and for the place in a round
const CUPS = [30, 20, 12, 6, 0, -4, -8, -12];              // cups for the place; nobody falls out of a rank once reached
// rank, cups it takes, gems for reaching it, how skilful the rivals are (0 to 1). Everyone still starts a round with the same strength
const RANKS = [['Zerre', 0, 0, .2], ['Küme', 100, 100, .4], ['Koloni', 300, 200, .6], ['Salgın', 700, 400, .8], ['Efsane', 1400, 800, 1]], EVEN = .6; // EVEN: rivals in duels and events
const WEEKLY = [300, 200, 120, 60, 60, 30, 30, 30, 30];    // gems for the place in the weekly table
// the workshop, for each character apart. cool: the power fills up this much sooner, for the rivals of the round too. The rest is for the eye
const LEVELS = [null, { gem:60, cool:.05 }, { gem:90, id:'iz', text:'Peşinde yıldız izi' }, { gem:120, cool:.05 }, { gem:160, id:'gece', text:'Gece rengi' }, { gem:200, cool:.05 }, { gem:240, id:'halka', text:'Işık halkası' }, { gem:300, cool:.05 }, { gem:360, id:'cimen', text:'Çimen rengi' }, { gem:450, id:'tac', text:'Altın taç' }], SKINS = ['Kendi rengi', 'Gece', 'Çimen'];
// one task of each row every day. best: counts the best single round instead of the sum; kinds: counts different ones
const TASKS = [
  [{ k:'tur', text:'3 tur bitir', n:3, gem:40 }, { k:'karakter', text:'2 farklı karakterle oyna', n:2, gem:40, kinds:true }, { k:'harita', text:'2 farklı haritada oyna', n:2, gem:40, kinds:true }],
  [{ k:'anit', text:'8 anıt uyandır', n:8, gem:50 }, { k:'evrim', text:'15 evrim seç', n:15, gem:50 }, { k:'isik', text:'800 ışık topla', n:800, gem:50 }],
  [{ k:'ilk3', text:'2 turda ilk üçe gir', n:2, gem:70 }, { k:'yut', text:'3 rakip sürüyü yut', n:3, gem:70 }, { k:'alan', text:'Bir turda dünyanın %15’ini uyandır', n:15, gem:70, best:true }]
];
// events: a world with one rule changed, for twice the gems. A new one every Monday, and one with fixed days. The rules read rain, wake and start from the map
const EVENTS = [
  { id:'yagmur', name:'Sağanak', map:{ ...MAPS[0], rain:11, rule:'Işık yağmuru üç kat sık yağar.' } },
  { id:'akinti', name:'Deli Akıntı', map:{ ...MAPS[1], flow(x, y){ const f = MAPS[1].flow(x, y); return f && [f[0] * 1.8, f[1] * 1.8]; }, rule:'Akıntılar neredeyse iki kat hızlı.' } },
  { id:'kalp', name:'Kristal Avı', map:{ ...MAPS[2], wake:2.5, rule:'Kristal kalpler çok daha çabuk uyanır.' } },
  { id:'dev', name:'Dev Sürüler', map:{ ...MAPS[3], start:40, rule:'Herkes tura 40 ışıkla başlar.' } }
], NEWYEAR = { id:'yilbasi', name:'Yılbaşı Işıkları', map:{ ...MAPS[4], rain:13, rule:'Şehre gökten ışık yağar.' }, from:[12, 24], to:[1, 3] };
