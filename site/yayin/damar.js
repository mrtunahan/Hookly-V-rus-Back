// Germ Gang: the page with mode and map is a small culture. Worlds and modes are petri dishes on a vein of the player's own virus. What is chosen is infected: the liquid lets go of the old dish, runs as a thick swelling through the vein to the new one,
// colours the sleeping world in it and grows a germ around it. The worlds lie in a ring that turns under the finger, the chosen one is in the middle; the modes lie still. The dishes are buttons of the page, the canvas under them (.damar) holds only the liquid.
// Nothing here runs in a round. Where nothing should move, the dishes are simply where they belong.
'use strict';
const Damar = (() => {
const $ = q => document.querySelector(q), PI = Math.PI, calm = matchMedia('(prefers-reduced-motion: reduce)'), quiet = () => calm.matches || Sivi.plain, mix = (a, b, t) => a + (b - a) * t, one = v => Math.max(0, Math.min(1, v)), soft = v => { v = one(v); return v * v * (3 - 2 * v); };
const RUN = .4, rows = []; let going = false, last = 0, drawn = 0, touched = 0, T = 3;

/* one row of dishes. ring: they lie in a ring and the chosen one stands in the middle; otherwise they stay where the page has put them */
function row(box, ring){
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), me = { box, list:[], now:0, at:0, to:0, v:0, run:null, w:0, h:0, fresh:true }; cv.className = 'damar'; cv.setAttribute('aria-hidden', 'true'); rows.push(me);
  me.fill = html => { box.innerHTML = html; box.prepend(cv); me.list = [...box.querySelectorAll('[role=radio]')].map((b, i) => ({ b, i, dish:b.querySelector('.kultur'), x:0, y:0, r:0, u:0, h:0, v:0, seen:'' })); me.fresh = true; };
  // where the dishes are. Read once, and again when the page has a new size
  const measure = () => { me.w = box.clientWidth; me.h = box.clientHeight; if (!me.w || !me.list.length) return false; me.d = me.list[0].dish.offsetWidth; if (!me.d) return false; if (ring){ me.small = Math.max(.56, 42 / me.d); me.a = me.d * (.5 + me.small / 2) + me.d * .17; me.b = me.d * me.small + Math.max(innerWidth > innerHeight && innerHeight < 560 ? 5 : 9, me.d * .1); } else { const o = box.getBoundingClientRect(); for (const p of me.list){ const r = p.dish.getBoundingClientRect(); p.x = r.left - o.left + r.width / 2; p.y = r.top - o.top + r.height / 2; p.r = me.d / 2; } } me.fresh = false; return true; };
  const wrap = d => { const n = me.list.length; return ((d + n / 2) % n + n) % n - n / 2; };
  function lay(){ if (!ring) return; for (const p of me.list){ const d = wrap(p.i - me.at), a = Math.abs(d), k = mix(1, me.small, Math.min(1, a)); p.x = me.w / 2 + Math.sign(d) * (me.a * Math.min(1, a) + me.b * Math.max(0, a - 1)); p.y = me.h / 2 + line(p.x); p.r = me.d / 2 * k; const s = `translate(${(p.x - me.w / 2).toFixed(1)}px,${(p.y - me.h / 2).toFixed(1)}px) scale(${k.toFixed(3)})`; if (p.seen !== s){ p.seen = s; p.b.style.transform = s; p.b.style.opacity = a > 4.4 ? Math.max(0, (4.95 - a) / .5).toFixed(2) : ''; p.b.style.zIndex = a < .5 ? 2 : 1; } } }
  // the vein hangs a little
  const line = x => ring ? 3.5 * Math.sin(x * .021 + 1.1) : 0;

  me.pick = (i, still) => { const was = me.now; me.now = i; if (ring) me.to = me.at + wrap(i - me.at); if (still || quiet()){ me.at = me.to; me.v = 0; me.run = null; for (const p of me.list){ p.u = p.h = p.i === i ? 1 : 0; p.v = 0; } } else if (i !== was) me.run = { from:was, t:0 }; me.dirty = true; wake(); };
  // the finger turns the ring; let go, the nearest dish is the chosen one
  if (ring){ let at = null, off = false; const end = () => { if (!at) return; const a = at; at = null; if (!a.on) return; off = true; setTimeout(() => { off = false; }, 60); const n = me.list.length, i = ((Math.round(me.at - Math.max(-1.2, Math.min(1.2, a.speed * .11))) % n) + n) % n; me.to = me.at + wrap(i - me.at); if (i === me.now) wake(); else me.turned(i); };
    box.addEventListener('pointerdown', e => { if (e.button) return; at = { id:e.pointerId, x:e.clientX, was:me.at, on:false, speed:0, px:e.clientX, pt:e.timeStamp }; });
    box.addEventListener('pointermove', e => { if (!at || e.pointerId !== at.id) return; const dx = e.clientX - at.x; if (!at.on){ if (Math.abs(dx) < 9) return; at.on = true; at.x = e.clientX; at.was = me.at; try { box.setPointerCapture(e.pointerId); } catch (x) {} return; } const dt = (e.timeStamp - at.pt) / 1000; if (dt > 0){ at.speed = mix(at.speed, (e.clientX - at.px) / me.a / dt, .5); at.px = e.clientX; at.pt = e.timeStamp; } me.at = me.to = at.was - dx / me.a; me.v = 0; me.dirty = true; wake(); });
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) box.addEventListener(k, e => { if (k[0] === 'p' || e.target === box) end(e); }); /* a finger belongs to the dish it touched until the row takes it over */ box.addEventListener('click', e => { if (off){ e.stopPropagation(); e.preventDefault(); off = false; } }, true); }

  me.move = dt => { let busy = false; if (Math.abs(me.to - me.at) > .0005 || Math.abs(me.v) > .002){ for (let k = 0; k < 2; k++){ me.v += ((me.to - me.at) * 150 - me.v * 21) * dt / 2; me.at += me.v * dt / 2; } busy = true; } else me.at = me.to;
    if (me.run){ me.run.t += dt / RUN; busy = true; if (me.run.t >= 1) me.run = null; }
    for (const p of me.list){ const on = p.i === me.now && !(me.run && me.run.t < .7), u = one(p.u + (on ? dt / .42 : -dt / .3)); if (u !== p.u){ p.u = u; busy = true; } const to = on ? 1 : 0; if (Math.abs(to - p.h) > .003 || Math.abs(p.v) > .02){ for (let k = 0; k < 2; k++){ p.v += ((to - p.h) * (on ? 190 : 260) - p.v * (on ? 13 : 30)) * dt / 2; p.h += p.v * dt / 2; } busy = true; } else p.h = to; }
    return busy || me.dirty; };

  me.draw = () => { if ((me.fresh || me.w !== box.clientWidth || me.h !== box.clientHeight) && !measure()) return; me.dirty = false; lay(); for (const p of me.list){ const u = p.u.toFixed(3); if (p.shown !== u){ p.shown = u; p.dish.style.setProperty('--u', u); } }
    const c = Tema.now, q = Math.min(2, devicePixelRatio || 1), W = Math.round(me.w * q), H = Math.round(me.h * q); if (cv.width !== W || cv.height !== H){ cv.width = W; cv.height = H; } g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, me.w, me.h); if (!c) return;
    const D = me.d, w0 = Math.max(4.2, D * .05), y0 = ring ? me.h / 2 : me.list[0].y, x0 = ring ? -20 : me.list[0].x, x1 = ring ? me.w + 20 : me.list[me.list.length - 1].x, body = new Path2D(), lit = new Path2D(), hot = me.list.filter(p => p.h > .02 || p.v > .1);
    // the swelling on its way from the old dish to the new one
    let bx = -1e4, ba = 0; if (me.run){ const t = soft(me.run.t * 1.15), a = me.list[me.run.from], b = me.list[me.now]; bx = mix(a.x, b.x, t); ba = Math.sin(one(me.run.t) * PI) * D * .15; }
    const half = x => { let w = w0 + .8 * Math.sin(x * .034 - T * 1.5) + ba * Math.exp(-(((x - bx) / (D * .2)) ** 2)); for (const p of me.list){ const e = Math.abs(x - p.x) - p.r - D * .07 * p.h; if (e < 40) w += (p.h > .02 ? D * .13 * p.h : D * .035) * Math.exp(-((Math.max(0, e) / (D * .11)) ** 2)); } return w; };
    const mid = x => y0 + line(x), top = [], low = []; for (let x = x0; x <= x1; x += 5){ const w = half(x), y = mid(x); top.push([x, y - w]); low.push([x, y + w]); }
    top.forEach(([x, y], i) => i ? body.lineTo(x, y) : body.moveTo(x, y)); for (let i = low.length - 1; i >= 0; i--) body.lineTo(...low[i]); body.closePath();
    for (const p of hot){ const h = Math.max(0, p.h), R = p.r + D * .085 * h, n = ring ? 13 : 11, big = D * (ring ? .046 : .06); // a germ around the dish
      for (let k = 0; k <= 48; k++){ const a = k / 48 * 2 * PI, r = R + D * .012 * h * (Math.sin(a * 5 + T * .9) + Math.sin(a * 3 - T * .7)); k ? body.lineTo(p.x + r * Math.cos(a), p.y + r * Math.sin(a)) : body.moveTo(p.x + r, p.y); } body.closePath();
      for (let k = 0; k < n; k++){ const a = (k + .5) / n * 2 * PI + .16 * Math.sin(k * 2.3) + .05 * Math.sin(T * 1.1 + k * 1.7); if (Math.abs(Math.sin(a)) < .3) continue; const r = big * (.82 + .36 * ((k * 7 % 5) / 4)) * Math.min(1.15, h), l = R + (D * .075 + D * .012 * Math.sin(T * 1.4 + k)) * h * h, X = p.x + l * Math.cos(a), Y = p.y + l * Math.sin(a), ux = Math.cos(a), uy = Math.sin(a), s = (o, v) => [p.x + ux * o - uy * v, p.y + uy * o + ux * v]; if (r < .6) continue;
        body.moveTo(...s(R - 4, -r * 1.7)); body.quadraticCurveTo(...s(R + (l - R) * .3, -r * .55), ...s(l, -r * .5)); body.lineTo(...s(l, r * .5)); body.quadraticCurveTo(...s(R + (l - R) * .3, r * .55), ...s(R - 4, r * 1.7)); body.closePath(); body.moveTo(X + r, Y); body.arc(X, Y, r, 0, 2 * PI); body.closePath(); lit.moveTo(X - r * .34 + r * .3, Y - r * .34); lit.ellipse(X - r * .34, Y - r * .34, r * .32, r * .2, -.6, 0, 2 * PI); } }
    g.lineJoin = 'round'; g.strokeStyle = c.d0; g.lineWidth = Math.max(4.4, D * .05); g.stroke(body); g.fillStyle = c.golge; g.fill(body); g.save(); g.clip(body); g.translate(0, -Math.max(2, D * .026)); g.fillStyle = c.zemin; g.fill(body); g.restore();
    // wet lights: on the knobs, over the dish, and short ones along the vein
    g.fillStyle = '#fff'; g.globalAlpha = .9; g.fill(lit); g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = Math.max(1.6, D * .021); g.beginPath(); for (const p of hot) if (p.h > .5){ const R = p.r + D * .052 * p.h; g.moveTo(p.x + R * Math.cos(-2.5), p.y + R * Math.sin(-2.5)); g.arc(p.x, p.y, R, -2.5, -1.95); } g.globalAlpha = .8;
    for (let x = x0 + 14; x < x1; x += D * .62){ if (me.list.some(p => Math.abs(x + 5 - p.x) < p.r + 13 + D * .1 * p.h)) continue; const y = mid(x) - half(x) * .38; g.moveTo(x, y); g.lineTo(x + 9, mid(x + 9) - half(x + 9) * .38); } g.stroke(); g.globalAlpha = 1; };
  return me; }

const map = row($('#kur .haritalar'), true), mode = row($('#kipler'), false), shown = () => !$('#kur').hidden;
function wake(){ touched = performance.now(); if (going || !shown()) return; going = true; last = touched; requestAnimationFrame(tick); }
function tick(t){ if (!shown()){ going = false; return; } const dt = Math.min(.04, Math.max(0, t - last) / 1000), hush = quiet(); last = t; let busy = false; if (hush){ for (const r of rows){ if (r.at !== r.to || r.run) r.pick(r.now, true); r.draw(); } going = false; return; }
  T += dt; for (const r of rows) busy = r.move(dt) || busy; if (busy || t - drawn > 33){ drawn = t; for (const r of rows) r.draw(); } if (busy || t - touched < 6e4) requestAnimationFrame(tick); else going = false; }
const again = () => { for (const r of rows) r.fresh = r.dirty = true; wake(); }; addEventListener('resize', () => { again(); setTimeout(again, 120); }); if (document.fonts) document.fonts.ready.then(again); addEventListener('pointerdown', () => shown() && wake(), true); addEventListener('keydown', () => shown() && wake(), true);

/* the worlds, each asleep under its own picture, and the modes with the germs that play them */
map.fill(MAPS.map((m, i) => `<button role="radio" data-i="${i}" aria-label="${m.name}"><span class="kultur" style="--c:${i}"><i class="canli_"><i style="--r:url(resim/harita-${m.id}.webp?v=f18c2323f4)"></i></i></span></button>`).join(''));
function dress(spirit, face){ const foes = [0, 1, 4, 2, 3, 5, 6, 7, 8].filter(i => i !== spirit), put = (i, x, y, s, k = 0) => face(i, k).replace('style="', `style="left:${x - s / 2}%;top:${y - s / 2}%;width:${s}%;`), rival = foes[0];
  const alone = put(spirit, 50, 50, 42) + foes.slice(0, 7).map((f, i) => { const a = (i / 7 - .25) * 2 * PI; return put(f, 50 + 35.5 * Math.cos(a), 50 + 35.5 * Math.sin(a), 25); }).join('');
  const team = put(spirit, 27, 50, 35) + put(foes[2], 37, 20, 25) + put(foes[3], 37, 80, 25) + put(rival, 73, 50, 35) + put(foes[4], 63, 20, 25) + put(foes[5], 63, 80, 25), last = put(spirit, 50, 48, 46) + put(foes[1], 26, 62, 21) + put(foes[4], 72, 66, 21) + [15, 125, 235, 305].map((a, i) => put(foes[[0, 6, 3, 2][i]], 50 + 43 * Math.cos(a * PI / 180), 50 + 43 * Math.sin(a * PI / 180), 19)).join(''), was = mode.list.map(p => p.u);
  mode.fill(`${[`<i class="yuz_">${alone}</i>`, `<i class="yuz_ iki_" style="--k:${TONE[rival][2]}">${team}</i>`, `<i class="yuz_ hayat_">${last}</i>`].map((d, i) => `<button role="radio" data-i="${i}"><span class="kultur">${d}</span><b class="kip_">${MODES[i].name}</b></button>`).join('')}`); if (was.length) mode.pick(mode.now, true); }
return { map, mode, dress, wake, again }; })();
