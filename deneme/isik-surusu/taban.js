// Germ Gang: the five tabs are five liquids that run side by side along the lower edge (#taban, a canvas behind the buttons of #sekme). Each keeps its own colour whatever germ is chosen, their borders sway,
// bubbles rise in them, and the one whose page is open swells up and carries its picture in a pale drop. The buttons themselves are ordinary ones: only their pictures are moved along.
'use strict';
const Taban = (() => {
const root = document.documentElement, nav = document.getElementById('sekme'), cv = document.getElementById('taban'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)'), quiet = () => calm.matches || Sivi.plain;
const SEA = { siralama:['#ffd9a8', '#ffb566', '#ff9f40'], cevrimici:['#c8f1ff', '#7bdcff', '#4cc6f8'], atolye:['#e4d8ff', '#c7b1ff', '#ad92fc'], magaza:['#c4f6e6', '#80e8c8', '#43d3a6'], etkinlikler:['#ffd6e4', '#ffadcc', '#ff8bb8'] }; // bubbles, rim, liquid
const OVER = 46, CREAM = '#fffaf0', TAU = Math.PI * 2, cap = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)); // OVER: how far the canvas reaches above the buttons
const tabs = [...nav.querySelectorAll('[data-s]')].map((b, i) => ({ b, i, pic:b.querySelector('svg'), c:SEA[b.dataset.s], up:0, uv:0, y:0, v:0, x:0, px:0, py:0, r:0 }));
let W = 0, H = 0, D = 1, T = 0, x0 = 0, gap = 1, small = 1, key = '', hits = [], bubbles = [];

const seen = () => !document.getElementById('ana').hidden && document.getElementById('kur').hidden && !document.querySelector('#sayfa.tam:not([hidden])'), open = p => p.b.getAttribute('aria-expanded') === 'true' ? 1 : 0;
function place(){ const k = [innerWidth, innerHeight, devicePixelRatio, nav.offsetHeight].join(); if (!nav.offsetWidth) return false; if (k === key) return true; key = k; W = nav.offsetWidth; H = nav.offsetHeight + OVER; D = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(W * D); cv.height = Math.round(H * D); cv.style.height = H + 'px'; small = innerHeight < 560 && W > innerHeight ? .55 : 1; bubbles = [];
  for (const p of tabs){ p.x = p.b.offsetLeft + p.b.offsetWidth / 2; p.pic.style.transform = ''; const a = p.pic.getBoundingClientRect(), n = nav.getBoundingClientRect(); p.px = a.left - n.left + a.width / 2; p.py = a.top - n.top + a.height / 2 + OVER; p.r = a.width * .66; } x0 = tabs[0].x; gap = tabs[1].x - x0; return true; }

const wave = (x, t) => 4.5 * Math.sin(x * .021 + t * .9) + 2.2 * Math.sin(x * .049 - t * 1.25), hit = x => hits.reduce((a, h) => a + 9 * Math.exp(-(((x - h.x) / (26 + h.t * 90)) ** 2)) * Math.cos(h.t * 11) * Math.exp(-h.t * 3.2), 0);
const top = (x, t) => { let y = OVER - 8 * small + (wave(x, t) - hit(x)) * small - (Math.abs(x / W - .5) * 2) ** 6 * 12 * small; for (const p of tabs) y -= p.up * (small < 1 ? 6 : 17) * Math.exp(-(((x - p.x) / (gap * .46)) ** 2)); return y; }; // the surface
const side = (i, y) => i ? x0 + (i - .5) * gap + 5.5 * Math.sin(y * .075 + T * 1.1 + i * 2) + 2.4 * Math.sin(y * .17 - T * 1.6 + i) : -4; // the border on the left of the liquid i
function draw(){ g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); for (const [dy, t, c] of [[-7, T * .8 + 2, 1], [0, T, 2]]) for (const p of tabs){ g.fillStyle = p.c[c]; g.beginPath(); const y0 = top(side(p.i, OVER), t) + dy; g.moveTo(side(p.i, H), H + 2); for (let y = H; y > y0; y -= 5) g.lineTo(side(p.i, y), y); for (let x = side(p.i, y0); x <= W + 4; x += 3) g.lineTo(x, top(x, t) + dy); g.lineTo(W + 4, H + 2); g.fill(); }
  for (const b of bubbles){ g.globalAlpha = b.a * .75; g.fillStyle = tabs[cap(Math.round((b.x - x0) / gap), 0, 4)].c[0]; g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fill(); } g.globalAlpha = 1;
  for (const p of tabs){ const y = -p.up * 7 * small + p.y + (quiet() ? 0 : 1.6 * Math.sin(T * 1.3 + p.i * 1.4)); p.pic.style.transform = `translateY(${y.toFixed(1)}px) rotate(${quiet() ? 0 : (5 * Math.sin(T * 1.1 + p.i * 2)).toFixed(1)}deg)`; const r = p.r * cap(p.up, 0, 1.15); if (r < 2) continue; g.fillStyle = CREAM; g.beginPath(); for (let i = 0; i <= 36; i++){ const q = i / 36 * TAU, R = r * (1 + .035 * Math.sin(q * 2 + T * 1.6) + .025 * Math.sin(q * 3 - T * 1.1)); g.lineTo(p.px + Math.cos(q) * R, p.py + y + Math.sin(q) * R); } g.fill(); } }

function step(dt){ T += dt; for (const p of tabs){ p.uv += (170 * (open(p) - p.up) - 13 * p.uv) * dt; p.up += p.uv * dt; p.v += (-190 * p.y - 8 * p.v) * dt; p.y += p.v * dt; } for (const h of hits) h.t += dt; hits = hits.filter(h => h.t < 1.6);
  if (bubbles.length < 9 && Math.random() < dt * 2.2) bubbles.push({ x:Math.random() * W, y:H + 6, r:1.6 + Math.random() * 3, v:14 + Math.random() * 16, a:0, ph:Math.random() * 6 }); for (const b of bubbles){ b.y -= b.v * dt; b.x += Math.sin(T * 1.7 + b.ph) * 7 * dt; b.a = Math.min(1, b.a + dt * 2, cap((b.y - top(b.x, T)) / 14)); } bubbles = bubbles.filter(b => b.y > top(b.x, T) + 1); }
let going = false, last = 0, drawn = 0, touched = 0, shown = '';
function wake(){ touched = performance.now(); if (going) return; going = true; last = touched; requestAnimationFrame(tick); }
function tick(t){ if (!seen() || document.hidden || !place()){ going = false; return; }
  if (quiet()){ T = 0; hits = []; bubbles = []; for (const p of tabs){ p.up = open(p); p.uv = p.y = p.v = 0; } const k = key + tabs.map(open); if (k !== shown){ shown = k; draw(); } going = false; return; }
  shown = ''; const real = Math.max(0, t - last) / 1000; last = t; const busy = hits.length > 0 || tabs.some(p => Math.abs(p.uv) + Math.abs(p.v) > .5 || Math.abs(p.up - open(p)) > .01); if (!busy && t - touched > 6e4){ going = false; return; } requestAnimationFrame(tick); if (!busy && t - drawn < 30) return; const dt = busy ? Math.min(.034, real) : Math.min(.05, (t - drawn) / 1000); drawn = t; step(dt); draw(); }

addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('#sekme button'), p = b && !quiet() && tabs.find(p => p.b === b); if (p){ p.v += 130; hits.push({ x:p.x, t:0 }); } wake(); }, true);
for (const e of ['resize', 'keydown']) addEventListener(e, wake, true); document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); }); calm.addEventListener('change', wake); if (document.fonts) document.fonts.ready.then(() => { key = ''; wake(); });
new MutationObserver(wake).observe(document.getElementById('ana'), { subtree:true, attributes:true, attributeFilter:['hidden', 'data-sayfa', 'aria-expanded'] });
root.classList.add('tabanli'); wake();
return { wake, get awake(){ return going; }, get up(){ return tabs.map(p => p.up); } }; })();
