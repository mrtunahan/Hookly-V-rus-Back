// The game (arena, creatures, weapons, menus). Services (wallet, ads, purchases, backup, settings) come from app.js as window.App.
(() => {
'use strict';
/* ================= data ================= */
const MAPS = [
  { id:'sea', name:"Mercan Resifi", col:'#09baca', caps:["Ali Kaptan", "Kristof Kolomb", "Kaptan Martı", "Kara Sakal", "Kaptan Kanca"], boss:"Kraken", pack:'art/pack-sea.webp', ground:['#2b8a96','#20707c'], rock:['#ff9a8a','#a84a3a'], vein:'#fff3e0', pool:'vortex', strike:'💧', strikeCol:'#9ff0ff' },
  { id:'arcane', name:"Büyü Kulesi", col:'#ac6cf4', caps:["Çırak Nur", "Yıldızcı Bilge", "Baykuş Hoca", "Simyacı Zümrüt", "Kızıl Usta"], boss:"Gölge ejderi", pack:'art/pack-arcane.webp', ground:['#3b3054','#2a2140'], rock:['#c9a6ff','#4f3588'], vein:'#f3e6ff', pool:'void', strike:'⚡', strikeCol:'#d8b8ff' },
  { id:'space', name:"Halka Gezegeni", col:'#ed9567', caps:["Astronot Ece", "Kaptan Nova", "Robot R-7", "Uzaylı Zip", "Komutan Yıldız"], boss:"Kara delik", pack:'art/pack-space.webp', ground:['#1f2548','#151a35'], rock:['#9a9fb8','#3b3f55'], vein:'#7fd8ff', pool:'void', strike:'☄️', strikeCol:'#ffb36b' },
  { id:'dino', name:"Dinozor Vadisi", col:'#94c545', caps:["Kaşif Can", "Profesör Fosil", "Bekçi Mert", "Mağara Kızı Lal", "Dino Efe"], boss:"Dino Kral", pack:'art/pack-dino.webp', ground:['#5f8c3e','#4a722f'], rock:['#c4ad84','#6b5a3f'], vein:'#efe2b0', pool:'tar', strike:'🪨', strikeCol:'#c9b48a' },
  { id:'candy', name:"Şeker Krallığı", col:'#ff8ab6', caps:["Aşçı Pelin", "Şekerci Dede", "Lolipop Leo", "Prenses Lale", "Usta Kakao"], boss:"Şeker Kral", pack:'art/pack-candy.webp', ground:['#c9849a','#ad667e'], rock:['#ffffff','#ff9ec4'], vein:'#ff4fa8', pool:'syrup', strike:'🍬', strikeCol:'#ffd1e6' },
  { id:'arena', name:"Güneş Arenası", col:'#eba752', caps:["Gladyatör Tiber", "Okçu Livia", "Tüccar Marko", "Kraliçe Kaia", "Aslan Yürek"], boss:"Arena Kralı", pack:'art/pack-arena.webp', ground:['#d4ad76','#b98f58'], rock:['#f2dcae','#a4825a'], vein:'#e8423f', pool:'sand', strike:'🔥', strikeCol:'#ffb03d' },
  { id:'samurai', name:"Sakura Geçidi", col:'#f59baa', caps:["Samuray Kenji", "Ninja Yuki", "Gezgin Hiro", "Prenses Sakura", "Şogun Kuro"], boss:"Ejder İmparator", pack:'art/pack-samurai.webp', ground:['#7a9a62','#607e4c'], rock:['#dcd7cc','#7b756a'], vein:'#ff8fc8', pool:'swamp', strike:'⚡', strikeCol:'#ffe0f0' },
  { id:'viking', name:"Viking Fiyordu", col:'#77b9dd', caps:["Genç Erik", "Kalkan Kızı Sigrid", "Kaşif Leif", "Bilge Ingrid", "Kral Harald"], boss:"Derinlerin Kralı", pack:'art/pack-viking.webp', ground:['#4b6479','#384b5c'], rock:['#eafcff','#73b5d3'], vein:'#ffffff', pool:'frost', strike:'🧊', strikeCol:'#e6fbff' },
  { id:'egypt', name:"Firavun Kumları", col:'#e3b34d', caps:["Kaşif Nil", "Yazıcı Amira", "Muhafız Şahin", "Kraliçe Nefer", "Firavun Ramses"], boss:"Çöl Firavunu", pack:'art/pack-egypt.webp', ground:['#d8b46a','#be984d'], rock:['#f2dcae','#a4825a'], vein:'#4f7cff', pool:'sand', strike:'☀️', strikeCol:'#ffd84a' },
  { id:'castle', name:"Mavi Hisar", col:'#739aef', caps:["Yavru Ejder", "Yeşil Ejder", "Kızıl Ejder", "Kara Ejder", "Ejderha Kral"], boss:"Altın Nar Devi", pack:'art/pack-castle.webp', ground:['#6f7380','#595d69'], rock:['#cfd5de','#6f7787'], vein:'#ffd23f', pool:'lava', strike:'🔥', strikeCol:'#ff9a3d' },
  { id:'volcano', name:"Köz Dağı", col:'#ff734e', caps:["Ayaz", "Mina", "Tor", "Ece", "Arin"], boss:"Kaldera Ejderi", pack:'maps/pack-volcano.webp', ground:['#5a3a30','#46291f'], rock:['#5a463d','#1f1612'], vein:'#ff7a2a', pool:'lava', strike:'☄️', strikeCol:'#ff9a3d' },
  { id:'ice', name:"Buz Mağarası", col:'#6ad6f5', caps:["Bora", "İdil", "Nils", "Miray", "Ozan"], boss:"Çukur Bekçisi", pack:'maps/pack-ice.webp', ground:['#5f8fa6','#4a7890'], rock:['#e6fbff','#6fb8d8'], vein:'#ffffff', pool:'frost', strike:'🧊', strikeCol:'#dff8ff' },
  { id:'jungle', name:"Zümrüt Çağlayan", col:'#83c86a', caps:["Defne", "Ali", "Vera", "Tuna", "İnci"], boss:"Çavlan Geyiği", pack:'maps/pack-jungle.webp', ground:['#3f7a3a','#2f612c'], rock:['#9cbf7a','#4f6b3a'], vein:'#d9ffb0', pool:'swamp', strike:'🥥', strikeCol:'#a8743a' },
  { id:'fungi', name:"Işık Korusu", col:'#bd83ff', caps:["Lila", "Duru", "Neva", "Pars", "Umay"], boss:"Fenerli Batak Devi", pack:'maps/pack-fungi.webp', ground:['#3b3352','#2a243d'], rock:['#ecb8ff','#7a4fa0'], vein:'#fff0a0', pool:'swamp', strike:'🍄', strikeCol:'#e9b3ff' },
  { id:'rail', name:"Günbatımı Ekspresi", col:'#f6aa5a', caps:["Cem", "Elif", "Sarp", "Gül", "Rauf"], boss:"Kemer Trolü", pack:'maps/pack-rail.webp', ground:['#94684a','#7a5338'], rock:['#b8a898','#5f554c'], vein:'#f6aa5a', pool:'tar', strike:'🔥', strikeCol:'#ffb36b' },
  { id:'beacon', name:"Ay Feneri", col:'#87b9e4', caps:["Deniz", "Ahu", "Eren", "Rıza", "Ekin"], boss:"Fırtına Albatrosu", pack:'maps/pack-beacon.webp', ground:['#2e405c','#213047'], rock:['#adb8c8','#4f5b6e'], vein:'#ffe9a0', pool:'vortex', strike:'⚡', strikeCol:'#fff3a0' },
  { id:'ghost', name:"Hayalet Gemi", col:'#62c9a5', caps:["Yelda", "Ferit", "Lodos", "Şen", "Mercan"], boss:"Batıkların Amirali", pack:'maps/pack-ghost.webp', ground:['#2f4a44','#213631'], rock:['#a6c0b0','#3f544b'], vein:'#62c9a5', pool:'void', strike:'👻', strikeCol:'#a8ffe0' },
  { id:'sky', name:"Gökyüzü Adaları", col:'#88d2ec', caps:["Naz", "Arda", "Maya", "İlke", "Atlas"], boss:"Gökgürültüsü Koçu", pack:'maps/pack-sky.webp', ground:['#7fbad8','#679fc0'], rock:['#ffffff','#b9d8ea'], vein:'#ffe066', pool:'vortex', strike:'⚡', strikeCol:'#fff3a0' },
  { id:'gears', name:"Saatler Şehri", col:'#e4ad65', caps:["İlyas", "Nida", "Beren", "Ömer", "Selin"], boss:"Zaman Timsahı", pack:'maps/pack-gears.webp', ground:['#7a6248','#604b36'], rock:['#e8c47e','#8a6a35'], vein:'#fff0c0', pool:'tar', strike:'⚙️', strikeCol:'#e8c47e' },
  { id:'mine', name:"Ametist Madeni", col:'#ba90eb', caps:["Ela", "Cemre", "Asya", "Baran", "Sırma"], boss:"Yedi Yüzlü Ejder", pack:'maps/pack-mine.webp', ground:['#3d3350','#2c2440'], rock:['#dcbcff','#6a4a9a'], vein:'#ffffff', pool:'lava', strike:'💎', strikeCol:'#e0c0ff' },
  { id:'hive', name:"Kehribar Kovanı", col:'#f0c654', caps:["Melis", "Canan", "Efe", "Derin", "İpek"], boss:"Kovan Kraliçesi", pack:'maps/pack-hive.webp', ground:['#b98a32','#9c7224'], rock:['#ffe08a','#c9962a'], vein:'#fff6c0', pool:'syrup', strike:'🐝', strikeCol:'#ffd84a' },
  { id:'atlantis', name:"Atlantis", col:'#55d2ce', caps:["Ada", "Lal", "Nere", "Pera", "Denizhan"], boss:"Derinliklerin Hükümdarı", pack:'maps/pack-atlantis.webp', ground:['#2f7f86','#24666c'], rock:['#efe4c8','#9c8a66'], vein:'#5fd6b0', pool:'vortex', strike:'💧', strikeCol:'#7ff0e0' },
  { id:'aurora', name:"Kutup Işıkları", col:'#77e1b8', caps:["Kora", "Nuka", "Sol", "Su", "Edda"], boss:"Aurora Narvalı", pack:'maps/pack-aurora.webp', ground:['#2c4b5c','#1f3746'], rock:['#e9fbff','#78bcd8'], vein:'#77e1b8', pool:'frost', strike:'🧊', strikeCol:'#dff8ff' },
  { id:'phoenix', name:"Anka Tapınağı", col:'#ff965c', caps:["Alaz", "Narin", "Ateş", "Rüya", "Tan"], boss:"Anka Ana", pack:'maps/pack-phoenix.webp', ground:['#7a3a2a','#5e2a1e'], rock:['#ffb070','#8a3f22'], vein:'#ffe27a', pool:'lava', strike:'🔥', strikeCol:'#ff9a3d' },
  { id:'portal', name:"Yıldız Kapısı", col:'#f3c773', caps:["Vega", "Arya", "Kaan", "Mira", "Nova"], boss:"Tekillik Leviathanı", pack:'maps/pack-portal.webp', ground:['#272148','#1a1533'], rock:['#f3d79a','#6a5a99'], vein:'#9fe8ff', pool:'void', strike:'☄️', strikeCol:'#ffd38a' }
];
MAPS.forEach((m, i) => m.idx = i);
/* ================= language, wallet, captains: from the app (app.js) ================= */
const I18 = window.SURV_I18N || {}, SD = window.SURV_DATA || { maps:{} }, LANG = App.LANG;
const LT = I18[LANG] || I18.en, U = LT.ui;
const TX = App.T;
MAPS.forEach(m => { const d = SD.maps[m.id]; if (!d) return; m.name = d.name[LANG] || d.name.tr; m.boss = m.id === 'castle' ? U.castle_boss : (d.boss[LANG] || d.boss.tr);
  m.capIds = d.caps.map(c => c.id); m.capCost = d.caps.map(c => c.cost); m.caps = d.caps.map(c => c.name[LANG] || c.name.tr); });
const gold = { get:App.wallet.coins, add:App.wallet.addCoins };
document.querySelectorAll('[data-t]').forEach(e => { e.textContent = TX(e.dataset.t); });
document.querySelectorAll('[data-tl]').forEach(e => { e.setAttribute('aria-label', TX(e.dataset.tl)); });
const capOwned = (m, i) => !m.capIds || App.wallet.owns(m.capIds[i]);
// each captain slot starts with a different weapon
const START_WEP = ['bait', 'zap', 'orbit', 'bomb', 'harpoon'];
const WEPS = {
  bait:    { ic:'🎣', name:'Yem Atışı',    col:'#ffd84a', d:'En yakın yaratığa yem fırlatır', lv:['+1 yem', '+%25 hasar', '+1 yem', 'Daha hızlı atış', '+2 yem'] },
  zap:     { ic:'⚡', name:'Şimşek Zinciri', col:'#7fd8ff', d:'Yaratıktan yaratığa sekip çarpar', lv:['+1 sekme', '+%30 hasar', '+2 sekme', 'Daha sık', '+3 sekme, çift zincir'] },
  orbit:   { ic:'🪝', name:'Dönen Kancalar', col:'#ff9de0', d:'Etrafında dönen kancalar', lv:['+1 kanca', '+%25 hasar', 'Daha geniş tur', '+1 kanca', '+2 kanca, hızlı'] },
  aura:    { ic:'🔥', name:'Alev Halkası', col:'#ff7a3d', d:'Yakınındaki her şeyi yakar', lv:['+%20 alan', '+%30 hasar', '+%20 alan', 'Daha sık yakar', '+%40 alan'] },
  bomb:    { ic:'💣', name:'Patlayan Yem',  col:'#ff4d4d', d:'Kalabalığa patlayan yem atar', lv:['+1 bomba', '+%30 alan', '+%30 hasar', '+1 bomba', 'Dev patlama'] },
  harpoon: { ic:'🔱', name:'Delici Zıpkın', col:'#b9ffcf', d:'Gittiğin yöne her şeyi delip geçer', lv:['+1 zıpkın', '+%30 hasar', 'Daha hızlı', '+2 zıpkın', 'Arkaya da atar'] },
};
const PASS = {
  hp:     { ic:'❤️', name:'Kalın Deri',   col:'#ff6b81', d:'+25 en çok can, canı doldurur' },
  speed:  { ic:'👟', name:'Hafif Adım',   col:'#9cf27a', d:'+%10 hareket hızı' },
  magnet: { ic:'🧲', name:'Mıknatıs',     col:'#c7a6ff', d:'İncileri daha uzaktan çeker' },
  might:  { ic:'💪', name:'Güçlü Kol',    col:'#ffb35c', d:'Tüm silahlara +%15 hasar' },
  haste:  { ic:'⏱️', name:'Çevik El',     col:'#7fe3ff', d:'Tüm silahlar %10 daha sık' },
  regen:  { ic:'🌿', name:'Şifalı Yosun', col:'#7dffb2', d:'Saniyede can yeniler' },
};
const MAX_WEPS = 4, MAX_LV = 6, PASS_MAX = 5;
for (const k in WEPS){ const a = LT.weps && LT.weps[k]; if (a){ WEPS[k].name = a[0]; WEPS[k].d = a[1]; WEPS[k].lv = a.slice(2); } }
for (const k in PASS){ const a = LT.pass && LT.pass[k]; if (a){ PASS[k].name = a[0]; PASS[k].d = a[1]; } }
const ROUND = 300;          // seconds: boss arrives at the end
const BOSS_AT = ROUND - 30; // warning, then boss

/* ================= canvas ================= */
const cv = document.getElementById('cv'), cx = cv.getContext('2d'), floorEl = document.getElementById('floor');
let DPR = 1, VW = 0, VH = 0;
function resize(){ DPR = Math.min(window.devicePixelRatio || 1, 1.5); VW = innerWidth; VH = innerHeight; cv.width = VW * DPR | 0; cv.height = VH * DPR | 0; }
addEventListener('resize', () => { const d = DPR; resize(); if (d !== DPR){ TOK.clear(); if (G) G.hero.tok = heroTok(A, capI, '#ffd84a'); } }); resize();
const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const store = { get(k, d){ try { const v = localStorage.getItem('sekme-sv-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v){ try { localStorage.setItem('sekme-sv-' + k, JSON.stringify(v)); } catch (e) {} } };

/* ================= assets ================= */
const ART = {}; // per map: { enemies:[canvas set], boss, caps:[{face,full}], floor:pattern canvas }
function loadImg(src){ return new Promise((res, rej) => { const im = new Image(); im.decoding = 'async'; im.onload = () => res(im); im.onerror = rej; im.src = src; }); }
function token(img, sx, sy, sw, sh, r, ring, white){
  const s = Math.ceil(r * 2 + 8) * DPR, c = document.createElement('canvas'); c.width = s; c.height = Math.ceil(s * 1.12); const g = c.getContext('2d');
  g.scale(DPR, DPR); const R = r, C = r + 4;
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(C, C + R * .92, R * .8, R * .26, 0, 0, 7); g.fill();
  g.save(); g.beginPath(); g.arc(C, C, R, 0, 7); g.clip(); g.drawImage(img, sx + sw * .08, sy + sh * .08, sw * .84, sh * .84, C - R, C - R, R * 2, R * 2);
  if (white){ g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(0, 0, s, s); }
  g.restore(); g.lineWidth = Math.max(2.5, r * .12); g.strokeStyle = ring; g.beginPath(); g.arc(C, C, R, 0, 7); g.stroke();
  g.lineWidth = 2; g.strokeStyle = '#000'; g.beginPath(); g.arc(C, C, R + g.lineWidth * .5 + r * .06, 0, 7); g.stroke();
  return c;
}
async function prepMap(m){
  if (ART[m.id]) return ART[m.id];
  const pack = await loadImg(m.pack);
  const A = { pack, enemies:[], caps:[] };
  A.floor = groundTile(m);
  A.floorUrl = await new Promise(r => A.floor.toBlob(b => r(URL.createObjectURL(b)), 'image/jpeg', .86));
  // creatures: 21 cells of 192px; tiers by index
  for (let i = 0; i < 21; i++){ const sx = (i % 6) * 192, sy = (i / 6 | 0) * 192; A.enemies.push({ sx, sy }); }
  A.bossCell = { sx:(21 % 6) * 192, sy:(21 / 6 | 0) * 192 };
  for (let i = 0; i < 5; i++) A.caps.push({ sx:i * 230, sy:768 });
  ART[m.id] = A; return A;
}
// top-down ground, drawn once per map: soft patches, specks and cracks; everything wraps so it tiles seamlessly
function groundTile(m){
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  let seed = m.idx * 9301 + 49297; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  g.fillStyle = m.ground[0]; g.fillRect(0, 0, S, S);
  const wrap = fn => { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]){ g.save(); g.translate(ox, oy); fn(); g.restore(); } };
  const blob = (x, y, rad, col, a) => wrap(() => { const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); g.globalAlpha = 1; });
  for (let i = 0; i < 26; i++) blob(r() * S, r() * S, 40 + r() * 110, m.ground[1], .9);
  for (let i = 0; i < 14; i++) blob(r() * S, r() * S, 30 + r() * 70, m.col, .14);
  for (let i = 0; i < 10; i++) blob(r() * S, r() * S, 20 + r() * 50, '#ffffff', .06);
  for (let i = 0; i < 260; i++){ const x = r() * S, y = r() * S, z = r() < .85 ? 1 + r() * 1.6 : 2.5 + r() * 3, light = r() < .5;
    wrap(() => { g.fillStyle = light ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.16)'; g.beginPath(); g.arc(x, y, z, 0, 7); g.fill(); }); }
  g.lineCap = 'round';
  for (let i = 0; i < 34; i++){ const x = r() * S, y = r() * S, a = r() * 6.28, l = 6 + r() * 16, dark = r() < .5;
    wrap(() => { g.strokeStyle = dark ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.09)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.lineTo(x + Math.cos(a + .6) * l * 1.6, y + Math.sin(a + .6) * l * 1.6); g.stroke(); }); }
  return c;
}
const TOK = new Map(); // key -> {n, w}
function tok(A, cell, r, ring){ const k = A.pack.src + cell.sx + ',' + cell.sy + ',' + r; let t = TOK.get(k); if (!t){ t = { n:token(A.pack, cell.sx, cell.sy, 192, 192, r, ring), w:token(A.pack, cell.sx, cell.sy, 192, 192, r, ring, true) }; TOK.set(k, t); } return t; }
function heroTok(A, i, ring){ const c = A.caps[i]; return token(A.pack, c.sx + 20, c.sy, 190, 177, 26, ring); }

/* ================= audio (tiny, throttled) ================= */
let AC = null; const lastSnd = {};
function snd(kind){ if (!App.SET.snd) return; try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime; if (lastSnd[kind] && t - lastSnd[kind] < .05) return; lastSnd[kind] = t;
  const o = AC.createOscillator(), g = AC.createGain(); o.connect(g); g.connect(AC.destination);
  const P = { hit:[220, 110, .05, .04, 'square'], pick:[880, 1320, .06, .05, 'sine'], lvl:[523, 1046, .35, .12, 'triangle'], boom:[120, 40, .25, .14, 'sawtooth'], hurt:[200, 80, .15, .1, 'sawtooth'], zap:[1400, 600, .08, .04, 'square'] }[kind];
  o.type = P[4]; o.frequency.setValueAtTime(P[0], t); o.frequency.exponentialRampToValueAtTime(P[1], t + P[2]); g.gain.setValueAtTime(P[3], t); g.gain.exponentialRampToValueAtTime(.0001, t + P[2]); o.start(t); o.stop(t + P[2] + .02); } catch (e) {} }

/* ================= permanent upgrades (bought with gold between runs) ================= */
const UPS = [
  { k:'hp',    ic:'❤️', name:'Sağlam Gövde',  d:'+%10 en çok can', max:8 },
  { k:'dmg',   ic:'💪', name:'Keskin Yem',    d:'+%8 hasar', max:8 },
  { k:'spd',   ic:'👟', name:'Çevik Ayak',    d:'+%5 hareket hızı', max:5 },
  { k:'mag',   ic:'🧲', name:'Çekim',         d:'+%15 toplama alanı', max:5 },
  { k:'cd',    ic:'⏱️', name:'Seri Atış',     d:'Silahlar %4 daha sık', max:6 },
  { k:'gold',  ic:'🪙', name:'Hazine Avcısı', d:'+%15 altın', max:5 },
  { k:'xp',    ic:'✨', name:'Hızlı Öğrenme', d:'+%8 deneyim', max:5 },
  { k:'armor', ic:'🛡️', name:'Zırh',          d:'Gelen hasar -1', max:5 },
];
UPS.forEach(u => { const a = LT.ups && LT.ups[u.k]; if (a){ u.name = a[0]; u.d = a[1]; } });
const upLv = k => (store.get('ups', {})[k] || 0);
const upCost = (u, l) => Math.round(60 * Math.pow(1.7, l) * (u.k === 'gold' ? 1.3 : 1));
const doneSet = () => new Set(store.get('done', []));
const isOpen = m => location.hash === '#all' || m.idx === 0 || doneSet().has(MAPS[m.idx - 1].id);

/* ================= game state ================= */

let G = null, map = MAPS[store.get('map', 0)] || MAPS[0], capI = store.get('cap', 0) || 0, A = null;
const pools = { en:[], pr:[], gem:[], fx:[], num:[] };
function newRun(){
  const hero = { x:0, y:0, r:22, hp:100, max:100, spd:150, inv:0, face:1, dx:0, dy:1, tok:heroTok(A, capI, '#ffd84a') };
  G = { t:0, hero, en:[], pr:[], gem:[], fx:[], num:[], bolts:[], kills:0, gold:0, lv:1, xp:0, need:5, weps:{}, pass:{}, cd:{}, mul:{ dmg:1, cd:1, mag:95, regen:0 },
    spawnT:0, eliteT:60, bossOn:false, boss:null, bossWarned:false, revived:false, paused:false, over:false, shake:0, slow:1, cam:{ x:0, y:0 }, chests:[], wonT:0, buff:{ rage:0, freeze:0 }, strikeT:12, miniT:0 };
  G.world = genWorld(); drawBuffs();
  const U = k => upLv(k); hero.max = hero.hp = Math.round(100 * (1 + U('hp') * .1)); hero.spd *= 1 + U('spd') * .05; hero.armor = U('armor');
  G.mul.dmg *= 1 + U('dmg') * .08; G.mul.mag *= 1 + U('mag') * .15; G.mul.cd *= Math.pow(.96, U('cd')); G.mul.gold = 1 + U('gold') * .15; G.mul.xp = 1 + U('xp') * .08;
  addWep(START_WEP[capI]);
  ['hud'].forEach(id => $(id).style.display = 'block'); updHud(); banner(map.name + '!');
}
function addWep(k){ G.weps[k] = (G.weps[k] || 0) + 1; G.cd[k] = G.cd[k] || 0; drawWeps(); }
function addPass(k){ G.pass[k] = (G.pass[k] || 0) + 1; const h = G.hero;
  if (k === 'hp'){ h.max += 25; h.hp = h.max; } if (k === 'speed') h.spd *= 1.1; if (k === 'magnet') G.mul.mag *= 1.35; if (k === 'might') G.mul.dmg *= 1.15; if (k === 'haste') G.mul.cd *= .9; if (k === 'regen') G.mul.regen += .6; drawWeps(); }

/* ================= world: bounds, rocks, traps, shrines ================= */
const HALF = 1300; // the arena is 2600 x 2600, centred on 0,0
// trap zones: look and effect (burn = damage per second, slow, pull towards the centre, core = damage in the middle)
const POOLS = {
  lava:   { name:'Lav gölü',     g:['#ffe27a', '#ff7a1f', '#b8260f', 'rgba(40,10,5,.95)'], edge:'#2a0d06', burn:10, mini:'#ff6a1f', deco:'bubbles' },
  frost:  { name:'Buz tabakası', g:['rgba(235,252,255,.85)', 'rgba(170,228,248,.75)', 'rgba(130,200,235,.75)', 'rgba(90,170,210,.85)'], edge:'#e8fbff', burn:3, slow:1, mini:'#bdefff', deco:'sparkle' },
  vortex: { name:'Girdap',       g:['rgba(5,30,40,.95)', 'rgba(15,80,95,.9)', 'rgba(20,110,120,.85)', 'rgba(90,210,200,.5)'], edge:'#0a3a3f', pull:90, core:14, mini:'#2fb5b0', deco:'spiral' },
  void:   { name:'Kara girdap',  g:['rgba(5,0,15,.98)', 'rgba(40,10,70,.95)', 'rgba(90,40,150,.85)', 'rgba(170,120,255,.45)'], edge:'#12061f', pull:115, core:18, mini:'#9b6bff', deco:'spiral' },
  swamp:  { name:'Bataklık',     g:['rgba(60,90,30,.95)', 'rgba(80,120,40,.9)', 'rgba(60,95,35,.88)', 'rgba(40,60,20,.9)'], edge:'#1d2a0e', burn:6, slow:1, mini:'#6c9a30', deco:'bubbles' },
  syrup:  { name:'Şurup gölü',   g:['rgba(255,220,150,.95)', 'rgba(255,170,90,.9)', 'rgba(220,120,60,.88)', 'rgba(150,70,30,.9)'], edge:'#5a2a10', slow:1.4, mini:'#ffb35c', deco:'sparkle' },
  sand:   { name:'Bataklık kum', g:['rgba(190,150,90,.95)', 'rgba(210,175,115,.92)', 'rgba(180,140,85,.9)', 'rgba(120,90,50,.9)'], edge:'#5a4020', slow:1, pull:40, mini:'#d6b070', deco:'spiral' },
  tar:    { name:'Katran',       g:['rgba(20,15,10,.96)', 'rgba(40,30,22,.94)', 'rgba(55,42,30,.9)', 'rgba(25,18,12,.95)'], edge:'#000', burn:5, slow:1.2, mini:'#3a2a1c', deco:'bubbles' },
};
const POWERS = {
  rage:   { ic:'💢', name:'Öfke', d:'12 sn çift hasar', col:'#ff4d6d' },
  freeze: { ic:'❄️', name:'Zaman durdu', d:'6 sn yaratıklar donar', col:'#7fd8ff' },
  storm:  { ic:'🌩️', name:'Fırtına', d:'Ekrandaki herkese yıldırım', col:'#ffe066' },
  magnet: { ic:'🧲', name:'Büyük mıknatıs', d:'Tüm incileri çeker', col:'#c7a6ff' },
  heal:   { ic:'💚', name:'Şifa', d:'Canı doldurur', col:'#5be37a' },
};
for (const k in POOLS) if (LT.pools && LT.pools[k]) POOLS[k].name = LT.pools[k];
for (const k in POWERS){ const a = LT.powers && LT.powers[k]; if (a){ POWERS[k].name = a[0]; POWERS[k].d = a[1]; } }
const POWER_KEYS = Object.keys(POWERS);
const rndPower = () => POWER_KEYS[Math.random() * POWER_KEYS.length | 0];
const OCELL = 220; let ogrid = new Map();
function genWorld(){
  const th = { rock:map.rock, vein:map.vein, pool:map.pool, P:POOLS[map.pool], strike:map.strike, strikeCol:map.strikeCol }, W = { obs:[], pools:[], shrines:[], strikes:[], th };
  const free = (x, y, r, pad) => Math.hypot(x, y) > 260 + r && Math.abs(x) < HALF - r - 40 && Math.abs(y) < HALF - r - 40 &&
    W.obs.every(o => Math.hypot(o.x - x, o.y - y) > o.r + r + pad) && W.pools.every(o => Math.hypot(o.x - x, o.y - y) > o.r + r + pad) && W.shrines.every(o => Math.hypot(o.x - x, o.y - y) > o.r + r + pad);
  // four shrines, one per quarter, plus one far edge
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { for (let k = 0; k < 40; k++){ const x = sx * rnd(450, 950), y = sy * rnd(450, 950); if (free(x, y, 44, 60)){ W.shrines.push({ x, y, r:44, kind:rndPower(), charge:0, cd:0 }); break; } } });
  for (let i = 0, k = 0; i < 9 && k < 400; k++){ const r = rnd(80, 140), x = rnd(-HALF, HALF), y = rnd(-HALF, HALF); if (free(x, y, r, 80)){ W.pools.push({ x, y, r, rot:Math.random() * 6 }); i++; } }
  for (let i = 0, k = 0; i < 46 && k < 1200; k++){ const r = rnd(26, 62), x = rnd(-HALF, HALF), y = rnd(-HALF, HALF); if (free(x, y, r, 70)){ W.obs.push({ x, y, r }); i++; } }
  // rock clusters (engebeler): small rocks hugging some big ones
  W.obs.slice(0, 14).forEach(o => { for (let j = 0; j < 3; j++){ const a = Math.random() * 6.283, d = o.r + rnd(22, 40), x = o.x + Math.cos(a) * d, y = o.y + Math.sin(a) * d, r = rnd(14, 24);
    if (Math.hypot(x, y) > 280 && Math.abs(x) < HALF - 60 && Math.abs(y) < HALF - 60 && W.obs.every(q => q === o || Math.hypot(q.x - x, q.y - y) > q.r + r + 4)) W.obs.push({ x, y, r }); } });
  ogrid = new Map(); W.obs.forEach(o => { for (let i = Math.floor((o.x - o.r) / OCELL); i <= Math.floor((o.x + o.r) / OCELL); i++) for (let j = Math.floor((o.y - o.r) / OCELL); j <= Math.floor((o.y + o.r) / OCELL); j++){ const k = i * 7919 + j * 104729; let a = ogrid.get(k); if (!a){ a = []; ogrid.set(k, a); } a.push(o); } });
  W.obs.forEach(o => o.spr = rockSprite(o.r, th)); W.pools.forEach(o => o.spr = poolSprite(o.r, th.P));
  W.miniBase = miniBase(W); return W;
}
// keep a circle inside the arena and outside every rock (slides around them)
function solid(o, r){
  if (o.x < -HALF + r) o.x = -HALF + r; if (o.x > HALF - r) o.x = HALF - r; if (o.y < -HALF + r) o.y = -HALF + r; if (o.y > HALF - r) o.y = HALF - r;
  const a = ogrid.get(Math.floor(o.x / OCELL) * 7919 + Math.floor(o.y / OCELL) * 104729); if (!a) return false; let hit = false;
  for (const q of a){ const dx = o.x - q.x, dy = o.y - q.y, rr = q.r + r * .85, d2 = dx * dx + dy * dy; if (d2 < rr * rr){ const d = Math.sqrt(d2) || 1; o.x = q.x + dx / d * rr; o.y = q.y + dy / d * rr; hit = true; } }
  return hit;
}
const clampW = (v, m) => Math.max(-HALF + m, Math.min(HALF - m, v));
// a spawn point at distance d from the hero that is inside the arena (tries other angles near walls)
function spawnPoint(a, d){ const h = G.hero; for (let i = 0; i < 10; i++){ const b = a + i * 2.4, x = h.x + Math.cos(b) * d, y = h.y + Math.sin(b) * d; if (Math.abs(x) < HALF - 30 && Math.abs(y) < HALF - 30) return [x, y]; }
  return [clampW(-h.x * .5, 30), clampW(-h.y * .5, 30)]; }
function rockSprite(r, th){
  const pad = 10, S = r * 2 + pad * 2;
  return sprite(S, S * 1.1, g => { const C = S / 2, n = 9, pts = []; for (let i = 0; i < n; i++){ const a = i / n * 6.283, k = r * rnd(.82, 1.05); pts.push([C + Math.cos(a) * k, C + Math.sin(a) * k * .9]); }
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(C, C + r * .55, r * 1.02, r * .55, 0, 0, 7); g.fill();
    const path = () => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };
    const gr = g.createLinearGradient(C - r, C - r, C + r, C + r); gr.addColorStop(0, th.rock[0]); gr.addColorStop(1, th.rock[1]); g.fillStyle = gr; path(); g.fill();
    g.save(); path(); g.clip(); g.strokeStyle = th.vein; g.globalAlpha = .75; g.lineWidth = Math.max(1.5, r * .06);
    for (let i = 0; i < 3; i++){ g.beginPath(); let x = C + rnd(-r * .5, r * .5), y = C + rnd(-r * .5, r * .5); g.moveTo(x, y); for (let j = 0; j < 3; j++){ x += rnd(-r * .45, r * .45); y += rnd(-r * .45, r * .45); g.lineTo(x, y); } g.stroke(); }
    g.globalAlpha = .35; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(C - r * .3, C - r * .35, r * .35, r * .18, -.5, 0, 7); g.fill(); g.restore();
    g.lineWidth = 3; g.strokeStyle = '#000'; path(); g.stroke(); });
}
function poolSprite(r, P){
  const S = r * 2 + 8;
  return sprite(S, S, g => { const C = S / 2, gr = g.createRadialGradient(C, C, r * .1, C, C, r);
    gr.addColorStop(0, P.g[0]); gr.addColorStop(.45, P.g[1]); gr.addColorStop(.85, P.g[2]); gr.addColorStop(1, P.g[3]);
    g.fillStyle = gr; g.beginPath(); for (let i = 0; i <= 14; i++){ const a = i / 14 * 6.283, k = r * (i % 2 ? .93 : 1); i ? g.lineTo(C + Math.cos(a) * k, C + Math.sin(a) * k) : g.moveTo(C + k, C); } g.closePath(); g.fill();
    g.lineWidth = 3; g.strokeStyle = P.edge; g.stroke();
    if (P.deco === 'spiral'){ g.strokeStyle = 'rgba(230,255,250,.5)'; g.lineWidth = 3; for (let k = 0; k < 3; k++){ g.beginPath(); for (let i = 0; i < 40; i++){ const a = k * 2.09 + i * .16, d = r * .9 * (1 - i / 40); i ? g.lineTo(C + Math.cos(a) * d, C + Math.sin(a) * d) : g.moveTo(C + Math.cos(a) * d, C + Math.sin(a) * d); } g.stroke(); } }
    if (P.deco === 'sparkle'){ g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 12; i++){ const a = Math.random() * 6.283, d = Math.random() * r * .8; g.fillRect(C + Math.cos(a) * d, C + Math.sin(a) * d, 3, 3); } }
    if (P.deco === 'bubbles'){ g.fillStyle = 'rgba(0,0,0,.3)'; g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1.5; for (let i = 0; i < 7; i++){ const a = Math.random() * 6.283, d = Math.random() * r * .7, z = 4 + Math.random() * 7; g.beginPath(); g.arc(C + Math.cos(a) * d, C + Math.sin(a) * d, z, 0, 7); g.fill(); g.stroke(); } } });
}
const MS = 96 / (HALF * 2); // minimap scale
const mm = (v) => (v + HALF) * MS;
function miniBase(W){
  const c = document.createElement('canvas'); c.width = c.height = 96 * 2; const g = c.getContext('2d'); g.scale(2, 2);
  g.fillStyle = '#1c1612'; g.fillRect(0, 0, 96, 96); g.fillStyle = map.col; g.globalAlpha = .18; g.fillRect(0, 0, 96, 96); g.globalAlpha = 1;
  g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 1; for (let i = 1; i < 4; i++){ g.beginPath(); g.moveTo(i * 24, 0); g.lineTo(i * 24, 96); g.moveTo(0, i * 24); g.lineTo(96, i * 24); g.stroke(); }
  W.pools.forEach(o => { g.fillStyle = W.th.P.mini; g.globalAlpha = .8; g.beginPath(); g.arc(mm(o.x), mm(o.y), Math.max(2.5, o.r * MS), 0, 7); g.fill(); });
  g.globalAlpha = 1; g.fillStyle = '#8c7f74'; W.obs.forEach(o => { g.beginPath(); g.arc(mm(o.x), mm(o.y), Math.max(1.2, o.r * MS), 0, 7); g.fill(); });
  return c;
}
const AREA = [U.areas.slice(0, 3), U.areas.slice(3, 6), U.areas.slice(6, 9)];
const mini = document.getElementById('mini'), mg = mini.getContext('2d');
function drawMini(){
  const W = G.world, h = G.hero; mini.width = mini.height = 192; mg.setTransform(2, 0, 0, 2, 0, 0); mg.drawImage(W.miniBase, 0, 0, 96, 96);
  // camera view
  mg.strokeStyle = 'rgba(255,255,255,.35)'; mg.lineWidth = 1; mg.strokeRect(mm(G.cam.x - VW / 2), mm(G.cam.y - VH / 2), VW * MS, VH * MS);
  // shrines
  for (const s of W.shrines){ mg.fillStyle = s.cd > 0 ? '#555' : POWERS[s.kind].col; mg.strokeStyle = '#000'; mg.lineWidth = 1; mg.beginPath(); mg.arc(mm(s.x), mm(s.y), s.cd > 0 ? 2.5 : 3.5 + Math.sin(G.t * 5) * .8, 0, 7); mg.fill(); mg.stroke(); }
  // enemies as a sampled swarm
  mg.fillStyle = 'rgba(255,90,90,.85)'; const step = Math.max(1, G.en.length / 140 | 0); for (let i = 0; i < G.en.length; i += step){ const e = G.en[i]; if (!e.elite && !e.boss) mg.fillRect(mm(e.x) - .7, mm(e.y) - .7, 1.4, 1.4); }
  for (const e of G.en) if (e.elite){ mg.fillStyle = '#ffd84a'; mg.beginPath(); mg.arc(mm(e.x), mm(e.y), 2.4, 0, 7); mg.fill(); }
  for (const c of G.chests){ mg.fillStyle = '#ff9de0'; mg.fillRect(mm(c.x) - 2, mm(c.y) - 2, 4, 4); }
  for (const s of W.strikes){ mg.strokeStyle = '#ff4d4d'; mg.beginPath(); mg.arc(mm(s.x), mm(s.y), 2.5, 0, 7); mg.stroke(); }
  if (G.boss){ mg.fillStyle = '#ff3d6e'; mg.strokeStyle = '#fff'; mg.lineWidth = 1.2; mg.beginPath(); mg.arc(mm(G.boss.x), mm(G.boss.y), 4.5 + Math.sin(G.t * 8), 0, 7); mg.fill(); mg.stroke(); }
  // hero: arrow in move direction
  mg.save(); mg.translate(mm(h.x), mm(h.y)); mg.rotate(Math.atan2(h.dy, h.dx)); mg.fillStyle = '#ffd84a'; mg.strokeStyle = '#000'; mg.lineWidth = 1.2; mg.beginPath(); mg.moveTo(5, 0); mg.lineTo(-3.5, -3.5); mg.lineTo(-2, 0); mg.lineTo(-3.5, 3.5); mg.closePath(); mg.fill(); mg.stroke(); mg.restore();
  const ax = h.x < -HALF / 3 ? 0 : h.x > HALF / 3 ? 2 : 1, ay = h.y < -HALF / 3 ? 0 : h.y > HALF / 3 ? 2 : 1; const w = AREA[ay][ax]; if ($('where').textContent !== w) $('where').textContent = w;
}
function usePower(k){
  const P = POWERS[k], h = G.hero; banner(P.ic + ' ' + P.name + '!'); snd('lvl'); burst(h.x, h.y, 30, P.col, 280); G.fx.push({ x:h.x, y:h.y, vx:0, vy:0, t:.5, max:.5, col:'ring', s:220 });
  if (k === 'rage') G.buff.rage = 12;
  if (k === 'freeze') G.buff.freeze = 6;
  if (k === 'heal') h.hp = h.max;
  if (k === 'magnet') for (const g of G.gem) g.pull = true;
  if (k === 'storm'){ let n = 0; for (const e of G.en){ if (e.dead || Math.abs(e.x - h.x) > VW / 2 + 40 || Math.abs(e.y - h.y) > VH / 2 + 40) continue; if (n++ < 30) G.bolts.push({ pts:[[e.x, e.y - 400], [e.x + rnd(-20, 20), e.y - 200], [e.x, e.y]], t:.3 }); hurtEnemy(e, e.boss ? 300 : 60 + G.t / 2, 0, 0, false); } G.shake = 14; snd('zap'); }
  drawBuffs();
}
function drawBuffs(){ const b = G.buff, out = []; if (b.rage > 0) out.push('💢 ' + Math.ceil(b.rage)); if (b.freeze > 0) out.push('❄️ ' + Math.ceil(b.freeze)); const html = out.map(x => '<span>' + x + '</span>').join(''); if ($('buffs').innerHTML !== html) $('buffs').innerHTML = html; }
function worldUpdate(dt){
  const W = G.world, h = G.hero, th = W.th;
  for (const k in G.buff) if (G.buff[k] > 0) G.buff[k] -= dt;
  // trap zones: hero
  h.slowT = 0;
  const PK = th.P, lv = .7 + map.idx * .04, pullK = .6 + map.idx * .02;
  for (const p of W.pools){ const dx = h.x - p.x, dy = h.y - p.y, d = Math.hypot(dx, dy); if (d > p.r + h.r * .5) continue;
    if (PK.burn){ h.hp -= PK.burn * lv * dt; h.burnFx = (h.burnFx || 0) - dt; if (h.burnFx <= 0){ h.burnFx = .25; burst(h.x, h.y + 10, 3, PK.mini, 90); } }
    if (PK.slow) h.slowT = PK.slow;
    if (PK.pull){ const k = PK.pull * pullK * dt / (d || 1); h.x -= dx * k; h.y -= dy * k; if (PK.core && d < p.r * .35) h.hp -= PK.core * lv * dt; }
    if (h.hp <= 0){ h.hp = 0; gameOver(false); return; } }
  for (const p of W.pools) near(p.x, p.y, p.r + 30, e => { const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy); if (d > p.r) return;
    if (PK.slow) e.slowT = .3;
    if (PK.pull && !e.boss){ const k = PK.pull * 1.2 * dt / (d || 1); e.x -= dx * k; e.y -= dy * k; }
    const dps = (PK.burn || 0) + (PK.core && d < p.r * .35 ? PK.core : 0);
    if (dps){ e.burnT = (e.burnT || 0) - dt; if (e.burnT <= 0){ e.burnT = .4; hurtEnemy(e, dps + G.t / 20, 0, 0, false); } } });
  // strikes from the sky: marked first, then they land (hurt you and the swarm alike)
  G.strikeT -= dt;
  if (G.t > 20 && G.strikeT <= 0 && !G.wonT){ G.strikeT = rnd(6, 10) - Math.min(3, G.t / 100); const n = Math.min(5, 3 + Math.floor(G.t / 90));
    for (let i = 0; i < n; i++){ const a = Math.random() * 6.283, d = i === 0 ? rnd(0, 60) : rnd(90, 320); W.strikes.push({ x:clampW(h.x + Math.cos(a) * d, 60), y:clampW(h.y + Math.sin(a) * d, 60), r:rnd(62, 84), t:1.3, max:1.3 }); } }
  for (const s of W.strikes){ s.t -= dt; if (s.t > 0) continue; s.dead = true;
    if (Math.hypot(h.x - s.x, h.y - s.y) < s.r + h.r * .4 && h.inv <= 0){ h.hp -= 18; h.inv = .6; snd('hurt'); if (h.hp <= 0){ h.hp = 0; gameOver(false); return; } }
    near(s.x, s.y, s.r + 30, e => { if (Math.hypot(e.x - s.x, e.y - s.y) < s.r + e.r * .5) hurtEnemy(e, (e.boss ? 120 : 45) + G.t / 3, 0, 0, false); });
    burst(s.x, s.y, 16, th.strikeCol, 240); G.fx.push({ x:s.x, y:s.y, vx:0, vy:0, t:.35, max:.35, col:'ring', s:s.r }); G.shake = Math.max(G.shake, 7); snd('boom'); }
  W.strikes = W.strikes.filter(s => !s.dead);
  // shrines: stand on one to charge it
  for (const s of W.shrines){ if (s.cd > 0){ s.cd -= dt; if (s.cd <= 0) s.kind = rndPower(); continue; }
    if (Math.hypot(h.x - s.x, h.y - s.y) < s.r + 6){ s.charge += dt; if (s.charge >= 1.4){ s.charge = 0; s.cd = 50; usePower(s.kind); } } else s.charge = Math.max(0, s.charge - dt * 2); }
}
function drawWorldUnder(P, vis){
  const W = G.world, th = W.th;
  for (const p of W.pools){ if (Math.abs(p.x - G.cam.x) > VW / 2 + p.r + 20 || Math.abs(p.y - G.cam.y) > VH / 2 + p.r + 20) continue; const w = p.spr.width / DPR;
    if (th.P.deco === 'spiral'){ cx.save(); cx.translate(p.x, p.y); cx.rotate(-G.t * 1.6 + p.rot); cx.drawImage(p.spr, -w / 2, -w / 2, w, w); cx.restore(); }
    else { cx.globalAlpha = th.P.burn ? .9 + Math.sin(G.t * 3 + p.rot) * .1 : 1; cx.drawImage(p.spr, p.x - w / 2, p.y - w / 2, w, w); cx.globalAlpha = 1; } }
  for (const s of W.shrines){ if (!vis(s)) continue; const P2 = POWERS[s.kind], ready = s.cd <= 0;
    cx.fillStyle = 'rgba(0,0,0,.35)'; cx.beginPath(); cx.ellipse(s.x, s.y + 8, s.r + 6, (s.r + 6) * .55, 0, 0, 7); cx.fill();
    cx.fillStyle = ready ? '#3a2f28' : '#2a2522'; cx.strokeStyle = '#000'; cx.lineWidth = 3; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); cx.stroke();
    cx.strokeStyle = ready ? P2.col : '#555'; cx.lineWidth = 4; cx.globalAlpha = ready ? .6 + Math.sin(G.t * 4) * .3 : .6; cx.beginPath(); cx.arc(s.x, s.y, s.r - 7, 0, 7); cx.stroke(); cx.globalAlpha = 1;
    if (s.charge > 0){ cx.strokeStyle = '#fff'; cx.lineWidth = 6; cx.beginPath(); cx.arc(s.x, s.y, s.r + 4, -1.57, -1.57 + s.charge / 1.4 * 6.283); cx.stroke(); }
    cx.font = '700 26px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.globalAlpha = ready ? 1 : .35; cx.fillText(P2.ic, s.x, s.y - (ready ? Math.abs(Math.sin(G.t * 3)) * 4 : 0)); cx.globalAlpha = 1;
    cx.font = '700 12px Fredoka, sans-serif'; cx.lineWidth = 3; cx.strokeStyle = '#000'; cx.fillStyle = '#fff'; const lab = ready ? P2.name : Math.ceil(s.cd) + 's'; cx.strokeText(lab, s.x, s.y + s.r + 12); cx.fillText(lab, s.x, s.y + s.r + 12); }
  // strike warnings
  for (const s of W.strikes){ const k = 1 - s.t / s.max; cx.fillStyle = 'rgba(255,40,40,' + (.12 + k * .2) + ')'; cx.strokeStyle = 'rgba(255,60,60,.9)'; cx.lineWidth = 2; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); cx.stroke();
    cx.fillStyle = 'rgba(255,80,60,.45)'; cx.beginPath(); cx.arc(s.x, s.y, s.r * k, 0, 7); cx.fill();
    // falling object
    const fy = s.y - (1 - k) * 380, ch = W.th.strike; cx.font = '28px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(ch, s.x, fy); }
}
function drawRocks(){
  const W = G.world;
  for (const o of W.obs){ if (Math.abs(o.x - G.cam.x) > VW / 2 + o.r + 20 || Math.abs(o.y - G.cam.y) > VH / 2 + o.r + 30) continue; const w = o.spr.width / DPR, hh = o.spr.height / DPR; cx.drawImage(o.spr, o.x - w / 2, o.y - w / 2, w, hh); }
}
function drawWorldOver(){
  // dark outside the arena + a glowing edge
  const L = G.cam.x - VW, Rr = G.cam.x + VW, T = G.cam.y - VH, B = G.cam.y + VH; cx.fillStyle = 'rgba(6,4,3,.86)';
  if (L < -HALF) cx.fillRect(L, T, -HALF - L, B - T); if (Rr > HALF) cx.fillRect(HALF, T, Rr - HALF, B - T);
  if (T < -HALF) cx.fillRect(-HALF, T, HALF * 2, -HALF - T); if (B > HALF) cx.fillRect(-HALF, HALF, HALF * 2, B - HALF);
  cx.strokeStyle = map.col; cx.lineWidth = 4; cx.globalAlpha = .7; cx.strokeRect(-HALF, -HALF, HALF * 2, HALF * 2); cx.globalAlpha = 1;
}

/* ================= input: floating joystick ================= */
const joy = { on:false, id:null, ox:0, oy:0, x:0, y:0 };
cv.addEventListener('pointerdown', e => { if (!G || G.paused || G.over) return; joy.on = true; joy.id = e.pointerId; joy.ox = joy.x = e.clientX; joy.oy = joy.y = e.clientY; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', e => { if (joy.on && e.pointerId === joy.id){ joy.x = e.clientX; joy.y = e.clientY; } });
const joyEnd = e => { if (e.pointerId === joy.id) joy.on = false; };
cv.addEventListener('pointerup', joyEnd); cv.addEventListener('pointercancel', joyEnd);
const keys = {}; addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; if (e.key === 'Escape') togglePause(); }); addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

/* ================= spatial grid ================= */
const CELL = 64; let grid = new Map();
function gridBuild(){ grid.clear(); for (const e of G.en){ const k = ((e.x / CELL) | 0) * 73856093 ^ ((e.y / CELL) | 0) * 19349663; let a = grid.get(k); if (!a){ a = []; grid.set(k, a); } a.push(e); } }
function near(x, y, r, fn){ const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL), y0 = Math.floor((y - r) / CELL), y1 = Math.floor((y + r) / CELL);
  for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++){ const a = grid.get(i * 73856093 ^ j * 19349663); if (a) for (const e of a) if (!e.dead && fn(e) === false) return; } }
function nearest(x, y, maxR){ let best = null, bd = maxR * maxR; for (const e of G.en){ if (e.dead) continue; const d = (e.x - x) ** 2 + (e.y - y) ** 2; if (d < bd){ bd = d; best = e; } } return best; }

/* ================= enemies ================= */
const TIERS = [ // [first cell index range, radius, hp, speed, xp, dmg]
  { from:0, to:6, r:17, hp:6, spd:62, xp:1, dmg:8 },
  { from:6, to:12, r:20, hp:16, spd:70, xp:2, dmg:10 },
  { from:12, to:17, r:25, hp:40, spd:58, xp:4, dmg:14 },
  { from:17, to:21, r:31, hp:110, spd:52, xp:9, dmg:18 },
];
function spawnEnemy(tierI, opt = {}){
  if (G.en.length > 260 && !opt.force) return;
  const T = TIERS[tierI], h = G.hero, ang = Math.random() * 6.283, dist = Math.hypot(VW, VH) * .6 + 40;
  const cell = A.enemies[T.from + (Math.random() * (T.to - T.from) | 0)], scale = (1 + G.t / 150) * (map.idx < 3 ? .8 + map.idx * .07 : 1 + map.idx * .09);
  const e = pools.en.pop() || {};
  const sp0 = spawnPoint(ang, dist);
  Object.assign(e, { x:sp0[0], y:sp0[1], r:T.r, hp:T.hp * scale, max:T.hp * scale, spd:T.spd * (1 + G.t / 900), xp:T.xp, dmg:T.dmg * (1 + map.idx * .03), dead:false, flash:0, kb:0, kx:0, ky:0, elite:false, boss:false, burnT:0, wob:Math.random() * 6, tok:tok(A, cell, T.r, map.col) }, opt);
  if (e.elite){ e.r = T.r * 1.5; e.hp = e.max = T.hp * scale * 9; e.xp *= 8; e.tok = tok(A, cell, e.r | 0, '#ffd84a'); }
  G.en.push(e); return e;
}
function spawnBoss(){
  const h = G.hero, r = 64, hp = 3500 * (1 + map.idx * .22);
  const e = spawnEnemy(0, { force:true });
  const bp = spawnPoint(-1.57, VH * .55); Object.assign(e, { x:bp[0], y:bp[1], r, hp, max:hp, spd:46, xp:200, dmg:30, boss:true, tok:tok(A, A.bossCell, r, '#ff3d6e'), dashT:4 });
  G.boss = e; G.bossOn = true; $('bossbar').style.display = 'block'; $('bossName').textContent = map.boss; banner('⚠️ ' + map.boss + '!'); G.shake = 18; snd('boom');
}
function hurtEnemy(e, dmg, kx, ky, crit){
  if (e.dead) return; dmg *= G.mul.dmg * (G.buff.rage > 0 ? 2 : 1); if (crit) dmg *= 2; e.hp -= dmg; e.flash = .09;
  if (!e.boss){ e.kb = .12; e.kx = kx * 220; e.ky = ky * 220; }
  addNum(e.x, e.y - e.r, dmg, crit); if (Math.random() < .3) snd('hit');
  if (e.hp <= 0) killEnemy(e);
}
function killEnemy(e){
  e.dead = true; G.kills++;
  burst(e.x, e.y, e.boss ? 60 : e.elite ? 24 : 7, map.col, e.boss ? 380 : 160);
  dropGem(e.x, e.y, e.xp);
  if (Math.random() < (e.elite ? 1 : .04)) dropGem(e.x + rnd(-12, 12), e.y + rnd(-12, 12), 0, 'coin', e.elite ? 25 : 1);
  if (e.elite) G.chests.push({ x:e.x, y:e.y, t:0 });
  else if (!e.boss && Math.random() < .006) dropGem(e.x, e.y, 0, 'power', 1);
  if (e.boss){ G.bossOn = false; G.boss = null; $('bossbar').style.display = 'none'; G.slow = .25; G.shake = 26; snd('boom'); banner(TX('boss_down', { b:map.boss })); G.wonT = 2.6; G.hero.inv = 99; for (const o of G.en) if (!o.dead && o !== e){ o.dead = true; burst(o.x, o.y, 3, map.col, 120); dropGem(o.x, o.y, o.xp); } for (let i = 0; i < 30; i++) dropGem(e.x + rnd(-80, 80), e.y + rnd(-80, 80), 0, 'coin', 3); }
}

/* ================= pickups ================= */
function dropGem(x, y, xp, kind = 'xp', val = 0){ const g = pools.gem.pop() || {}; Object.assign(g, { x, y, xp, kind, val:val || xp, dead:false, vx:rnd(-40, 40), vy:rnd(-40, 40), pull:false }); G.gem.push(g); }
function gainXp(n){ G.xp += n * (G.mul.xp || 1); while (G.xp >= G.need){ G.xp -= G.need; G.lv++; G.need = Math.round(3 + G.lv * 3 + G.lv * G.lv * .3); levelUp(); } updHud(); }

/* ================= weapons ================= */
function fireWeapons(dt){
  const h = G.hero;
  for (const k in G.weps){ const L = G.weps[k]; G.cd[k] -= dt; if (k === 'orbit' || k === 'aura') { if (G.cd[k] > 0) continue; }
    else if (G.cd[k] > 0) continue;
    if (k === 'bait'){ const n = 1 + (L >= 2) + (L >= 4) + (L >= 6) * 2, dmg = 10 * (L >= 3 ? 1.25 : 1) * (1 + L * .08); const tgt = nearest(h.x, h.y, 420); if (!tgt){ G.cd[k] = .2; continue; }
      for (let i = 0; i < n; i++){ const a = Math.atan2(tgt.y - h.y, tgt.x - h.x) + (i - (n - 1) / 2) * .16; shot(h.x, h.y, Math.cos(a) * 430, Math.sin(a) * 430, { dmg, r:7, col:'#ffd84a', life:1.2, pierce:0, kind:'bait' }); }
      G.cd[k] = (L >= 5 ? .34 : .48) * G.mul.cd; }
    if (k === 'harpoon'){ const n = 1 + (L >= 2) + (L >= 5) * 2, dmg = 16 * (L >= 3 ? 1.3 : 1) * (1 + L * .08), sp = L >= 4 ? 620 : 520; const a0 = Math.atan2(h.dy, h.dx);
      for (let i = 0; i < n; i++){ const a = a0 + (i - (n - 1) / 2) * .12; shot(h.x, h.y, Math.cos(a) * sp, Math.sin(a) * sp, { dmg, r:6, col:'#b9ffcf', life:1, pierce:99, kind:'harpoon', len:26 }); if (L >= 6) shot(h.x, h.y, -Math.cos(a) * sp, -Math.sin(a) * sp, { dmg, r:6, col:'#b9ffcf', life:1, pierce:99, kind:'harpoon', len:26 }); }
      G.cd[k] = .8 * G.mul.cd; }
    if (k === 'zap'){ const hops = 2 + (L >= 2) + (L >= 4) * 2 + (L >= 6) * 3, dmg = 12 * (L >= 3 ? 1.3 : 1) * (1 + L * .08); const chains = L >= 6 ? 2 : 1;
      for (let c = 0; c < chains; c++){ let cur = nearest(h.x, h.y, 360); if (!cur){ G.cd[k] = .3; break; } const hit = new Set(), pts = [[h.x, h.y]];
        for (let i = 0; i < hops && cur; i++){ hit.add(cur); pts.push([cur.x, cur.y]); hurtEnemy(cur, dmg, 0, 0, Math.random() < .1); let nx = null, nd = 160 * 160; near(cur.x, cur.y, 160, e => { if (hit.has(e)) return; const d = (e.x - cur.x) ** 2 + (e.y - cur.y) ** 2; if (d < nd){ nd = d; nx = e; } }); cur = nx; }
        G.bolts.push({ pts, t:.18 }); }
      snd('zap'); G.cd[k] = (L >= 5 ? 1.0 : 1.4) * G.mul.cd; }
    if (k === 'bomb'){ const n = 1 + (L >= 2) + (L >= 5), R = 70 * (L >= 3 ? 1.3 : 1) * (L >= 6 ? 1.5 : 1), dmg = 22 * (L >= 4 ? 1.3 : 1) * (1 + L * .08);
      for (let i = 0; i < n; i++){ let tgt = G.en[(Math.random() * G.en.length) | 0]; if (!tgt || tgt.dead || Math.hypot(tgt.x - h.x, tgt.y - h.y) > 380) tgt = nearest(h.x, h.y, 380); if (!tgt) break;
        shot(h.x, h.y, 0, 0, { kind:'bomb', tx:tgt.x + rnd(-20, 20), ty:tgt.y + rnd(-20, 20), sx:h.x, sy:h.y, t:0, dur:.55, R, dmg, r:9, col:'#ff4d4d', life:.6 }); }
      G.cd[k] = 1.25 * G.mul.cd; }
    if (k === 'orbit'){ G.cd[k] = .12; // damage tick handled in update
    }
    if (k === 'aura'){ const R = auraR(), dmg = 6 * (L >= 3 ? 1.3 : 1) * (1 + L * .1); near(h.x, h.y, R, e => { if ((e.x - h.x) ** 2 + (e.y - h.y) ** 2 < (R + e.r) ** 2){ hurtEnemy(e, dmg, 0, 0, false); } }); G.cd[k] = (L >= 4 ? .4 : .55) * G.mul.cd; }
  }
}
const auraR = () => { const L = G.weps.aura || 0; return 62 * (1 + (L >= 2) * .2 + (L >= 4) * .2 + (L >= 6) * .4); };
function orbitInfo(){ const L = G.weps.orbit || 0; return { n:2 + (L >= 2) + (L >= 5) + (L >= 6) * 2, R:(L >= 4 ? 96 : 76), spd:(L >= 6 ? 4.2 : 3), dmg:10 * (L >= 3 ? 1.25 : 1) * (1 + L * .08) }; }
function shot(x, y, vx, vy, o){ const p = pools.pr.pop() || {}; for (const k in p) delete p[k]; Object.assign(p, { x, y, vx, vy, dead:false, hits:null }, o); if (p.pierce) p.hits = new Set(); G.pr.push(p); }

/* ================= effects ================= */
function burst(x, y, n, col, sp){ if (G.fx.length > 320) n = Math.min(n, 3); for (let i = 0; i < n; i++){ const f = pools.fx.pop() || {}; const a = Math.random() * 6.283, v = rnd(.3, 1) * sp; Object.assign(f, { x, y, vx:Math.cos(a) * v, vy:Math.sin(a) * v, t:rnd(.25, .6), max:.6, col, s:rnd(2, 5) }); G.fx.push(f); } }
function addNum(x, y, v, crit){ if (G.num.length > 36) return; const n = pools.num.pop() || {}; Object.assign(n, { x:x + rnd(-8, 8), y, v:Math.max(1, Math.round(v)), t:.6, crit }); G.num.push(n); }
function banner(text){ const b = $('banner'); b.textContent = text; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); }

/* ================= update ================= */
function update(dt){
  const h = G.hero; G.t += dt;
  // movement
  let mx = 0, my = 0;
  if (joy.on){ const dx = joy.x - joy.ox, dy = joy.y - joy.oy, d = Math.hypot(dx, dy); if (d > 6){ const k = Math.min(1, d / 50); mx = dx / d * k; my = dy / d * k; } if (d > 70){ joy.ox = joy.x - dx / d * 70; joy.oy = joy.y - dy / d * 70; } }
  if (keys.a || keys.arrowleft) mx -= 1; if (keys.d || keys.arrowright) mx += 1; if (keys.w || keys.arrowup) my -= 1; if (keys.s || keys.arrowdown) my += 1;
  const ml = Math.hypot(mx, my); if (ml > 1){ mx /= ml; my /= ml; }
  if (ml > .05){ h.dx = mx / (ml > 1 ? 1 : ml || 1); h.dy = my / (ml > 1 ? 1 : ml || 1); const n = Math.hypot(h.dx, h.dy) || 1; h.dx /= n; h.dy /= n; if (Math.abs(mx) > .1) h.face = mx > 0 ? 1 : -1; }
  const hs = h.spd * (h.slowT ? 1 / (1 + .65 * h.slowT) : 1); h.x += mx * hs * dt; h.y += my * hs * dt; h.moving = ml > .05; solid(h, h.r);
  if (h.inv > 0) h.inv -= dt; if (G.mul.regen) h.hp = Math.min(h.max, h.hp + G.mul.regen * dt);

  // spawning: gentle start, then waves
  const t = G.t; G.spawnT -= dt;
  if (!G.bossOn && t < ROUND){
    const rate = (map.idx < 3 ? .6 : .7) + t / (map.idx < 3 ? 36 : 32) + (Math.sin(t / 9) > .8 ? 2.5 : 0); // bursts every ~so often
    if (G.spawnT <= 0){ G.spawnT = 1 / rate; const r = Math.random(); const tier = t < 40 ? 0 : t < 90 ? (r < .75 ? 0 : 1) : t < 160 ? (r < .5 ? 0 : r < .85 ? 1 : 2) : (r < .35 ? 0 : r < .65 ? 1 : r < .9 ? 2 : 3); spawnEnemy(tier); }
    if (t > 20 && Math.floor(t) % 30 === 0 && Math.floor(t - dt) % 30 !== 0){ // ring wave
      const n = 10 + Math.floor(t / 10); for (let i = 0; i < n; i++){ const e = spawnEnemy(t < 120 ? 0 : 1); if (e){ const a = i / n * 6.283, d = Math.hypot(VW, VH) * .55; const q = spawnPoint(a, d); e.x = q[0]; e.y = q[1]; solid(e, e.r); } }
      banner(TX('swarm')); }
    G.eliteT -= dt; if (G.eliteT <= 0){ G.eliteT = 45; spawnEnemy(Math.min(3, 1 + Math.floor(t / 100)), { elite:true }); }
  }
  if (!G.bossWarned && t >= BOSS_AT){ G.bossWarned = true; banner(TX('boss_warn')); G.shake = 8; }
  if (!G.bossOn && !G.boss && G.bossWarned && t >= BOSS_AT + 4 && !G.bossDone){ G.bossDone = true; spawnBoss(); }

  gridBuild();
  worldUpdate(dt); if (G.over) return;
  fireWeapons(dt);

  // orbit hooks damage
  if (G.weps.orbit){ const O = orbitInfo(); G.orbA = (G.orbA || 0) + dt * O.spd; G.orbHit = G.orbHit || new Map();
    for (let i = 0; i < O.n; i++){ const a = G.orbA + i / O.n * 6.283, ox = h.x + Math.cos(a) * O.R, oy = h.y + Math.sin(a) * O.R;
      near(ox, oy, 30, e => { if ((e.x - ox) ** 2 + (e.y - oy) ** 2 < (e.r + 12) ** 2){ const last = G.orbHit.get(e) || 0; if (G.t - last > .35){ G.orbHit.set(e, G.t); const d = Math.hypot(e.x - h.x, e.y - h.y) || 1; hurtEnemy(e, O.dmg, (e.x - h.x) / d, (e.y - h.y) / d, Math.random() < .1); } } }); } }

  // projectiles
  for (const p of G.pr){ if (p.dead) continue;
    if (p.kind === 'bomb'){ p.t += dt; const k = Math.min(1, p.t / p.dur); p.x = p.sx + (p.tx - p.sx) * k; p.y = p.sy + (p.ty - p.sy) * k; p.z = Math.sin(k * Math.PI) * 60;
      if (k >= 1){ p.dead = true; near(p.x, p.y, p.R + 40, e => { const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < p.R + e.r) hurtEnemy(e, p.dmg, (e.x - p.x) / (d || 1), (e.y - p.y) / (d || 1), Math.random() < .1); }); G.fx.push({ x:p.x, y:p.y, vx:0, vy:0, t:.3, max:.3, col:'ring', s:p.R }); burst(p.x, p.y, 12, '#ffb03d', 200); G.shake = Math.max(G.shake, 4); snd('boom'); }
      continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0){ p.dead = true; continue; }
    near(p.x, p.y, p.r + 34, e => { if ((e.x - p.x) ** 2 + (e.y - p.y) ** 2 < (e.r + p.r) ** 2){ if (p.hits){ if (p.hits.has(e)) return; p.hits.add(e); } const v = Math.hypot(p.vx, p.vy) || 1; hurtEnemy(e, p.dmg, p.vx / v, p.vy / v, Math.random() < .12); if (!p.pierce){ p.dead = true; return false; } } }); }

  // enemies
  for (const e of G.en){ if (e.dead) continue; e.wob += dt * 8; if (e.flash > 0) e.flash -= dt;
    let dx = h.x - e.x, dy = h.y - e.y; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    if (e.boss && G.buff.freeze <= 0){ e.dashT -= dt; if (e.dashT <= 0 && !e.dash){ e.dash = .7; e.dashT = 5; e.ddx = dx; e.ddy = dy; banner(TX('dash')); } if (e.dash > 0){ e.dash -= dt; e.x += e.ddx * 380 * dt; e.y += e.ddy * 380 * dt; if (e.dash <= 0) e.dash = 0; } }
    const frozen = G.buff.freeze > 0 && !e.boss; if (e.slowT > 0) e.slowT -= dt; const sp = e.spd * (e.slowT > 0 ? .5 : 1);
    if (e.kb > 0){ e.kb -= dt; e.x += e.kx * dt; e.y += e.ky * dt; } else if (!frozen){ e.x += dx * sp * dt; e.y += dy * sp * dt; }
    // push apart from neighbours (cheap, few checks)
    let px = 0, py = 0, c = 0; near(e.x, e.y, e.r * 2, o => { if (o === e || c > 4) return; const ox = e.x - o.x, oy = e.y - o.y, dd = ox * ox + oy * oy, rr = (e.r + o.r) * .9; if (dd < rr * rr && dd > .01){ const k = (rr - Math.sqrt(dd)) / rr; px += ox * k; py += oy * k; c++; } });
    if (!e.boss){ e.x += px * .5; e.y += py * .5; } solid(e, e.r);
    // touch the hero
    if (frozen) continue;
    if (d < e.r + h.r * .8 && h.inv <= 0){ h.hp -= Math.max(2, e.dmg - (h.armor || 0)); h.inv = .5; G.shake = Math.max(G.shake, 6); snd('hurt'); App.vib(25); burst(h.x, h.y, 8, '#ff4d4d', 160); if (h.hp <= 0){ h.hp = 0; gameOver(false); return; } }
    // recycle far-away small ones (keeps the swarm around you)
    if (!e.boss && !e.elite && d > Math.hypot(VW, VH) * 1.2){ const a = Math.random() * 6.283, R = Math.hypot(VW, VH) * .58; const q = spawnPoint(a, R); e.x = q[0]; e.y = q[1]; solid(e, e.r); }
  }
  G.en = G.en.filter(e => { if (e.dead){ pools.en.push(e); return false; } return true; });
  G.pr = G.pr.filter(p => { if (p.dead){ pools.pr.push(p); return false; } return true; });

  // gems
  const mag = G.mul.mag;
  for (const g of G.gem){ if (g.dead) continue; const dx = h.x - g.x, dy = h.y - g.y, d = Math.hypot(dx, dy) || 1;
    if (d < mag || g.pull){ g.pull = true; const s = 420 + (G.t % 1) * 0; g.x += dx / d * s * dt; g.y += dy / d * s * dt; } else { g.x += g.vx * dt; g.y += g.vy * dt; g.vx *= .9; g.vy *= .9; }
    if (d < h.r + 6){ g.dead = true; if (g.kind === 'coin'){ G.gold += g.val; } else if (g.kind === 'power') usePower(rndPower()); else gainXp(g.xp); snd('pick'); } }
  G.gem = G.gem.filter(g => { if (g.dead){ pools.gem.push(g); return false; } return true; });
  if (G.gem.length > 400){ // merge the oldest far gems into one big one
    let sum = 0; const keep = []; for (const g of G.gem){ if (g.kind === 'xp' && !g.pull && keep.length > 300){ sum += g.xp; pools.gem.push(g); } else keep.push(g); } G.gem = keep; if (sum) dropGem(h.x + rnd(-200, 200), h.y + rnd(-200, 200), sum); }

  // chests from elites: walk over to open → instant level-up
  for (const c of G.chests){ c.t += dt; if (!c.dead && Math.hypot(c.x - h.x, c.y - h.y) < h.r + 22){ c.dead = true; G.gold += 10; burst(c.x, c.y, 30, '#ffd84a', 260); banner(TX('chest')); levelUp(true); } }
  G.chests = G.chests.filter(c => !c.dead);

  // effects
  for (const f of G.fx){ f.t -= dt; f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .92; f.vy *= .92; }
  G.fx = G.fx.filter(f => { if (f.t <= 0){ if (f.col !== 'ring') pools.fx.push(f); return false; } return true; });
  for (const n of G.num){ n.t -= dt; n.y -= 40 * dt; }
  G.num = G.num.filter(n => { if (n.t <= 0){ pools.num.push(n); return false; } return true; });
  for (const b of G.bolts) b.t -= dt; G.bolts = G.bolts.filter(b => b.t > 0);
  if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 40);
  if (G.wonT > 0){ G.wonT -= dt; if (G.wonT <= 0) gameOver(true); }
}

/* ================= draw ================= */
function draw(){
  const h = G.hero; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  // camera with a small lead in the move direction
  G.cam.x += (h.x - G.cam.x) * .18; G.cam.y += (h.y - G.cam.y) * .18;
  const sx = (Math.random() - .5) * G.shake, sy = (Math.random() - .5) * G.shake;
  const ox = Math.round(VW / 2 - G.cam.x + sx), oy = Math.round(VH / 2 - G.cam.y + sy);
  // floor
  cx.clearRect(0, 0, VW, VH); floorTo(ox, oy);
  cx.save(); cx.translate(ox, oy);
  const L = G.cam.x - VW / 2 - 60, R = G.cam.x + VW / 2 + 60, T = G.cam.y - VH / 2 - 60, B = G.cam.y + VH / 2 + 60;
  const vis = o => o.x > L && o.x < R && o.y > T && o.y < B;

  // aura
  const P = sprites(); drawWorldUnder(P, vis); if (G.weps.aura){ const r = auraR(); cx.drawImage(P.aura, h.x - r, h.y - r, r * 2, r * 2); }
  // gems
  for (const g of G.gem){ if (!vis(g)) continue; if (g.kind === 'power'){ cx.font = '22px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('🔮', g.x, g.y + Math.sin(G.t * 6) * 3); continue; } blit(g.kind === 'coin' ? P.coin : g.xp >= 20 ? P.g3 : g.xp >= 4 ? P.g2 : P.g1, g.x, g.y); }
  drawRocks();
  // chests
  for (const c of G.chests) blit(P.gift, c.x, c.y + Math.sin(c.t * 5) * 3);
  // enemies (shadow then token)
  for (const e of G.en){ if (e.dead || !vis(e)) continue; const s = e.tok.n.width / DPR, w = 1 + Math.sin(e.wob) * .04;
    cx.drawImage(e.flash > 0 ? e.tok.w : e.tok.n, e.x - s / 2 * w, e.y - s / 2 / w - (e.boss ? 0 : Math.abs(Math.sin(e.wob * .5)) * 3), s * w, s * 1.12 / w);
    if (G.buff.freeze > 0 && !e.boss){ cx.fillStyle = 'rgba(150,220,255,.4)'; cx.beginPath(); cx.arc(e.x, e.y, e.r, 0, 7); cx.fill(); }
    if ((e.elite) && e.hp < e.max){ cx.fillStyle = '#000'; cx.fillRect(e.x - e.r, e.y - e.r - 10, e.r * 2, 5); cx.fillStyle = '#ffd84a'; cx.fillRect(e.x - e.r, e.y - e.r - 10, e.r * 2 * e.hp / e.max, 5); } }
  // projectiles
  for (const p of G.pr){ if (p.dead || !vis(p)) continue;
    if (p.kind === 'harpoon'){ const v = Math.hypot(p.vx, p.vy) || 1, ux = p.vx / v, uy = p.vy / v; cx.strokeStyle = '#000'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(p.x - ux * p.len, p.y - uy * p.len); cx.lineTo(p.x + ux * 6, p.y + uy * 6); cx.stroke(); cx.strokeStyle = p.col; cx.lineWidth = 3; cx.stroke(); continue; }
    if (p.kind === 'bomb'){ cx.fillStyle = 'rgba(0,0,0,.25)'; cx.beginPath(); cx.arc(p.x, p.y, 8, 0, 7); cx.fill(); cx.fillStyle = '#2b2b2b'; cx.strokeStyle = '#000'; cx.lineWidth = 2; cx.beginPath(); cx.arc(p.x, p.y - p.z, 9, 0, 7); cx.fill(); cx.stroke(); cx.fillStyle = '#ff7a3d'; cx.beginPath(); cx.arc(p.x + 5, p.y - p.z - 8, 3, 0, 7); cx.fill(); continue; }
    cx.fillStyle = '#000'; cx.beginPath(); cx.arc(p.x, p.y, p.r + 2, 0, 7); cx.fill(); cx.fillStyle = p.col; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
  drawWorldOver();
  // orbit hooks
  if (G.weps.orbit){ const O = orbitInfo(); cx.strokeStyle = 'rgba(255,157,224,.35)'; cx.lineWidth = 2; cx.beginPath(); cx.arc(h.x, h.y, O.R, 0, 7); cx.stroke();
    for (let i = 0; i < O.n; i++){ const a = G.orbA + i / O.n * 6.283, x = h.x + Math.cos(a) * O.R, y = h.y + Math.sin(a) * O.R; cx.save(); cx.translate(x, y); cx.rotate(a + 1.6); blit(P.hook, 0, 0); cx.restore(); } }
  // hero
  const bob = h.moving ? Math.sin(G.t * 14) * 2.5 : 0, hs = h.tok.width / DPR;
    if (!(h.inv > 0 && Math.floor(G.t * 20) % 2)) cx.drawImage(h.tok, h.x - hs / 2, h.y - hs / 2 + bob - 4, hs, h.tok.height / DPR);
  // direction arrow
  cx.fillStyle = '#ffd84a'; cx.strokeStyle = '#000'; cx.lineWidth = 2; const ax = h.x + h.dx * (h.r + 14), ay = h.y + h.dy * (h.r + 14), an = Math.atan2(h.dy, h.dx);
  cx.save(); cx.translate(ax, ay); cx.rotate(an); cx.beginPath(); cx.moveTo(8, 0); cx.lineTo(-5, -6); cx.lineTo(-5, 6); cx.closePath(); cx.fill(); cx.stroke(); cx.restore();
  // hero hp
  cx.fillStyle = '#000'; cx.fillRect(h.x - 24, h.y + h.r + 8, 48, 7); cx.fillStyle = h.hp / h.max > .35 ? '#5be37a' : '#ff4d4d'; cx.fillRect(h.x - 23, h.y + h.r + 9, 46 * h.hp / h.max, 5);
  // bolts
  for (const b of G.bolts){ cx.strokeStyle = 'rgba(127,216,255,' + (b.t / .18) + ')'; cx.lineWidth = 4; cx.beginPath(); b.pts.forEach((p, i) => { const jx = i ? rnd(-6, 6) : 0, jy = i ? rnd(-6, 6) : 0; i ? cx.lineTo(p[0] + jx, p[1] + jy) : cx.moveTo(p[0], p[1]); }); cx.stroke(); cx.strokeStyle = '#fff'; cx.lineWidth = 1.5; cx.stroke(); }
  // particles
  for (const f of G.fx){ if (f.col === 'ring'){ const k = 1 - f.t / f.max; cx.strokeStyle = 'rgba(255,190,80,' + (1 - k) + ')'; cx.lineWidth = 6 * (1 - k) + 1; cx.beginPath(); cx.arc(f.x, f.y, f.s * (.4 + k * .7), 0, 7); cx.stroke(); continue; }
    if (!vis(f)) continue; cx.globalAlpha = Math.max(0, f.t / f.max); cx.fillStyle = f.col; cx.fillRect(f.x - f.s / 2, f.y - f.s / 2, f.s, f.s); }
  cx.globalAlpha = 1;
  // damage numbers
  cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineWidth = 3; cx.strokeStyle = '#000';
  for (const n of G.num){ cx.globalAlpha = Math.min(1, n.t * 3); cx.font = (n.crit ? '700 20px ' : '700 14px ') + 'Fredoka, sans-serif'; cx.fillStyle = n.crit ? '#ffd84a' : '#fff'; cx.strokeText(n.v, n.x, n.y); cx.fillText(n.v, n.x, n.y); }
  cx.globalAlpha = 1; cx.restore();
  // off-screen boss arrow
  if (G.boss){ const b = G.boss, dx = b.x - G.cam.x, dy = b.y - G.cam.y; if (Math.abs(dx) > VW / 2 || Math.abs(dy) > VH / 2){ const a = Math.atan2(dy, dx), k = Math.min((VW / 2 - 30) / Math.abs(Math.cos(a) || .001), (VH / 2 - 40) / Math.abs(Math.sin(a) || .001)); cx.save(); cx.translate(VW / 2 + Math.cos(a) * k, VH / 2 + Math.sin(a) * k); cx.rotate(a); cx.fillStyle = '#ff3d6e'; cx.strokeStyle = '#000'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(16, 0); cx.lineTo(-10, -12); cx.lineTo(-10, 12); cx.closePath(); cx.fill(); cx.stroke(); cx.restore(); } }
  // joystick ghost
  if (joy.on){ cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 3; cx.beginPath(); cx.arc(joy.ox, joy.oy, 50, 0, 7); cx.stroke(); cx.fillStyle = 'rgba(255,255,255,.45)'; const dx = joy.x - joy.ox, dy = joy.y - joy.oy, d = Math.hypot(dx, dy), k = d > 50 ? 50 / d : 1; cx.beginPath(); cx.arc(joy.ox + dx * k, joy.oy + dy * k, 22, 0, 7); cx.fill(); }
  else if (G.t < 6){ cx.fillStyle = 'rgba(255,255,255,' + (.7 + Math.sin(G.t * 5) * .3) + ')'; cx.font = '700 18px Fredoka, sans-serif'; cx.textAlign = 'center'; cx.lineWidth = 4; cx.strokeStyle = '#000'; const s = G.t < 3 ? TX('tip1') : TX('tip2'); const fw = cx.measureText(s).width; if (fw > VW - 24) cx.font = '700 ' + Math.floor(18 * (VW - 24) / fw) + 'px Fredoka, sans-serif'; cx.strokeText(s, VW / 2, VH - 90); cx.fillText(s, VW / 2, VH - 90); }
  // low hp vignette
  if (h.hp / h.max < .3){ cx.globalAlpha = .75 + Math.sin(G.t * 6) * .25; cx.drawImage(P.vig, -VW * .1, -VH * .1, VW * 1.2, VH * 1.2); cx.globalAlpha = 1; }
}

function floorTo(ox, oy){ const fw = A.floor.width, fh = A.floor.height; if (floorEl._url !== A.floorUrl){ floorEl._url = A.floorUrl; floorEl.dataset.m = map.id; floorEl.style.backgroundImage = 'url(' + A.floorUrl + ')'; floorEl.style.backgroundSize = fw + 'px ' + fh + 'px'; }
  const w = VW + fw * 2, h = VH + fh * 2; if (floorEl._w !== w || floorEl._h !== h){ floorEl._w = w; floorEl._h = h; floorEl.style.width = w + 'px'; floorEl.style.height = h + 'px'; }
  const x = ((ox % fw) + fw) % fw - fw, y = ((oy % fh) + fh) % fh - fh; floorEl.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)'; }
/* sprites drawn once and reused */
function sprite(w, h, fn){ const c = document.createElement('canvas'); c.width = Math.ceil(w * DPR); c.height = Math.ceil(h * DPR); const g = c.getContext('2d'); g.scale(DPR, DPR); fn(g); return c; }
let SPR = null;
function sprites(){ if (SPR && SPR.dpr === DPR) return SPR; SPR = { dpr:DPR };
  SPR.aura = sprite(200, 200, g => { const gr = g.createRadialGradient(100, 100, 30, 100, 100, 100); gr.addColorStop(0, 'rgba(255,120,40,0)'); gr.addColorStop(.75, 'rgba(255,110,40,.18)'); gr.addColorStop(1, 'rgba(255,170,60,.5)'); g.fillStyle = gr; g.beginPath(); g.arc(100, 100, 100, 0, 7); g.fill(); });
  const emo = (ch, px) => sprite(px * 1.3, px * 1.3, g => { g.font = px + 'px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, px * .65, px * .7); });
  SPR.hook = emo('🪝', 24); SPR.gift = emo('🎁', 30);
  SPR.vig = sprite(200, 400, g => { const gr = g.createRadialGradient(100, 200, 80, 100, 200, 240); gr.addColorStop(0, 'rgba(255,0,40,0)'); gr.addColorStop(1, 'rgba(255,0,40,.55)'); g.fillStyle = gr; g.fillRect(0, 0, 200, 400); });
  SPR.shadow = sprite(60, 20, g => { g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(30, 10, 28, 9, 0, 0, 7); g.fill(); });
  const gem = (r, col) => sprite(r * 2 + 4, r * 2 + 4, g => { g.fillStyle = col; g.beginPath(); g.arc(r + 2, r + 2, r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(r + 2 - r * .35, r + 2 - r * .35, r * .35, 0, 7); g.fill(); });
  SPR.g1 = gem(5, '#c8f6ff'); SPR.g2 = gem(7, '#7fe3ff'); SPR.g3 = gem(9, '#ff6bd6');
  SPR.coin = sprite(16, 16, g => { g.fillStyle = '#ffd84a'; g.strokeStyle = '#8a5a00'; g.lineWidth = 2; g.beginPath(); g.arc(8, 8, 6, 0, 7); g.fill(); g.stroke(); });
  return SPR; }
const blit = (c, x, y) => { const w = c.width / DPR, h = c.height / DPR; cx.drawImage(c, x - w / 2, y - h / 2, w, h); };
/* ================= HUD ================= */
let hudT = 0;
function updHud(){ $('xpfill').style.width = (G.xp / G.need * 100) + '%'; $('lvl').textContent = U.lv + ' ' + G.lv; $('kills').textContent = G.kills; $('gold').textContent = G.gold;
  const s = Math.max(0, Math.floor(G.t)); $('timer').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  if (G.boss) $('bossFill').style.width = Math.max(0, G.boss.hp / G.boss.max * 100) + '%'; }
function drawWeps(){ $('weps').innerHTML = Object.keys(G.weps).map(k => '<span>' + WEPS[k].ic + '<i>' + G.weps[k] + '</i></span>').join('') + Object.keys(G.pass).map(k => '<span style="opacity:.85">' + PASS[k].ic + '<i>' + G.pass[k] + '</i></span>').join(''); }

/* ================= level up ================= */
let lvQueue = 0;
function levelUp(chest){ lvQueue++; snd('lvl'); burst(G.hero.x, G.hero.y, 30, '#8a5cff', 260); if (!$('lvup').classList.contains('on')) showCards(chest); }
function options(){
  const o = [], nW = Object.keys(G.weps).length;
  for (const k in WEPS){ const L = G.weps[k] || 0; if (L >= MAX_LV) continue; if (!L && nW >= MAX_WEPS) continue; o.push({ k, w:true, L, wgt:L ? 3 : 2 }); }
  for (const k in PASS){ const L = G.pass[k] || 0; if (L >= PASS_MAX) continue; o.push({ k, w:false, L, wgt:1.4 }); }
  const pick = []; while (pick.length < 3 && o.length){ const tot = o.reduce((a, b) => a + b.wgt, 0); let r = Math.random() * tot, i = 0; for (; i < o.length - 1; i++){ r -= o[i].wgt; if (r <= 0) break; } pick.push(o.splice(i, 1)[0]); }
  return pick;
}
function showCards(){
  G.paused = true; joy.on = false; const ops = options(); const box = $('cards'); box.innerHTML = '';
  if (!ops.length){ G.gold += 20; lvQueue = 0; G.paused = false; return; }
  ops.forEach((op, i) => { const D = op.w ? WEPS[op.k] : PASS[op.k], b = document.createElement('button'); b.className = 'card' + (op.L ? '' : ' new'); b.style.animationDelay = (i * .07) + 's';
    const desc = op.w ? (op.L ? D.lv[op.L - 1] : D.d) : D.d;
    b.innerHTML = '<div class="ic" style="background:' + D.col + '">' + D.ic + '</div><div><b>' + D.name + '<em>' + (op.L ? U.lv + ' ' + (op.L + 1) : U.new) + '</em></b><small>' + desc + '</small></div>';
    b.onclick = () => { op.w ? addWep(op.k) : addPass(op.k); lvQueue--; if (lvQueue > 0) showCards(); else { $('lvup').classList.remove('on'); G.paused = false; last = performance.now(); } };
    box.appendChild(b); });
  $('lvup').classList.add('on');
}

/* ================= flow ================= */
function gameOver(won){
  if (G.over) return; G.over = true; G.paused = true; joy.on = false;
  const s = Math.floor(G.t), best = store.get('best-' + map.id, { t:0, k:0 });
  const nb = { t:Math.max(best.t, won ? ROUND : s), k:Math.max(best.k, G.kills) }; store.set('best-' + map.id, nb);
  const bonus = won ? 80 + map.idx * 20 : 0, earned = Math.round((G.gold + Math.floor(G.kills / 25) + bonus) * (G.mul.gold || 1)); G.earned = earned;
  gold.add(earned);
  let unlocked = null; if (won){ const dn = doneSet(); if (!dn.has(map.id)){ dn.add(map.id); store.set('done', [...dn]); App.stat('map' + (map.idx + 1)); if (MAPS[map.idx + 1]) unlocked = MAPS[map.idx + 1]; } }
  $('over').classList.toggle('victory', won);
  $('overTitle').textContent = won ? TX('win') : TX('lose');
  $('overSub').textContent = won ? TX('win_sub', { b:map.boss }) + (unlocked ? TX('new_map', { m:unlocked.name }) : '') : TX('lose_sub');
  $('overStats').innerHTML = [
    ['⏱️', TX('st_time'), Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')],
    ['💀', TX('st_kills'), G.kills],
    ['⭐', TX('st_lv'), G.lv],
    ['💰', TX('st_gold'), `🪙 <gold-count>${earned}</gold-count>`]
  ].map(([icon, label, value]) => `<div><span aria-hidden="true">${icon}</span> ${label}<b>${value}</b></div>`).join('');
  $('reviveBtn').style.display = (!won && !G.revived) ? '' : 'none';
  $('x2Btn').style.display = earned > 0 ? '' : 'none'; $('x2Btn').disabled = false; $('x2Btn').textContent = TX('rw_x2');
  App.runEnded();
  $('over').classList.add('on');
}
// a rewarded ad doubles the gold of this run (once)
$('x2Btn').onclick = async () => { const b = $('x2Btn'); if (!G || !G.over) return; b.disabled = true; const ok = await App.rewardAd(); if (!ok){ b.disabled = false; App.toast(TX('rw_fail')); return; }
  gold.add(G.earned); G.earned *= 2; b.style.display = 'none'; App.stat('x2'); App.toast(TX('x2_ok')); snd('lvl');
  const st = $('overStats').querySelectorAll('b'); if (st[3]) st[3].textContent = '🪙 ' + G.earned; };
$('reviveBtn').onclick = async () => { const b = $('reviveBtn'); b.disabled = true; b.textContent = TX('ad_play');
  const ok = await App.rewardAd();
  b.disabled = false; b.textContent = TX('revive');
  if (!ok){ b.textContent = TX('ad_fail'); setTimeout(() => { b.textContent = TX('revive'); }, 2200); return; }
  if (!G || !G.over) return;
  G.revived = true; G.over = false; G.paused = false; gold.add(-G.earned); const h = G.hero; h.hp = h.max; h.inv = 2.5;
  near(h.x, h.y, 260, e => { if (!e.boss){ const d = Math.hypot(e.x - h.x, e.y - h.y) || 1; e.kb = .4; e.kx = (e.x - h.x) / d * 600; e.ky = (e.y - h.y) / d * 600; } }); G.fx.push({ x:h.x, y:h.y, vx:0, vy:0, t:.5, max:.5, col:'ring', s:260 });
  $('over').classList.remove('on'); last = performance.now(); banner(TX('revived')); };
function start(){ App.stat('run'); $('shop').classList.remove('on'); $('menu').classList.remove('on'); $('over').classList.remove('on'); $('pause').classList.remove('on'); newRun(); last = performance.now(); }
function toMenu(){ G = null; $('hud').style.display = 'none'; ['over', 'pause', 'lvup'].forEach(id => $(id).classList.remove('on')); $('menu').classList.add('on'); renderMenu(); }
function togglePause(){ if (!G || G.over || $('lvup').classList.contains('on')) return; G.paused = !G.paused; $('pause').classList.toggle('on', G.paused); last = performance.now(); }
$('againBtn').onclick = () => App.betweenRuns(start); $('homeBtn').onclick = () => App.betweenRuns(toMenu); $('quitBtn').onclick = toMenu; $('resumeBtn').onclick = togglePause; $('pauseBtn').onclick = togglePause;
document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.paused && !G.over) togglePause(); });

/* ================= menu ================= */
async function renderMenu(){
  const dn = doneSet(); Screens.topbar(); $('mapCount').textContent = '· ' + TX('done', { a:dn.size, b:MAPS.length });
  const sc = $('maps').scrollLeft;
  $('maps').innerHTML = MAPS.map((m, i) => { const open = isOpen(m); return '<button class="mapc' + (m === map ? ' on' : '') + (open ? '' : ' lock') + '" aria-pressed="' + (m === map) + '" data-i="' + i + '" style="background-image:url(maps/card-' + m.id + '.webp)">' + (dn.has(m.id) ? '<i>🏆</i>' : open ? '' : '<i>🔒</i>') + '<span>' + m.name + '</span></button>'; }).join('');
  $('maps').scrollLeft = sc;
  $('maps').querySelectorAll('.mapc').forEach(b => b.onclick = async () => { map = MAPS[+b.dataset.i]; store.set('map', map.idx); await prep(); renderMenu(); });
  if (!renderMenu.did){ renderMenu.did = true; requestAnimationFrame(() => { const on = $('maps').querySelector('.on'); if (on) $('maps').scrollLeft = on.offsetLeft - $('maps').firstElementChild.offsetLeft; }); }
  const open = isOpen(map), P = POOLS[map.pool];
  $('mapInfo').innerHTML = `
    <b>${map.name}</b>
    <span>👑 ${U.i_boss}: ${map.boss}</span>
    <span>${map.strike} ${U.i_trap}: ${P.name}</span>
    <span>${U.i_diff} <strong>${'★'.repeat(1 + Math.floor(map.idx / 5))}</strong></span>`;
  const caps = await capUrls(map);
  $('caps').innerHTML = map.caps.map((n, i) => {
    const owned = capOwned(map, i);
    return `<button class="capc${i === capI ? ' on' : ''}${owned ? '' : ' lock'}" data-i="${i}"
      aria-pressed="${i === capI}" aria-label="${n} ${owned ? WEPS[START_WEP[i]].name : '🔒 🪙 ' + map.capCost[i]}"
      style="background-image:url(${caps[i]})"><i>${owned ? WEPS[START_WEP[i]].ic : '🔒'}</i></button>`;
  }).join('');
  $('caps').querySelectorAll('.capc').forEach(b => b.onclick = () => { capI = +b.dataset.i; store.set('cap', capI); renderMenu(); });
  const W = WEPS[START_WEP[capI]], own = capOwned(map, capI);
  $('capInfo').innerHTML = `
    <img alt="" src="${caps[capI]}">
    <div><b>${map.caps[capI]}</b>${own ? '' : '<strong>🔒 🪙 ' + map.capCost[capI] + '</strong>'}
    <span>${W.ic} ${W.name}</span>${W.d}</div>`;
  const cost = own ? 0 : map.capCost[capI], rich = gold.get() >= cost;
  $('playBtn').disabled = !open || (!own && !rich); $('playBtn').classList.toggle('buy', open && !own);
  $('playBtn').textContent = !open ? TX('locked', { m:MAPS[map.idx - 1].name }) : own ? TX('play') : rich ? TX('cap_buy', { n:cost }) : TX('cap_poor') + ' · 🪙 ' + cost;
  $('playBtn').style.fontSize = open && own ? '' : '16px';
  const best = store.get('best-' + map.id, null); $('best').textContent = best ? TX('best', { t:Math.floor(best.t / 60) + ':' + String(best.t % 60).padStart(2, '0'), k:best.k }) : '';
}
function renderShop(){
  const g = gold.get(); $('shopGold').textContent = g;
  $('ups').innerHTML = UPS.map(u => { const l = upLv(u.k), maxed = l >= u.max, c = upCost(u, l);
    return `<button class="card${maxed ? ' complete' : ''}" data-k="${u.k}" ${maxed || g < c ? 'disabled' : ''}>
      <div class="ic">${u.ic}</div>
      <div class="upgradeInfo"><b>${u.name}</b><small>${u.d}</small>
        <div class="steps"><em>${l} / ${u.max}</em>${Array.from({ length:u.max }, (_, i) => i < l ? '<i class="filled"></i>' : '<i></i>').join('')}</div>
      </div>
      <span class="cost">${maxed ? U.maxed : '🪙 ' + c}</span>
    </button>`;
  }).join('');
  $('ups').querySelectorAll('.card').forEach(b => b.onclick = () => { const u = UPS.find(x => x.k === b.dataset.k), l = upLv(u.k), c = upCost(u, l), g2 = gold.get(); if (l >= u.max || g2 < c) return;
    gold.add(-c); const ups = store.get('ups', {}); ups[u.k] = l + 1; store.set('ups', ups); snd('lvl'); renderShop(); });
}
$('shopBtn').onclick = () => { renderShop(); $('shop').classList.add('on'); };
$('shopClose').onclick = () => { $('shop').classList.remove('on'); renderMenu(); };
const CAPURL = {};
async function capUrls(m){ if (CAPURL[m.id]) return CAPURL[m.id]; const a = ART[m.id], out = [];
  for (let i = 0; i < 5; i++){ const c = document.createElement('canvas'); c.width = 230; c.height = 250; c.getContext('2d').drawImage(a.pack, i * 230, 768, 230, 250, 0, 0, 230, 250); out.push(c.toDataURL('image/jpeg', .8)); }
  return CAPURL[m.id] = out; }
async function prep(){ A = await prepMap(map); }
$('playBtn').onclick = () => { if (!capOwned(map, capI)){ const id = map.capIds[capI], c = map.capCost[capI]; if (App.wallet.buyCap(id, c)){ snd('lvl'); App.stat('cap'); renderMenu(); } return; } snd('pick'); start(); };
// the phone's back button: the upgrade shop closes, a run pauses, then goes to the menu; on the menu the app goes to the background
App.onBack(() => {
  if ($('shop').classList.contains('on')){ $('shopClose').click(); return true; }
  if (G && !G.over){ if ($('lvup').classList.contains('on')) return true; if (!G.paused){ togglePause(); return true; } toMenu(); return true; }
  if (G && G.over){ toMenu(); return true; }
  return false; });
App.wallet.onChange(() => { if (!G) renderMenu(); });

/* ================= loop ================= */
let last = performance.now(), menuT = 0, SPEED = 1;
function frame(now){
  requestAnimationFrame(frame);
  let dt = Math.min(.05, (now - last) / 1000); last = now;
  if (G && !G.paused){ dt *= G.slow; if (G.slow < 1) G.slow = Math.min(1, G.slow + dt * .8); for (let i = 0; i < SPEED && G && !G.paused; i++) update(dt); if (!G) return; hudT -= dt; if (hudT <= 0){ hudT = .1; updHud(); drawMini(); drawBuffs(); } }
  if (G) draw(); else drawMenuBg(dt);
}
// menu background: the floor drifting with a few creatures
const drift = [];
function drawMenuBg(dt){ menuT += dt; cx.setTransform(DPR, 0, 0, DPR, 0, 0); if (!A) return;
  cx.clearRect(0, 0, VW, VH); floorTo(-menuT * 20, -menuT * 12);
  if (drift.length < 14){ const T = TIERS[Math.random() * 3 | 0]; drift.push({ x:Math.random() * VW, y:VH + 40, v:rnd(20, 60), tok:tok(A, A.enemies[Math.random() * 21 | 0], T.r + 6, map.col), w:Math.random() * 6 }); }
  for (const d of drift){ d.y -= d.v * dt; d.w += dt * 3; const s = d.tok.n.width / DPR; cx.globalAlpha = .55; cx.drawImage(d.tok.n, d.x + Math.sin(d.w) * 10 - s / 2, d.y - s / 2, s, d.tok.n.height / DPR); }
  cx.globalAlpha = 1; for (let i = drift.length - 1; i >= 0; i--) if (drift[i].y < -60) drift.splice(i, 1);
  cx.fillStyle = 'rgba(10,5,2,.45)'; cx.fillRect(0, 0, VW, VH); }

(async () => { try { await prep(); await renderMenu(); } catch (e) { $('loading').textContent = TX('load_fail'); return; } $('loading').remove(); requestAnimationFrame(frame); })();

// hooks for automated checks
window.__surv = { state:() => G, start, end:w => gameOver(!!w), levelUp, setT:t => { G.t = t; }, god:() => { G.hero.max = G.hero.hp = 1e6; }, pick:i => document.querySelectorAll('#cards .card')[i || 0].click(), joy, speed:n => { SPEED = n; } };
})();
