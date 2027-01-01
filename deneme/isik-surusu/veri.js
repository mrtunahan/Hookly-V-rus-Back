// Germ Gang, data: every number and text worth tuning. No drawing and no rules here.
'use strict';
// every chance in the rules goes through dice(): a duel sets it to a fixed row of numbers while the world is built, so that both friends get the same one
let dice = Math.random; const fixed = s => { s = s % 2147483646 + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const TAU = Math.PI * 2, rnd = (a, b) => a + dice() * (b - a), clamp = (v, a, b) => v < a ? a : v > b ? b : v, pick = a => a[dice() * a.length | 0];
const ROUND = 180, LIMIT = 480, R = 1500, CELL = 52, STRAYS = 300;      // seconds, longest round that runs for a target, world radius, land cell, free lights on the ground
const START_N = 14, CLUMP = .5, EDGE = 1.08;               // first swarm size, strength gained by gathering, lead needed to win lights over
const BIRTHS = 9, SOFT_N = 80, SHED = .045;               // new lights a second, size where a swarm starts shedding and how fast
const NEAR = [95, 120, 145, 170, 195, 220, 245, 270, 295, 320]; // a fair start: how far the first lights lie from every swarm
const speedOf = n => 178 * Math.pow(START_N / Math.max(START_N, n), .16), radiusOf = n => 7.8 * Math.sqrt(n) + 9;

// Colours belong to characters: the first six rows are the six characters, then two for twins (eight swarms may meet with the same character), then the eight characters of the shop.
const LOOKS = [['Fişek', '#f5483a', '#ffcdb8'], ['Şıpır', '#2cb0f0', '#cdf3ff'], ['Puf', '#a058f0', '#ecd6ff'], ['Lümen', '#ffb01c', '#fff0b0'], ['Çekçek', '#1fcb98', '#c4ffe8'], ['Kıvıl', '#f552a4', '#ffd0ea'], ['Gece', '#5566f2', '#d3d9ff'], ['Çimen', '#8ccf2b', '#ecffbd'],
  ['Ayaz', '#bdeaff', '#ffffff'], ['Diken', '#a2643a', '#ffd9a8'], ['Pıtır', '#a81f50', '#ffd3cf'], ['Volt', '#e3f22a', '#ffffd0'], ['Zıpır', '#1d8a52', '#d8ffb0'], ['Leke', '#ff8420', '#ffe6a0'], ['Tıkır', '#12899c', '#a8f4f0'], ['Faj', '#c3adff', '#f6f0ff']];
// the row of a character in its own colour or in Gece (1) and Çimen (2), and which of its three pictures a row asks for
const lookOf = (spirit, skin = 0) => skin ? 5 + skin : spirit < 6 ? spirit : spirit + 2, skinOf = look => look === 6 ? 1 : look === 7 ? 2 : 0;
// how far apart two colours look (OKLab)
const apart = (() => { const lab = h => { const [r, g, b] = [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2), l = Math.cbrt(.412 * r + .536 * g + .051 * b), m = Math.cbrt(.212 * r + .681 * g + .107 * b), s = Math.cbrt(.088 * r + .282 * g + .63 * b); return [.21 * l + .794 * m - .004 * s, 1.978 * l - 2.429 * m + .451 * s, .026 * l + .783 * m - .809 * s]; }; return (a, b) => { const p = lab(LOOKS[a][1]), q = lab(LOOKS[b][1]); return Math.hypot(...p.map((v, i) => v - q[i])); }; })();
// name, colour, light of the swarms of this round. Index 0 is the player. LOOK says which row of LOOKS a leader wears, HUE in which one its swarm and its land are painted; dress() fills all three when a round opens.
const TEAMS = LOOKS.slice(0, 8).map(l => [...l]), LOOK = TEAMS.map((_, i) => i), HUE = TEAMS.map((_, i) => i);
// skin: what the player wears, 0 the character's own colour, 1 Gece, 2 Çimen (won in the laboratory). Then a rival with the same character gets the free colour.
// duo: three against three. Each side is painted in one colour: yours in your own, the others in whichever of theirs is easiest to tell from it
// wear: only in a live round, the colour every one of them wears. There many can come with the same character: each keeps its picture, and who would be painted like somebody before gets the free colour that is easiest to tell from all the others
function dress(spirits, skin, duo, wear){ const used = new Set(), twin = [6, 7]; if (wear) spirits.forEach((s, o) => { LOOK[o] = lookOf(s, o ? wear[o] : skin); }); else spirits.forEach((s, o) => { LOOK[o] = !o && skin ? twin.splice(skin - 1, 1)[0] : used.has(s) ? twin.shift() : lookOf(s); if (o || !skin) used.add(s); }); LOOK.forEach((l, o) => HUE[o] = l); if (wear && !duo){ const free = LOOKS.map((_, i) => i).filter(i => !LOOK.slice(0, spirits.length).includes(i)); used.clear(); spirits.forEach((_, o) => { if (!used.has(HUE[o])) return void used.add(HUE[o]); const far = i => Math.min(...[...used].map(u => apart(i, u))), i = free.sort((a, b) => far(b) - far(a)).shift(); used.add(HUE[o] = i); }); } if (duo){ const best = [3, 4, 5].map(o => LOOK[o]).sort((a, b) => apart(LOOK[0], b) - apart(LOOK[0], a))[0]; for (let o = 0; o < 6; o++) HUE[o] = o < 3 ? LOOK[0] : best; }
  LOOK.forEach((_, o) => label(o)); }
const label = o => { TEAMS[o][0] = o ? LOOKS[LOOK[o]][0] : 'Sen'; TEAMS[o][1] = LOOKS[HUE[o]][1]; TEAMS[o][2] = LOOKS[HUE[o]][2]; };
// somebody came into a live round and took over swarm o of many. Only that one changes: its own colour, or the free one that is easiest to tell from all the others when somebody has it already
function redress(o, spirit, skin, many){ const l = LOOK[o] = lookOf(spirit, skin), used = HUE.slice(0, many).filter((_, i) => i !== o), far = i => Math.min(...used.map(u => apart(i, u))); HUE[o] = !used.includes(l) ? l : LOOKS.map((_, i) => i).filter(i => !used.includes(i) && !LOOK.slice(0, many).includes(i)).sort((a, b) => far(b) - far(a))[0]; label(o); }

/* ---------- worlds. edge(x, y) is the distance to the rim, positive on land. zone(x, y) the same for the second kind of ground of a world: pond, ice, lava, mist, syrup ---------- */
const wobble = (a, s, k) => Math.sin(a * 3 + s) * k + Math.sin(a * 5 - s * 2) * k * .6 + Math.sin(a * 9 + s * 3) * k * .3;
const round = (s, k) => (x, y) => R - 45 - Math.hypot(x, y) + wobble(Math.atan2(y, x), s, k);
const at = (deg, d) => { const a = deg * Math.PI / 180; return { x:Math.cos(a) * d, y:Math.sin(a) * d }; };
const ISLES = [{ x:0, y:0, r:520 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ ...at(i * 60 - 90, 1080), r:i % 2 ? 345 : 390 }))];
const seg = (x, y, b) => { const t = clamp((x * b.x + y * b.y) / (b.x * b.x + b.y * b.y), 0, 1); return Math.hypot(x - b.x * t, y - b.y * t); };
const pools = (list, k = 12) => (x, y) => { let e = -1e9; for (const p of list) e = Math.max(e, p.r - Math.hypot(x - p.x, y - p.y) + wobble(Math.atan2(y - p.y, x - p.x), p.r + p.x, k)); return e; };
const fogs = list => Object.assign(pools(list, 16), { list });
const hex = (x, y) => Math.max(Math.abs(x), Math.abs(x * .5 + y * .866), Math.abs(x * .5 - y * .866));
// drops of syrup beside the river; the lava runs in three arms with fords in them
pools.dabs = pools([{ ...at(100, 380), r:78 }, { ...at(250, 1130), r:86 }, { ...at(20, 1180), r:80 }], 9);
const LAVA = (x, y) => { const d = Math.hypot(x, y), a = Math.atan2(y, x); let e = -1e9; for (let k = 0; k < 3; k++){ let q = a - k * TAU / 3 - d * .0017; q = Math.atan2(Math.sin(q), Math.cos(q)); e = Math.max(e, Math.min(46 + 13 * Math.sin(d * .013 + k) - Math.abs(q) * d, d - 230, 1290 - d, Math.abs((d + k * 110) % 330 - 165) - 52)); } return e; };
const BEAT = t => (Math.floor(t / 10) % 2 ? -1 : 1) * (.55 + .75 * Math.pow(Math.abs(Math.sin(t * 2.4)), 3)) * clamp((t % 10) * 2, 0, 1); // how hard and which way the veins of the pulse river push
const MAPS = [
  { id:'cayir', name:'Petri Çayırı', rule:'Ara ara gökten ışık yağar. Yağmura ilk varan hızla büyür.', mark:'Ulu ağaç', cliff:120, edge:round(1, 14), rain:true, zone:pools([{ ...at(0, 520), r:150 }, { ...at(90, 560), r:125 }, { ...at(180, 520), r:155 }, { ...at(270, 560), r:120 }, { ...at(22, 1190), r:95 }, { ...at(202, 1190), r:105 }]),
    marks:[{ x:0, y:0 }, at(45, 850), at(135, 850), at(225, 850), at(315, 850)],
    sleep:['#28325a', '#46568a', '#8b9ccc'], stone:['#33262c', '#f2dfc4'], sky:['#141b45', '#7f8fd6'], rock:['#1d1f45', '#6a6796'] },
  { id:'deniz', name:'Damla Resifi', rule:'Halka akıntılara gir, hiç yorulmadan hızla sürüklen.', mark:'Dev inci', cliff:100, edge:round(4, 34), zone:pools([{ ...at(45, 720), r:150 }, { ...at(135, 740), r:130 }, { ...at(225, 720), r:155 }, { ...at(315, 740), r:135 }, { ...at(10, 1290), r:120 }, { ...at(190, 1290), r:120 }], 22),
    flow(x, y){ const d = Math.hypot(x, y) || 1, f = 175 * Math.exp(-(((d - 1020) / 95) ** 2)) - 150 * Math.exp(-(((d - 470) / 80) ** 2)); return Math.abs(f) < 8 ? null : [-y / d * f, x / d * f]; },
    marks:[{ x:0, y:0 }, at(0, 745), at(90, 745), at(180, 745), at(270, 745)],
    sleep:['#12324c', '#2a5f78', '#8cc6cc'], stone:['#22303f', '#f6e6d2'], sky:['#03182a', '#0d5a70'], rock:['#062639', '#1f6072'] },
  { id:'magara', name:'Kristal Hücre', rule:'Kristal duvarların arkasına saklan, geçitlerden karşıya ışınlan.', mark:'Kristal kalp', cliff:80, edge:round(2, 40), zone:pools([{ ...at(65, 330), r:105 }, { ...at(245, 330), r:115 }, { ...at(0, 880), r:120 }, { ...at(180, 880), r:125 }, { ...at(60, 1270), r:100 }, { ...at(300, 1270), r:95 }], 18),
    walls:[...[20, 110, 200, 290].flatMap(a => [0, 1, 2, 3, 4, 5].map(i => ({ ...at(a + i * 9.5, 600), r:56 }))), ...[0, 72, 144, 216, 288].flatMap(a => [0, 1, 2, 3, 4].map(i => ({ ...at(a + 12 + i * 5.6, 1090), r:58 })))],
    gates:[at(0, 1290), at(180, 1290), at(90, 1290), at(270, 1290)], marks:[{ x:0, y:0 }, at(45, 850), at(135, 850), at(225, 850), at(315, 850)],
    sleep:['#291f3c', '#47376a', '#8f7bc0'], stone:['#1d1629', '#cdbce4'], sky:['#05050d', '#0f4c58'], rock:['#130f20', '#43345f'] },
  { id:'bulut', name:'Hapşırık Adaları', rule:'Hapşırık rüzgârı seni adadan adaya uçurur. Boşlukta ışık kaybedersin.', mark:'Gök feneri', cliff:170, abyss:true, zone:pools([{ x:-250, y:190, r:150 }, { x:270, y:-210, r:130 }, ...[1, 3, 5].map(i => ({ x:ISLES[i].x * 1.02, y:ISLES[i].y * 1.02, r:170 }))], 20),
    edge(x, y){ let e = -1e9; for (const i of ISLES) e = Math.max(e, i.r - Math.hypot(x - i.x, y - i.y) + wobble(Math.atan2(y - i.y, x - i.x), i.r, 9)); for (const k of [1, 3, 5]) e = Math.max(e, 62 - seg(x, y, ISLES[k])); return e; },
    flow(x, y){ const d = Math.hypot(x, y) || 1; if (Math.abs(d - 1080) > 105 || MAPS[3].edge(x, y) > 10) return null; return [-y / d * 230 - x / d * (d - 1080) * .8, x / d * 230 - y / d * (d - 1080) * .8]; },
    marks:[{ x:0, y:0 }, ...[1, 2, 3, 4, 5, 6].filter(i => i % 2 === 0).map(i => ({ x:ISLES[i].x, y:ISLES[i].y }))],
    sleep:['#7f86b8', '#a9b0da', '#eceefc'], stone:['#6b5876', '#fff8ee'], sky:['#5b4696', '#f0a9c6'], rock:['#6f6aa8', '#d9c3d8'] },
  { id:'sehir', name:'Mikropolis', rule:'Caddelerde %30 daha hızlısın. Kuleler ise yolunu keser.', mark:'Enerji kulesi', cliff:70, edge:(x, y) => Math.min(1400 - hex(x, y), 1505 - Math.hypot(x, y)), // the corners are rounded: the ground picture ends at 1570
    road(x, y){ const h = hex(x, y); if (Math.abs(h - 480) < 42 || Math.abs(h - 960) < 42) return true; if (h < 150) return true; const a = ((Math.atan2(y, x) * 180 / Math.PI + 360) % 60) - 30; return Math.abs(Math.sin(a * Math.PI / 180) * Math.hypot(x, y)) < 42; },
    zone:pools([30, 90, 150, 210, 270, 330].map((a, i) => ({ ...at(a, i % 2 ? 700 : 720), r:i % 2 ? 118 : 130 })), 6), // parks between the avenues
    walls:[0, 60, 120, 180, 240, 300].flatMap(a => [{ ...at(a - 13, 735), r:62 }, { ...at(a + 13, 735), r:62 }, { ...at(a, 300), r:44 }, { ...at(a - 16, 1215), r:66 }, { ...at(a, 1190), r:70 }, { ...at(a + 16, 1215), r:66 }]),
    marks:[{ x:0, y:0 }, at(30, 1108), at(150, 1108), at(270, 1108)],
    sleep:['#1a2c40', '#30495f', '#7698ad'], stone:['#1a2740', '#d5e6f2'], sky:['#041322', '#125068'], rock:['#0a1a2a', '#3c5a70'] },
  { id:'volkan', name:'Humma Volkanı', rule:'Bacaya bas, lavın üstünden uç. Lavda ise ışık kaybedersin.', mark:'Ateş ocağı', cliff:130, edge:round(3, 34), lava:true, zone:LAVA,
    vents:[0, 60, 120, 180, 240, 300].map((a, i) => at(a + 12, i % 2 ? 900 : 560)), marks:[{ x:0, y:0 }, at(38, 1130), at(158, 1130), at(278, 1130)],
    sleep:['#33222e', '#564049', '#a5868a'], stone:['#211318', '#efcfae'], sky:['#1b0711', '#7c2c22'], rock:['#1d0d13', '#693431'] },
  { id:'buz', name:'Donmuş Numune', rule:'Buz göllerinde hızla kayarsın ama dönmek zordur.', mark:'Donmuş çekirdek', cliff:140, edge:round(5, 44), ice:true, zone:pools([{ ...at(30, 450), r:170 }, { ...at(150, 450), r:180 }, { ...at(270, 450), r:165 }, { ...at(90, 1010), r:215 }, { ...at(210, 1010), r:205 }, { ...at(330, 1010), r:220 }], 20),
    walls:[0, 120, 240].flatMap(a => [{ ...at(a + 26, 740), r:50 }, { ...at(a + 34, 742), r:58 }, { ...at(a - 27, 720), r:52 }, { ...at(a + 6, 1230), r:56 }]), marks:[{ x:0, y:0 }, at(0, 830), at(120, 830), at(240, 830)],
    sleep:['#44607f', '#7793b0', '#c9dcea'], stone:['#28445f', '#f3faff'], sky:['#0d2b4c', '#77b8da'], rock:['#2c577f', '#aad6ec'] },
  { id:'kuf', name:'Küf Ormanı', rule:'Spor sisine giren sürü görünmez olur. Pusu kur ya da kaç.', mark:'Koca mantar', cliff:110, edge:round(6, 34), mist:true, zone:fogs([...[60, 180, 300].map(a => ({ ...at(a, 440), r:150 })), ...[0, 60, 120, 180, 240, 300].map((a, i) => ({ ...at(a + 8, i % 2 ? 1080 : 940), r:i % 2 ? 170 : 150 }))]),
    marks:[{ x:0, y:0 }, at(30, 780), at(120, 780), at(210, 780), at(300, 780)],
    sleep:['#27302f', '#48574f', '#95a893'], stone:['#251f1d', '#e2d6b6'], sky:['#0b1613', '#3f6150'], rock:['#131c19', '#4a5a4b'] },
  { id:'seker', name:'Şeker Kolonisi', rule:'Küp şekerlere çarp, içlerinden ışık saçılsın. Şurup yavaşlatır.', mark:'Şeker kulesi', cliff:120, edge:(x, y) => R - 66 - Math.hypot(x, y) + 34 * Math.abs(Math.sin(Math.atan2(y, x) * 7)), syrup:true, zone:(x, y) => { const d = Math.hypot(x, y), a = Math.atan2(y, x); return Math.max(58 + 14 * Math.sin(a * 7) - Math.abs(d - 690 - 70 * Math.sin(a * 3)), pools.dabs(x, y)); },
    piles:[...[0, 72, 144, 216, 288].map(a => at(a + 20, 400)), ...[0, 51, 103, 154, 206, 257, 309].map(a => at(a, 1060))], marks:[{ x:0, y:0 }, at(60, 1240), at(180, 1240), at(300, 1240)],
    sleep:['#86607c', '#b890a8', '#f0d6dd'], stone:['#6a3d53', '#fff5e8'], sky:['#f08fb2', '#ffd3a6'], rock:['#8f5238', '#e6ae78'] },
  { id:'nabiz', name:'Nabız Nehri', rule:'Damarlar seni taşır. Her on saniyede akış yön değiştirir.', mark:'Kalp pompası', cliff:90, edge:round(7, 30), pulse:true,
    flow(x, y, t){ const d = Math.hypot(x, y) || 1, a = Math.atan2(y, x), beat = t === undefined ? 1 : BEAT(t); let fx = 0, fy = 0; const ring = Math.exp(-(((d - 800 - 40 * Math.sin(a * 3)) / 72) ** 2)); fx -= y / d * ring * 210; fy += x / d * ring * 210;
      for (const k of [0, 1, 2]){ const q = a - (k * 120 + 30) * Math.PI / 180 - .16 * Math.sin(d * .006 + k), w = Math.sin(q) * d; if (Math.cos(q) < 0 || d < 250 || d > 1290) continue; const f = Math.exp(-((w / 58) ** 2)) * 210 * (1 - ring) * clamp((d - 250) / 70, 0, 1) * clamp((1290 - d) / 70, 0, 1); fx += x / d * f; fy += y / d * f; } const l = Math.hypot(fx, fy); return l < 14 ? null : [fx * beat, fy * beat]; },
    zone:pools([{ ...at(90, 420), r:105 }, { ...at(210, 430), r:115 }, { ...at(330, 420), r:110 }, { ...at(0, 1130), r:120 }, { ...at(120, 1130), r:110 }, { ...at(240, 1130), r:125 }], 14), marks:[{ x:0, y:0 }, at(90, 1050), at(210, 1050), at(330, 1050)],
    sleep:['#3d2539', '#6b4a62', '#b898a8'], stone:['#331523', '#ffdcd2'], sky:['#250614', '#8a213b'], rock:['#350d1d', '#913548'] }
];

/* ---------- what a character is good at: four qualities of 1 to 5 points. The points of every character add up to the same number, so nobody starts stronger, only different.
   per: what one point above or below the middle (MID) changes. The sizes are measured with rounds between rivals, so that a point is worth about the same in each of the four ---------- */
const OZ = [
  { id:'hiz', name:'Hız', text:'Ne kadar hızlı uçar', per:.03 },
  { id:'yayilim', name:'Yayılım', text:'Boyası ne kadar geniş yayılır', per:.05 },
  { id:'miknatis', name:'Mıknatıs', text:'Işığı ne kadar uzaktan çeker', per:.25 },
  { id:'direnc', name:'Direnç', text:'Işığını ne kadar iyi korur', per:.25 }
], MID = 3, POINTS = 12;

/* ---------- characters: the babies follow in a shape that tells the power, and each has one power. `pic` is the picture in resim/, ids are the ones the rules use.
   tarif: how many of each of the five substances (MADDE) it takes to make one in the laboratory; gem: the eight that are only sold in the shop ---------- */
const SPIRITS = [
  { id:'kirlangic', pic:'fisek', name:'Fişek', power:'Kuyruklu yıldız', cd:11, oz:[4, 3, 2, 3], text:'İleri atılırken rakip sürülerden ışık kapar.', trait:'Hızlandıkça daha geniş bir iz bırakır.', bend:.12, tarif:[2, 1, 2, 3, 1] },
  { id:'balina', pic:'sipir', name:'Şıpır', power:'Işık dalgası', cd:13, oz:[2, 5, 3, 2], text:'Işık dalgasıyla rakipleri geriye savurur.', trait:'Geçtiği yeri daha geniş bir alanda boyar.', bend:.1, tarif:[1, 2, 1, 2, 3] },
  { id:'baykus', pic:'puf', name:'Puf', power:'Görünmezlik', cd:14, oz:[4, 2, 4, 2], text:'Görünmez olur ve geride sahte bir sürü bırakır.', trait:'Işıkları daha hızlı toplar.', bend:.1, tarif:[3, 1, 1, 2, 1] },
  { id:'kaplumbaga', pic:'lumen', name:'Lümen', power:'Fener', cd:12, oz:[2, 4, 2, 4], text:'8 ışıkla bir fener kurup rakipleri yavaşlatır.', trait:'Fener zemini boyar ve rakiplerden ışık çalar.', bend:.06, tarif:[1, 3, 1, 1, 3] },
  { id:'deniz', pic:'cekcek', name:'Çekçek', power:'Çekim', cd:12, oz:[2, 2, 5, 3], text:'Yakındaki ışıkları ve zayıf sürüleri kendine çeker.', trait:'Işıkları daha uzaktan toplar.', bend:.16, tarif:[2, 2, 4, 1, 2] },
  { id:'ejder', pic:'kivil', name:'Kıvıl', power:'Çember', cd:9, oz:[3, 3, 3, 3], text:'Çember kapanınca içindekiler sürüsüne katılır.', trait:'Gücü daha çabuk dolar.', bend:.3, tarif:[2, 2, 2, 3, 4] },
  // the eight of the shop, for gems only. They are as strong as the others, not stronger
  { id:'ayaz', pic:'ayaz', name:'Ayaz', power:'Buz nefesi', cd:10, oz:[2, 3, 3, 4], text:'Çevresindeki rakipleri kısa süre dondurur.', trait:'Boyadığı yer rakipleri biraz yavaşlatır.', bend:.1, gem:500 },
  { id:'diken', pic:'diken', name:'Diken', power:'Diken zırhı', cd:9, oz:[2, 2, 3, 5], text:'Üç saniye boyunca ona dokunan ışık kaybeder.', trait:'Rakipler ondan daha zor ışık alır.', bend:.08, gem:800 },
  { id:'pitir', pic:'pitir', name:'Pıtır', power:'Spor yağmuru', cd:12, oz:[3, 4, 4, 1], text:'Uzağa spor atar, düştükleri yerde ışık açar.', trait:'Boyadığı yerler ona ışık doğurur.', bend:.12, gem:1200 },
  { id:'volt', pic:'volt', name:'Volt', power:'Zincir şimşek', cd:10, oz:[5, 2, 3, 2], text:'Yakındaki üç rakipten şimşekle ışık çeker.', trait:'Herkesten biraz daha hızlı uçar.', bend:.2, gem:1800 },
  { id:'zipir', pic:'zipir', name:'Zıpır', power:'Büyük sıçrayış', cd:13, oz:[5, 3, 2, 2], text:'Engellerin ve rakiplerin üstünden atlar, indiği yeri boyar.', trait:'Anıtları daha çabuk uyandırır.', bend:.1, gem:2500 },
  { id:'leke', pic:'leke', name:'Leke', power:'Boya topu', cd:11, oz:[3, 5, 1, 3], text:'İleri koca bir boya topu yuvarlar, geçtiği yol rakip boyasının üstünü de örter.', trait:'Boyadığı yer rakiplerce daha zor değiştirilir.', bend:.1, gem:3000 },
  { id:'tikir', pic:'tikir', name:'Tıkır', power:'Geri sarma', cd:11, oz:[3, 2, 3, 4], text:'Zamanı geri sarar: 4 saniye önceki yerine döner, kaybettiği ışığı geri alır.', trait:'Turun son 30 saniyesinde biraz daha hızlı uçar.', bend:.1, gem:3500 },
  { id:'faj', pic:'faj', name:'Faj', power:'Ele geçirme', cd:10, oz:[2, 3, 4, 3], text:'En yakındaki rakip bölgeye tutunur, orayı kendi rengine çevirir.', trait:'Rakip boyasının üstünde biraz daha hızlı uçar.', bend:.1, gem:4000 }
];
// what the newer powers measure: how long a leap and a rewind take and how fast a leap is, how fast a ball of paint rolls and how long at most, how long the phage holds on. ballAt: where a ball is at a time; the server, the phone and the drawing all ask here
const GUCU = { zip:.72, zipV:720, rew:.6, gecmis:4, top:480, topSure:1.15, tut:1.2 }, DUELLO_N = 10, ballAt = (b, time) => { const d = (Math.min(time, b.until) - b.t) * GUCU.top; return [b.x + b.hx * d, b.y + b.hy * d]; }; // DUELLO_N: in a duel the rivals come from the first ten characters. The world of a code must never change, and codes were sent before there were more

/* ---------- evolutions: chosen during the round, one of three each time ---------- */
const STEPS = [16, 44, 84, 136, 200, 280, 380, 520, 700, 920, 1180]; // lights won in total before each choice; the last four are only reached in rounds of ten and fifteen minutes
const EVOS = [
  { id:'kanat', name:'Hafif kanat', text:'%10 daha hızlı uç', max:3 }, { id:'iz', name:'Geniş iz', text:'%15 daha geniş boya', max:3 },
  { id:'saf', name:'Sıkı saf', text:'Toplanınca daha da güçlen', max:3 }, { id:'cagri', name:'Çağrı', text:'Işıkları daha uzaktan çek', max:3 },
  { id:'yurt', name:'Yurt', text:'Kendi renginde %15 hızlan', max:2 }, { id:'bereket', name:'Bereket', text:'Toprağın sana ışık doğurur', max:3 },
  { id:'kapma', name:'Kapma', text:'Rakipten daha hızlı ışık al', max:2 }, { id:'taze', name:'Taze güç', text:'Gücün %20 çabuk dolsun', max:3 },
  { id:'uclu', name:'Üçe bölün', text:'Böl iki parça birden fırlatır', max:1 }, { id:'batak', name:'Ağır toprak', text:'Toprağın rakipleri yavaşlatır', max:2 },
  { id:'uyandiran', name:'Uyandıran', text:'Anıtları 2 kat hızlı uyandır', max:1 }, { id:'son', name:'Son ışık', text:'Yutulurken bir kez kaçıp kurtul', max:1 }
];


// the second ground of each world on the small map and on the picture at the end
const SPOTS = { cayir:'#4fb4cf', deniz:'#ecd9a4', magara:'#5fe0ff', bulut:'#ff9fc4', sehir:'#58d3a2', volkan:'#ff7a26', buz:'#d9f4ff', kuf:'#e3f0c8', seker:'#ffae3b', nabiz:'#ffb3c4' };

/* ---------- the made-up name: a word, a word and a number. In the ranking everybody has one; in live rounds only who has written no name of their own ---------- */
const TAKMA = ['Neşeli Uykucu Çevik Minik Tombul Cesur Parlak Sakar Afacan Hızlı Tatlı Çılgın Usta Şirin Gizli Kıpır Şen Mor Cici Mavi Yeşil Pembe Zıpır Kocaman', 'Kabuk Damla Köpük Jöle Puding Lokum Boncuk Fındık Mantar Balon Yosun Bulut Limon Pamuk Benek Sakız Nohut Fıstık Kekik Roka Bidon Düğme Çorap Şeker'].map(t => t.split(' '));
// the name somebody has written, as others may see it in a live round (the phone and the server ask the same): letters, digits and a few signs, twelve at most. Empty when it is an insult, an address or a telephone number; then the made-up name stands there
const KABA = 'orospu orosbu siktir sikis sikey sikim sikem amcik aminak aminag aminog yarrak yarak pezevenk kahpe gavat ibne kaltak surtuk gotver gotlek tecavuz fuck nigger nigga bitch porn penis vajina vagina whore pussy asshole faggot hitler germgang'.split(' '), KISA = 'sik got pic pust amk aq mk seks sex cunt slut dick rape nazi kike admin moderator yonetici'.split(' ');
const adim = ad => { const t = String(ad ?? '').normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12).trim(); if (!/[\p{L}\p{N}]/u.test(t)) return '';
  const low = t.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/\p{M}/gu, ''), plain = low.replace(/[013457]/g, d => 'oieast'['013457'.indexOf(d)]).replace(/(.)\1{2,}/g, '$1'), word = plain.replace(/[^a-z]/g, '').replace(/isik/g, '');
  return t.replace(/\D/g, '').length > 5 || /www|\.(com|net|org|tr)\b/.test(low) || KABA.some(w => word.includes(w)) || plain.split(/[^a-z]+/).some(w => KISA.includes(w)) || KISA.includes(word) ? '' : t; };
const takma = t => { const [a, b, n] = Array.isArray(t) ? t : []; return TAKMA[0][a] && TAKMA[1][b] && n >= 10 && n < 100 && n % 1 === 0 ? `${TAKMA[0][a]} ${TAKMA[1][b]} ${n}` : ''; }, takmaSec = () => [Math.random() * TAKMA[0].length | 0, Math.random() * TAKMA[1].length | 0, 10 + (Math.random() * 90 | 0)];

/* ---------- modes: alone against seven, three against three, survival, or alone in the dark, which stands under the first one (ust). A round runs for a time, or until somebody owns a share of the world; survival knows only the time, and ends earlier when one swarm is left ---------- */
const MODES = [{ id:'tek', name:'Uyanış Turu', text:'Sekiz sürü, herkes kendi başına.', goals:[15, 20, 25] }, { id:'uclu', name:'3v3', text:'İki takım, üçer sürü. Toprağınız ortak.', goals:[45, 50, 60] }, { id:'kal', name:'Hayatta Kal', text:'Yutulan oyundan çıkar, harita her dakika küçülür.', goals:[] }, { id:'kara', ust:0, name:'Karanlık Mod', text:'Yalnız fenerinin aydınlattığı yeri görürsün.', goals:[15, 20, 25] }], TIMES = [180, 300, 600, 900];
// survival: every so many seconds the world shrinks to this part of its size, all round and in its own shape; how long that takes, and how long before it is announced. koru: at the start nobody can be swallowed for so many seconds
const KAL = { her:60, oran:.9, sure:8, haber:10, koru:15 };
// the dark: how far every lantern shines, the same for everybody and all round long; once in every minute (her), the first time at ilk, a signal flare lies somewhere for kal seconds; the light of a flare that was fired lasts isik seconds, for the one who fired it
const KARA = { fener:270, her:60, ilk:15, kal:50, isik:5 };
const LOOT = { chance:.35, when:[30, 130], stay:30, worth:5 }; // the rare gem, one at most in every three minutes of a round: how often there is one, when it appears, how long it lies there, what it is worth

/* ---------- what lasts from round to round (ilerleme.js keeps it) ---------- */
const PURSE = 100, GEMS = [20, 16, 13, 10, 8, 6, 5, 4]; // iksir (gem) at the very start, and for the place in a round
const CUPS = [30, 20, 12, 6, 0, -4, -8, -12];              // cups for the place; nobody falls out of a rank once reached
const SIDES = { gem:[15, 7], cup:[20, -8] };               // the same for the winning and the losing side of three against three
// rank, cups it takes, gems for reaching it, how skilful the rivals are (0 to 1). Everyone still starts a round with the same strength
const RANKS = [['Zerre', 0, 0, .2], ['Küme', 100, 50, .4], ['Koloni', 300, 100, .6], ['Salgın', 700, 200, .8], ['Efsane', 1400, 400, 1]], EVEN = .6; // EVEN: rivals in duels and events
// the road of the ranks: three steps in every rank, one for the legend. A step can be lost again, a rank only when a season ends. r: the rank, adim: the step, kupa: where it lies, gem and madde: what it brings the first time it is reached in a season
const ARA = [[30, 10, 60, 1], [165, 20, 230, 1], [420, 40, 560, 2], [930, 80, 1160, 2]], YOL = RANKS.flatMap(([, from, gem], r) => [{ r, adim:0, kupa:from, gem, madde:r && r + 1 }, ...(ARA[r] ? [{ r, adim:1, kupa:ARA[r][0], gem:ARA[r][1], madde:0 }, { r, adim:2, kupa:ARA[r][2], gem:0, madde:ARA[r][3] }] : [])]);
const ACAR = [0, 0, 0, 1, 1, 2, 2, 3, 3, 4]; // the rank that wakes a world, in the order of MAPS. A world once awake stays awake
const YILDIZ = { kupa:200, gem:25 }; // beyond the legend: a star for every so many cups, without end. A star is never lost again within its season, and pays its gems when the season ends
const SEZON = [25, 50, 100, 150, 250], AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']; // a season is a month: gems for the rank it ends with, then everybody goes on one rank lower
const HAFTA = [[50, 30], [150, 30], [300, 90]];            // the goals of a week: cups collected since Monday (they only add up), and the iksir of each
const ESKI = [300, 200, 120, 60, 60, 30, 30, 30, 30];       // what a place in the old table of the week was worth: only for a week that ended before there were goals
const AYLIK = [500, 400, 300], AYLIK_SON = 50, aylik = yer => yer < 1 || yer > AYLIK_SON ? 0 : AYLIK[yer - 1] || (yer <= 10 ? 200 : 100); // and among the real players of a month (ay.js)
// the laboratory. Five substances: the short name of the game and what it is in a real virus. renk: deep, main, light. art: the picture in a box of 40 (path, fill, line, width; the numbers are the colours of maddeTone in sanat.js)
const MADDE = [
  { id:'sarmal', name:'Sarmal', what:'Genetik çekirdek', renk:['#c22a72', '#ff6aa8', '#ffc4dc'],
    art:[['M17.38 6.2L29.53 9.68M26.73 19.46L14.58 15.98M25.42 24.02L13.27 20.54M10.47 30.32L22.62 33.8', , 0, 5], ['M17.38 6.2L29.53 9.68M26.73 19.46L14.58 15.98M25.42 24.02L13.27 20.54M10.47 30.32L22.62 33.8', , 2, 2.2], ['M17.19 3.67C16.85 4.87 17.25 6.28 18.19 7.84C19.13 9.4 20.59 11.11 22.06 12.83C23.53 14.54 24.98 16.25 25.92 17.82C26.86 19.38 27.26 20.79 26.92 21.98', , 0, 7.6], ['M17.19 3.67C16.85 4.87 17.25 6.28 18.19 7.84C19.13 9.4 20.59 11.11 22.06 12.83C23.53 14.54 24.98 16.25 25.92 17.82C26.86 19.38 27.26 20.79 26.92 21.98', , 8, 3.8], ['M13.08 18.02C12.74 19.21 13.14 20.62 14.08 22.18C15.02 23.75 16.47 25.46 17.94 27.17C19.41 28.89 20.87 30.6 21.81 32.16C22.75 33.72 23.15 35.13 22.81 36.33', , 0, 7.6], ['M13.08 18.02C12.74 19.21 13.14 20.62 14.08 22.18C15.02 23.75 16.47 25.46 17.94 27.17C19.41 28.89 20.87 30.6 21.81 32.16C22.75 33.72 23.15 35.13 22.81 36.33', , 5, 3.8], ['M31.03 7.64C30.69 8.84 29.6 9.82 27.98 10.64C26.35 11.47 24.21 12.15 22.06 12.83C19.9 13.5 17.76 14.18 16.13 15.01C14.51 15.84 13.42 16.82 13.08 18.02', , 0, 7.6], ['M31.03 7.64C30.69 8.84 29.6 9.82 27.98 10.64C26.35 11.47 24.21 12.15 22.06 12.83C19.9 13.5 17.76 14.18 16.13 15.01C14.51 15.84 13.42 16.82 13.08 18.02', , 5, 3.8], ['M26.92 21.98C26.58 23.18 25.49 24.16 23.87 24.99C22.24 25.82 20.1 26.5 17.94 27.17C15.79 27.85 13.65 28.53 12.02 29.36C10.4 30.18 9.31 31.16 8.97 32.36', , 0, 7.6], ['M26.92 21.98C26.58 23.18 25.49 24.16 23.87 24.99C22.24 25.82 20.1 26.5 17.94 27.17C15.79 27.85 13.65 28.53 12.02 29.36C10.4 30.18 9.31 31.16 8.97 32.36', , 8, 3.8], ['M13.08 18.02v.01', , 5, 3.8], ['M26.92 21.98v.01', , 8, 3.8], ['M30.49 8.72C29.79 9.67 28.51 10.46 26.9 11.15', , 4, 1.3], ['M26.22 23.27C25.55 24.06 24.47 24.74 23.12 25.34', , 2, 1.1]] },
  { id:'kabuk', name:'Kabuk', what:'Protein kılıfı', renk:['#1277b4', '#44bdf6', '#c3ecff'],
    art:[['M20 3.6L34.2 11.8L34.2 28.2L20 36.4L5.8 28.2L5.8 11.8z', 1, 0, 5.6], ['M20 3.6L34.2 11.8L34.2 28.2L20 36.4L5.8 28.2L5.8 11.8z', 1], ['M20 3.6L5.8 11.8L20 10.6z', 12], ['M20 3.6L34.2 11.8L20 10.6z', 11], ['M5.8 11.8L20 10.6L11.86 24.7z', 11], ['M5.8 11.8L5.8 28.2L11.86 24.7z', 1], ['M34.2 11.8L20 10.6L28.14 24.7z', 1], ['M34.2 11.8L34.2 28.2L28.14 24.7z', 13], ['M20 10.6L28.14 24.7L11.86 24.7z', 12], ['M5.8 28.2L11.86 24.7L20 36.4z', 13], ['M11.86 24.7L28.14 24.7L20 36.4z', 13], ['M34.2 28.2L28.14 24.7L20 36.4z', 3], ['M20 3.6L20 10.6M34.2 11.8L20 10.6M5.8 11.8L20 10.6M34.2 11.8L28.14 24.7M34.2 28.2L28.14 24.7M20 36.4L28.14 24.7M20 36.4L11.86 24.7M5.8 28.2L11.86 24.7M5.8 11.8L11.86 24.7M20 10.6L28.14 24.7L11.86 24.7z', , 6, 1.3], ['M7.8 13.7L18.3 7.6', , 4, 1.7]] },
  { id:'kanca', name:'Kanca', what:'Yüzey dikenleri', renk:['#c7560b', '#ff9a33', '#ffe0b3'],
    art:[['M15.9 15.5V25A7.3 7.3 0 0 0 30.3 26.6', , 0, 10.6], ['M24.6 24.4L30.9 14.9 35.6 25.4z', , 0, 6], ['M20.6 8a4.7 4.7 0 1 1-9.4 0 4.7 4.7 0 0 1 9.4 0z', , 0, 7.2], ['M20.6 8a4.7 4.7 0 1 1-9.4 0 4.7 4.7 0 0 1 9.4 0z', , 5, 2.9], ['M24.6 24.4L30.9 14.9 35.6 25.4z', 5, 5, 1.6], ['M15.9 15.5V25A7.3 7.3 0 0 0 30.3 26.6', , 5, 6.2], ['M11.6 15.2h8.6', , 0, 6.2], ['M11.6 15.2h8.6', , 2, 2.6], ['M14.3 20v5c0 1.9.6 3.4 1.7 4.6', , 4, 1.5]] },
  { id:'hapsu', name:'Hapşu', what:'Bulaşma vektörü', renk:['#0f8a5c', '#3ad695', '#c5f8e0'],
    art:[['M9.8 26a7.6 7.6 0 0 1-1.2-15A10.2 10.2 0 0 1 27.6 8a8.6 8.6 0 0 1 3.6 16.2A7 7 0 0 1 28 26z', 5], ['M9.6 24.2c-2.6-.2-4.7-1.7-5.7-3.9 3.6 1.7 8.3 2.1 13.3 1.7 8.3-.6 14.7-3.2 17.9-8.3.5 4.5-2.6 9.2-7.4 10.5z', 14], ['M9.8 26a7.6 7.6 0 0 1-1.2-15A10.2 10.2 0 0 1 27.6 8a8.6 8.6 0 0 1 3.6 16.2A7 7 0 0 1 28 26z', , 0, 2.6], ['M12.7 14.4l3.8 1.9-3.8 1.9M25.3 14.4l-3.8 1.9 3.8 1.9', , 0, 2], ['M7.3 14.8c.6-1.3 1.6-2.1 3-2.3M14.5 7.2c1.3-1.4 2.9-2.1 4.8-2.1', , 4, 1.7], ['M10.5 28.6c1.88 2.38 2.5 3.63 2.5 5a2.5 2.5 0 0 1-5 0c0-1.38 0.63-2.63 2.5-5zM19.8 29.5c2.17 2.75 2.9 4.21 2.9 5.8a2.9 2.9 0 0 1-5.8 0c0-1.59 0.72-3.04 2.9-5.8zM29 28.6c1.88 2.38 2.5 3.63 2.5 5a2.5 2.5 0 0 1-5 0c0-1.38 0.63-2.63 2.5-5z', 7, 0, 2]] },
  { id:'fokur', name:'Fokur', what:'Enzim', renk:['#c08a00', '#ffd23a', '#fff1b8'],
    art:[['M28.3 25a11.3 11.3 0 1 1-22.6 0 11.3 11.3 0 0 1 22.6 0z', 5], ['M27.4 20.5C31 28 25 36.3 17 36.3c-4.5 0-8-2-10-5.7 9.8 3.8 18 .4 20.4-10.1z', 14], ['M28.3 25a11.3 11.3 0 1 1-22.6 0 11.3 11.3 0 0 1 22.6 0z', , 0, 2.7], ['M23.3 30a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0zM16.6 31.4a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0z', 2], ['M36.5 14.4a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z', 5, 0, 2.5], ['M23.2 6.9a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 0 1 7.4 0z', 7, 0, 2.3], ['M37.5 29.8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z', 7, 0, 2], ['M10.1 22.6c.9-2.4 2.5-4 4.8-4.7', , 4, 2.4], ['M9.6 26.6v.01M28.5 13.2c.5-1.1 1.2-1.7 2.2-1.9M18.2 6c.3-.5.7-.8 1.2-.9', , 4, 1.7]] }
], ILK = [0, 1], HEDIYE = [2, 2, 2, 2, 2]; // ILK: the two germs a new player chooses from; HEDIYE: the substances everyone finds in the laboratory on the first visit
// how a germ of yours grows up: ten steps, the first one it is born with. tarif: how many of each substance a step takes, gen: the substance it is known for. soz: what one sees then. Every step brings something to look at and nothing that helps in a round:
// renk, halka, iz and tac say how far that part has come (1 or 2), dans is the dance after a won round
const YAS = [
  { name:'Doğdu', soz:'Yolun başı.' }, { name:'Gece rengi', soz:'Gecenin rengine bürünür.', gen:0, tarif:[1, 0, 0, 0, 1], renk:1 }, { name:'Işık halkası', soz:'Çevresinde ışıktan bir halka döner.', gen:1, tarif:[0, 2, 0, 0, 1], halka:1 }, { name:'Yıldız izi', soz:'Geçtiği yerde yıldızlar bırakır.', gen:3, tarif:[0, 0, 0, 2, 1], iz:1 }, { name:'Altın taç', soz:'Başına altın bir taç takar.', gen:2, tarif:[0, 0, 2, 0, 1], tac:1 },
  { name:'Çimen rengi', soz:'Çimenin rengine bürünür.', gen:0, tarif:[3, 0, 0, 0, 1], renk:2 }, { name:'Çift halka', soz:'Çevresinde ikinci bir halka döner.', gen:1, tarif:[0, 3, 0, 0, 1], halka:2 }, { name:'Uzun yıldız izi', soz:'Bıraktığı yıldızlar daha uzun kalır.', gen:3, tarif:[0, 0, 0, 3, 1], iz:2 }, { name:'Elmas taç', soz:'Tacı elmasa dönüşür.', gen:2, tarif:[0, 0, 4, 0, 1], tac:2 }, { name:'Kazanma dansı', soz:'İyi biten turun sonunda dans eder.', gen:4, tarif:[1, 1, 1, 1, 2], dans:1 }
];
const UPS = [2, 4]; // what the five upgrades cost that came before the ten steps; only for old saves, which get their Fokur back
const BULUNUR = { chance:.4, when:[35, 100], stay:30, olay:[3, 2, 2, 1, 1, 1, 1, 1] }; // how often a substance lies in a round, when and for how long; olay: how many an event brings for the place
const CAN = { top:5, ms:15 * 6e4, reklam:10, geri:3 }; // lives: how many can be saved up, how long one takes to come back, how many a day an ad may bring; geri: down to this place in a round the life comes back, and for the winners of three against three
const SKINS = ['Kendi rengi', 'Gece', 'Çimen'];
// the other shelves of the shop. A pattern lies on everything you paint, whichever germ you play (desen.js, cizim.js); iz: what it leaves behind the swarm. The ones without a price belong to the months of the season card (AYDESEN: which one to January, February and so on). BENEK: the three kinds of the first one; whoever has it may wear any of them (no: its drawing in desen.js, far above the numbers of the patterns). GRAM: what one piece of a substance costs
const DESENLER = [{ name:'Puantiye', gem:400 }, { name:'Yıldız tozu', iz:'yıldızlar', gem:600 }, { name:'Kabarcık', iz:'baloncuklar', gem:600 }, { name:'Zebra', iz:'dalgalar', gem:900 }, { name:'Petek', iz:'petekler' }, { name:'Kar kristali', iz:'kar taneleri' }, { name:'Kalp atışı', iz:'kalpler' }, { name:'Filiz', iz:'filizler' }, { name:'Çisenti', iz:'damlalar' }, { name:'Papatya', iz:'papatyalar' }, { name:'Güneş', iz:'güneşler' }, { name:'Karpuz dilimi', iz:'karpuz dilimleri' }, { name:'Zikzak', iz:'zikzaklar' }, { name:'Yaprak', iz:'yapraklar' }, { name:'Basil', iz:'basiller' }, { name:'Işık zinciri', iz:'ışıklar' }], BENEK = [{ name:'Damla', no:1, iz:'damlalar' }, { name:'Canlı', no:101, iz:'halkalar' }, { name:'Mikrop', no:102, iz:'minik mikroplar' }], AYDESEN = [6, 7, 8, 9, 10, 11, 12, 5, 13, 14, 15, 16], GRAM = 60;
/* for money. Nothing here helps in a round, and nothing here is won by luck. What a thing costs says the store of the phone, in the player's own money (kasa.js); FIYAT are only the samples that stand in its place in this trial, where nothing is paid and nothing is sold.
   PAKET: iksir in bottles, the small one holds ILKKAT times as much when it is the very first. UZUN: hours without counting lives, the first one for iksir. PREMIUM: days, and the hours of the present that every new player gets once, one half this long and the other half that long.
   BASLA: the pack for the beginning, once: a germ of the shop, a pattern and hours without counting lives. KART: in the last days of a month the season card is not sold, its road could not be walked any more */
const PAKET = [{ id:'sise1', iksir:500 }, { id:'sise2', iksir:1500 }, { id:'sise3', iksir:4000 }], ILKKAT = 2, UZUN = [{ id:'can1', saat:1, gem:100 }, { id:'can24', saat:24 }, { id:'can168', saat:168 }], PREMIUM = { gun:30, hediye:[24, 72] }, BASLA = { spirit:7, desen:2, saat:24 }, KART = { dur:10 };
const FIYAT = { sise1:'0,99 $', sise2:'2,49 $', sise3:'4,99 $', can24:'0,99 $', can168:'1,99 $', baslangic:'1,99 $', premium:'2,99 $', kart:'2,99 $', reklamsiz:'4,99 $' };
const REKLAM = { ilk:3, her:2, sn:5 }; // the ad nobody asked for, after the end of a round: never in the first rounds of a player, then at most after every second one, and it can be closed after so many seconds
// the road of a season: thirty bonds of a helix, two finished tasks make one. sol: for everyone, sag: with the season card. A number is iksir, [k, n] is n pieces of the substance k, { renk } a colour for the germ you play with, { desen } a pattern, { ay } the pattern of this month, which no other season has;
// whoever has that already gets iksir in its place (YERINE)
const BAG = { son:30, is:2, sol:[20, [1, 1], 20, [0, 1], 20, [2, 1], 30, [4, 1], 40, [3, 2], 30, [1, 1], 30, [0, 1], 50, [2, 1], 30, [4, 1], 40, [3, 2], 40, [1, 1], 40, [0, 1], 60, [2, 1], 40, [4, 1], 50, 150],
  sag:[100, [0, 3], [3, 3], 100, { renk:1 }, 100, [1, 3], 150, { desen:3 }, 100, [2, 3], 100, [4, 3], 100, { renk:2 }, 100, [0, 3], 150, [3, 3], 100, [1, 3], 100, [2, 3], 100, 150, [4, 3], 100, [3, 3], 200, { ay:1 }] }, YERINE = { renk:100, desen:300 };
// one task of each row every day. best: counts the best single round instead of the sum; kinds: counts different ones
const TASKS = [
  [{ k:'tur', text:'3 tur bitir', n:3, gem:20 }, { k:'karakter', text:'2 farklı karakterle oyna', n:2, gem:20, kinds:true }, { k:'harita', text:'2 farklı haritada oyna', n:2, gem:20, kinds:true }],
  [{ k:'anit', text:'8 anıt uyandır', n:8, gem:25 }, { k:'evrim', text:'15 evrim seç', n:15, gem:25 }, { k:'isik', text:'800 ışık topla', n:800, gem:25 }],
  [{ k:'ilk3', text:'2 turda ilk üçe gir', n:2, gem:35 }, { k:'yut', text:'3 rakip sürüyü yut', n:3, gem:35 }, { k:'alan', text:'Tek turda %15 uyandır', n:15, gem:35, best:true }]
];
// events: a world with one rule changed, for twice the gems and for substances (madde: the one it is known for). A new one every Monday, and one with fixed days. The rules read rain, wake and start from the map
const EVENTS = [
  { id:'yagmur', madde:3, name:'Sağanak', map:{ ...MAPS[0], rain:11, rule:'Işık yağmuru üç kat sık yağar.' } },
  { id:'akinti', madde:2, name:'Deli Akıntı', map:{ ...MAPS[1], flow(x, y, t){ const f = MAPS[1].flow(x, y, t); return f && [f[0] * 1.8, f[1] * 1.8]; }, rule:'Akıntılar neredeyse iki kat hızlı.' } },
  { id:'kalp', madde:1, name:'Kristal Avı', map:{ ...MAPS[2], wake:2.5, rule:'Kristal kalpler çok daha çabuk uyanır.' } },
  { id:'dev', madde:0, name:'Dev Sürüler', map:{ ...MAPS[3], start:40, rule:'Herkes tura 40 ışıkla başlar.' } },
  { id:'seker', madde:4, name:'Şeker Yağması', map:{ ...MAPS[8], refill:9, rule:'Kırılan küp şekerler hemen yerine gelir.' } },
  { id:'carpinti', madde:2, name:'Çarpıntı', map:{ ...MAPS[9], flow(x, y, t){ const f = MAPS[9].flow(x, y, t); return f && [f[0] * 1.7, f[1] * 1.7]; }, rule:'Damarlar neredeyse iki kat hızlı akar.' } }
], NEWYEAR = { id:'yilbasi', madde:0, name:'Yılbaşı Işıkları', map:{ ...MAPS[4], rain:13, rule:'Mikropolis’e gökten ışık yağar.' }, from:[12, 24], to:[1, 3] };
