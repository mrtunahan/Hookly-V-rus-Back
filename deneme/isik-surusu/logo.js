// Germ Gang: the dark liquid that hangs from the top edge of the home screen and the shop, and in it the living logo. Both are drawn on one canvas (#akinti) that lies between the stage and the buttons:
// what the germs do on the stage (sise.js, guc.js) ends below it, so the logo, the player, the gems and the settings always stay free. A cork that flies up knocks against it.
'use strict';
const Logo = (() => {
const root = document.documentElement, $ = s => document.querySelector(s), cv = $('#akinti'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)'), quiet = () => calm.matches || Sivi.plain;
const BX = 16, BY = 94, BW = 1091, BH = 631, shape = new Path2D($('#i-logoY').getAttribute('d')), CREAM = '#fffaf0', TAU = Math.PI * 2; // the box of i-logo in index.html, and its outline
const cap = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), seg = (t, a, b) => cap((t - a) / (b - a)), soft = x => x * x * (3 - 2 * x), mix = (a, b, t) => a + (b - a) * t, blend = (a, b, t) => Tema.mix(a, b, t);
let W = 0, H = 0, D = 1, s = 1, C = null, old = null, turnAt = -99, T = 0, key = '', im = null, shop = false, at = { x:0, y:0 }, tilt = { x:0, v:0 }, hop = { x:0, v:0 }, kx = 0, blink = 2, look = [.15, .9], drops = [], away = false, came = -99;
// how deep it hangs: left, right, and between which two places it goes from the one to the other. In landscape the logo stands on the right, beside the flask
const deep = { a:0, b:0, x0:0, x1:1 }, lv = { a:{ x:0, v:0 }, b:{ x:0, v:0 } };
// the drops: place, half width, length, phase. Round ones on thin necks, like the edge of the other pages
const TALL = [[.04, 9.5, 62, 0], [.125, 6, 22, 2], [.215, 5, 9, 4], [.7, 6.5, 14, 5], [.79, 5, 7, 1], [.9, 7, 17, 3]], WIDE = [[.018, 8.5, 44, 0], [.052, 6, 17, 2], [.1, 5, 8, 4], [.33, 5.5, 9, 5], [.945, 5.5, 8, 1], [.978, 7, 24, 3]]; const LOW = [[.03, 6, 9, 0], [.5, 5, 5, 2], [.97, 6.5, 12, 3]]; let drip = TALL, long = 1; // in the laboratory the jars hang there

/* ---------- where it is ---------- */
// the shop and the laboratory have the liquid too, without the logo
const inShop = () => !$('#sayfa').hidden && ['magaza', 'atolye'].includes($('#sayfa').dataset.sayfa), inLab = () => inShop() && $('#sayfa').dataset.sayfa === 'atolye', seen = () => !$('#ana').hidden && $('#kur').hidden && ($('#sayfa').hidden || inShop());
// measures the page; sise.js asks too, before it places the flask and the colony
function place(){ const was = shop; shop = inShop(); if (was && !shop) came = T + .1; const wide = innerWidth >= innerHeight, head = $(shop ? '#sayfa .tepe' : '#menu .tepe').getBoundingClientRect(), r = $('#logo svg').getBoundingClientRect(); if (!head.width || !r.width) return false; const k = [shop && $('#sayfa').dataset.sayfa, innerWidth, innerHeight, devicePixelRatio, head.bottom, r.left, r.top, r.width].join(); if (k === key) return true;
  const w = innerWidth, first = !key || W !== w || H < 1; key = k; drip = inLab() ? wide ? WIDE.slice(-2) : LOW : wide ? WIDE : TALL; long = cap(innerHeight / 844, .42); deep.a = deep.b = head.bottom + (shop ? 4 : 2); deep.x0 = 0; deep.x1 = 1; if (wide){ deep.x1 = r.left - 6; deep.x0 = Math.min($('#vitrin').getBoundingClientRect().right + 4, deep.x1 - 60); } if (!shop){ deep.b = r.bottom + 14; if (!wide) deep.a = deep.b; }
  D = Math.min(devicePixelRatio || 1, 2); W = w; H = Math.ceil(Math.max(r.bottom + 14, head.bottom) + 100); const X = Math.round(W * D), Y = Math.round(H * D); if (cv.width !== X || cv.height !== Y){ cv.width = X; cv.height = Y; cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
  if (first){ lv.a.x = deep.a; lv.b.x = deep.b; lv.a.v = lv.b.v = 0; } if (s !== r.width / BW) im = null; s = r.width / BW; at = { x:r.left, y:r.top }; drops = []; return true; }

/* ---------- the liquid ---------- */
const depth = x => lv.a.x + (lv.b.x - lv.a.x) * soft(seg(x, deep.x0, deep.x1)), size = ([, , l, ph], t) => l * long + 6 * long * Math.sin(t * .8 + ph);
function edge(x, t){ const q = x / W, b = depth(x) + 5 * Math.sin(q * 6.2 + .4 + t * .35) + (Math.abs(q - .5) * 2) ** 3 * 9 - hop.x * 12 * Math.exp(-(((x - kx) / 62) ** 2)); let y = 0; for (const p of drip){ const r = p[1], d = Math.abs(x - p[0] * W), f = r * 2.4; if (d < r * .78) y = Math.max(y, size(p, t)); else if (d < r + f) y = Math.max(y, size(p, t) * .5 * (1 - (d - r * .78) / (f + r * .22)) ** 3); } return b + y; }
function hang(t, dy, col){ const n = W > 700 ? 3 : 2, p = new Path2D(); p.moveTo(0, -4); for (let x = 0; x <= W + n; x += n) p.lineTo(x, edge(x, t) + dy); p.lineTo(W, -4); g.fillStyle = col; g.fill(p); for (const p of drip){ const x = p[0] * W; g.beginPath(); g.ellipse(x, edge(x, t) + dy, p[1] * 1.12, p[1] * 1.3, 0, 0, TAU); g.fill(); } return p; }

/* ---------- the logo: cream letters, and the germ in the G whose colour runs through them and lets go again ---------- */
const PAD = 14, page = () => { const c = document.createElement('canvas'); c.width = Math.ceil((BW * s + PAD * 2) * D); c.height = Math.ceil((BH * s + PAD * 2) * D); return [c, c.getContext('2d')]; }, units = q => q.setTransform(s * D, 0, 0, s * D, (PAD - BX * s) * D, (PAD - BY * s) * D);
const layer = f => { const [c, q] = page(); units(q); f(q); return c; }, FIELD = new Path2D(); FIELD.rect(-400, -400, 2200, 1800);
function rims(q, up, down){ q.save(); q.clip(shape); for (const [x, y, col] of [[5, 11, up], [-4, -11, down]]){ const p = new Path2D(FIELD); p.addPath(shape, new DOMMatrix().translate(x, y)); q.fillStyle = col; q.fill(p, 'evenodd'); } q.restore(); }
function cut(){ const [wet, wq] = page(); im = { mask:layer(q => q.fill(shape)), word:layer(q => { q.fillStyle = CREAM; q.fill(shape); rims(q, '#ffffff', C.d2 + '55'); }), sheen:layer(q => rims(q, '#ffffff70', C.d1 + '66')), wet, wq }; }
function blob(q, r){ q.beginPath(); for (let i = 0; i <= 60; i++){ const a = i / 60 * TAU, R = r * (1 + .05 * Math.sin(a * 7 + T * 3) + .035 * Math.sin(a * 11 - T * 2)); q.lineTo(290 + Math.cos(a) * R, 390 + Math.sin(a) * R); } q.fill(); }
function eyes(){ const shut = blink < .15 ? Math.sin(blink / .15 * Math.PI) : 0; g.save(); g.translate((258 - BX) * s, (252 - BY) * s); g.scale(s, s); for (const e of [-39, 39]){ g.save(); g.translate(e + look[0] * 5, look[1] * 5); g.scale(1, 1 - .9 * shut); g.fillStyle = C.d0; g.beginPath(); g.ellipse(0, 0, 24, 30, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; for (const [x, y, r, k] of [[-3, -9, 10, 7], [9, 11, 5, 4]]){ g.beginPath(); g.arc(x + look[0] * k, y + look[1] * k, r, 0, TAU); g.fill(); } g.restore(); } g.restore(); }
function word(){ if (!im) cut(); const c = T % 9, own = c < 3 ? 0 : c < 5 ? soft(seg(c, 3, 5)) : c < 6.6 ? 1 : 1 - soft(seg(c, 6.6, 8.2)), R = mix(262, 1000, Math.max(own, old ? Math.sin(seg(T - turnAt, 0, 2.2) * Math.PI) : 0)) * soft(seg(T - came, .1, .7)), q = im.wq, pop = seg(T - came, 0, .42) - 1, k = 1 + 2.4 * pop ** 3 + 1.4 * pop ** 2;
  q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, im.wet.width, im.wet.height); units(q); q.fillStyle = blend(C.ad, '#ffffff', .42); blob(q, R + 26); q.fillStyle = C.ad; blob(q, R); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.drawImage(im.sheen, 0, 0); q.globalCompositeOperation = 'destination-in'; q.drawImage(im.mask, 0, 0);
  const w = BW * s, h = BH * s; g.save(); g.translate(at.x + w * .42, at.y + h); g.rotate(tilt.x * .04); g.scale(k * (1 - hop.x * .04), k * (1 + hop.x * .064)); g.translate(-w * .42, -h); for (const p of [im.word, im.wet]) g.drawImage(p, -PAD, -PAD, p.width / D, p.height / D); eyes(); g.restore(); }

function draw(){ const t = T - turnAt, ink = old && t < .4 ? blend(old.d0, C.d0, t / .4) : C.d0; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); hang(T * .8 + 1.9, 7, old && t < .4 ? blend(old.kor, C.kor, t / .4) : C.kor); const sea = hang(T, 0, ink);
  g.globalAlpha = .9; g.fillStyle = '#fff'; for (const p of drip) if (p[2] * long > 12){ const x = p[0] * W, r = p[1]; g.beginPath(); g.ellipse(x - r * .3, edge(x, T) - r * .2, r * .24, r * .46, .25, 0, TAU); g.fill(); } g.fillStyle = ink; for (const d of drops){ g.globalAlpha = 1 - seg(d.y, d.to - 26, d.to); g.beginPath(); g.ellipse(d.x, d.y, 4.6, 6.4, 0, 0, TAU); g.fill(); } g.globalAlpha = 1;
  if (shop || away || T < came) return; if (T - came > .8) return word(); g.save(); g.clip(sea); word(); g.restore(); } // as long as the liquid is still on its way down, the letters are only where it is already

/* ---------- clock ---------- */
const spring = (o, to, k, c, dt) => { o.v += (k * (to - o.x) - c * o.v) * dt; o.x += o.v * dt; }, still = (o, to) => Math.abs(o.x - to) < .3 && Math.abs(o.v) < 2;
function step(dt){ T += dt; if ((blink -= dt) < 0) blink = 1.6 + Math.random() * 3; spring(tilt, 0, 150, 7, dt); spring(hop, 0, 260, 9, dt); spring(lv.a, deep.a, 130, 15, dt); spring(lv.b, deep.b, 130, 15, dt); const c = T % 14, to = c % 7 < 4 ? [.15, .9] : [c > 7 ? 0 : -.9, .1]; for (const i of [0, 1]) look[i] += (to[i] - look[i]) * dt * 6;
  const p = drip[0], x = p[0] * W; if (drops.length < 2 && Math.random() < dt * .3 && still(lv.a, deep.a)) drops.push({ x, y:edge(x, T) - 4, v:0, to:Math.min(H, deep.a + 98) - 4 }); for (const d of drops){ d.v += 500 * dt; d.y += d.v * dt; } drops = drops.filter(d => d.y < d.to); }
let going = false, last = 0, drawn = 0, touched = 0, shown = '';
function wake(){ touched = performance.now(); if (going || !C) return; going = true; last = touched; requestAnimationFrame(tick); }
function tick(t){ const on = seen() && !document.hidden; if (cv.hidden === on) cv.hidden = !on; /* only when it changes: the page's watchers wake up at every mark of it */ if (!on || !place()){ going = false; return; } root.classList.add('akintili');
  const film = $('#intro'), fly = !film.hidden && film.classList.contains('titled'); if (away !== fly){ away = fly; if (!fly){ came = T - .42; old = null; kx = at.x + BW * s * .4; hop.v += 6; } } // the logo of the opening film lands in the liquid
  if (quiet()){ lv.a.x = deep.a; lv.b.x = deep.b; lv.a.v = lv.b.v = tilt.x = tilt.v = hop.x = hop.v = T = 0; blink = 2; look = [.15, .9]; drops = []; came = turnAt = -99; const k = key + C.d0 + C.d2 + away; if (k !== shown){ shown = k; draw(); } going = false; return; }
  shown = ''; requestAnimationFrame(tick); const real = Math.max(0, t - last) / 1000; last = t; const busy = T - turnAt < 2.4 || T - came < 1 || Math.abs(hop.v) + Math.abs(tilt.v) > .3 || !still(lv.a, deep.a) || !still(lv.b, deep.b); if (!busy && (t - drawn < 30 || t - touched > 6e4)) return;
  const dt = busy ? Math.min(.034, real) : Math.min(.05, (t - drawn) / 1000); drawn = t; step(dt); draw(); }

for (const e of ['resize', 'pointerdown']) addEventListener(e, wake, true); document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); }); calm.addEventListener('change', wake); if (document.fonts) document.fonts.ready.then(wake);
{ const eye = new MutationObserver(wake); eye.observe($('#ana'), { subtree:true, attributes:true, attributeFilter:['hidden', 'data-sayfa'] }); eye.observe($('#intro'), { attributes:true, attributeFilter:['hidden', 'class'] }); }
return { place, wake,
  // the colours of the page (Tema in ana.js). ad: the germ's own, light enough to be read in the dark liquid
  tint(c){ if (C && c.d0 === C.d0 && c.d2 === C.d2) return; old = C; let ad = c.d2; for (let t = .08; Tema.reads(ad, c.d0) < 4.5 && t < .6; t += .08) ad = blend(c.d2, '#ffffff', t); C = { ...c, ad }; im = null; turnAt = T; wake(); },
  // something hits it from below at x, f how hard
  bump(x, f = 1){ kx = x; hop.v += 7 * f; const m = at.x + BW * s * .42; if (!shop && Math.abs(x - m) < BW * s * .7) tilt.v += (x - m) / (BW * s) * -7 * f; },
  // how far down the liquid reaches over the flask, and the parts of the screen it covers
  get roof(){ return deep.a + 8; }, get covers(){ return [[-99, -99, W + 99, deep.a + 12], [deep.x0, -99, W + 99, deep.b + 12]]; } }; })();
