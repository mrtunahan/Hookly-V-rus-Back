// Germ Gang: the thumb stick, and the screen where the player puts every button where the thumb wants it.
'use strict';
const Keys = (() => {
const $ = id => document.getElementById(id), area = $('alan'), pad = $('pad'), hud = $('hud'), bar = $('duzen');
const ITEMS = { pad:['Yön kolu', .8], power:['Güç', .7], split:['Böl', .7], dur:['Duraklat', .9], petri:['Harita', .6] }, TOP = 1.5; // name and smallest size; nothing gets smaller than a thumb can hit
const me = { edit, held:false, pull:1, steer(){}, release:() => { hold = null; me.held = false; me.pull = 1; me.steer(0, 0); }, place, spot };

/* ---------- thumb stick: any direction. The page only knows where it is; cizim.js draws it into the game picture ---------- */
let hold = null, where0 = null;
function spot(){ if (!where0 && !pad.hidden && !hud.hidden){ const r = pad.getBoundingClientRect(); where0 = { x:r.left + r.width / 2, y:r.top + r.height / 2, r:r.width / 2 }; } return where0; }
function feel(e){ const s = spot(), x = e.clientX - s.x, y = e.clientY - s.y, l = Math.hypot(x, y); if (l < s.r * .14){ me.pull = 0; return me.steer(0, 0); } me.pull = Math.min(1, l / (s.r * .6)); me.steer(x / l, y / l); }
pad.addEventListener('pointerdown', e => { if (editing || hold !== null) return; e.preventDefault(); hold = e.pointerId; me.held = true; try { pad.setPointerCapture(hold); } catch (x) {} feel(e); });
pad.addEventListener('pointermove', e => { if (e.pointerId === hold) feel(e); });
for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(k, e => { if (e.pointerId === hold) me.release(); });

/* ---------- places: kept as a share of the free room, apart for an upright and a sideways phone. What was never moved stays where the style puts it ---------- */
let all = {}, old = false; /* old: the map stood alone when it was moved, its drops may now lie on another button */ try { all = JSON.parse(store.get('isik-tus')) || {}; for (const s of Object.values(all)){ if (s.ses){ s.dur = s.ses; delete s.ses; } if (s.mini && !s.petri){ s.petri = s.mini; old = true; } delete s.mini; delete s.mid; } } catch (e) {} const side = () => innerWidth > innerHeight ? 'yan' : 'dik', fine = v => typeof v === 'number' && v >= 0 && v <= 2;
const spots = () => { const s = side(); return all[s] && typeof all[s] === 'object' ? all[s] : all[s] = {}; };
function place(){ const s = spots(); for (const id in ITEMS){ const p = s[id], ok = Array.isArray(p) && p.length === 3 && p.every(fine), e = $(id); e.classList.toggle('tasindi', ok); if (ok){ e.style.setProperty('--x', Math.min(1, p[0])); e.style.setProperty('--y', Math.min(1, p[1])); e.style.setProperty('--k', clamp(p[2], ITEMS[id][1], most(id))); } else for (const v of ['--x', '--y', '--k']) e.style.removeProperty(v); } shape(); if (old && !hud.hidden){ old = false; if (s.petri && meets('petri')){ delete s.petri; return place(); } } where0 = null; Hud.refit(); }
// the dish turns its drops to the free side, and lets them hang below when it got too big for them
function shape(){ const e = $('petri'), on = e.classList.contains('tasindi'), v = n => +e.style.getPropertyValue(n) || 0, alt = on && v('--k') > 1 && v('--k') * rem() * 21.4 > innerWidth - 16, ters = on && !alt && v('--x') > .5; if (e.classList.contains('alt') === alt && e.classList.contains('ters') === ters) return; e.classList.toggle('alt', alt); e.classList.toggle('ters', ters); Hud.refit(); }
const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, most = id => id === 'petri' ? Math.min(TOP, Math.max(1, Math.floor((innerWidth - 16) / 15.4 / rem() * 10) / 10)) : TOP;
addEventListener('resize', () => { place(); if (editing) dodge(); }); place();

/* ---------- arranging ---------- */
let editing = false, sel = null, drag = null, done = null, talk = 0;
const box = id => $(id).getBoundingClientRect(), shown = () => Object.keys(ITEMS).filter(id => !$(id).hidden), say = t => { $('duzenS').textContent = t; clearTimeout(talk); talk = setTimeout(tell, 2200); };
function tell(){ $('duzenS').textContent = sel ? 'Sürükleyerek taşı.' : 'Bir tuşa dokun ve istediğin yere sürükle.'; }
function where(id){ const a = area.getBoundingClientRect(), r = box(id), w = a.width - r.width, h = a.height - r.height; return [w > 0 ? clamp((r.left - a.left) / w, 0, 1) : 0, h > 0 ? clamp((r.top - a.top) / h, 0, 1) : 0, +($(id).style.getPropertyValue('--k') || 1)]; }
// everything is a circle or a capsule, the dish is four of them. Two touch when their middles, or the lines along their middles, come too near
const parts = id => (id === 'petri' ? ['halka', 'saat', 'sira', 'evrim'] : [id]).map(k => { const q = box(k), r = Math.min(q.width, q.height) / 2; return { x:q.left + q.width / 2, y:q.top + q.height / 2, w:q.width / 2 - r, h:q.height / 2 - r, r }; });
function meets(id){ const mine = parts(id); return shown().find(o => o !== id && parts(o).some(q => mine.some(p => Math.hypot(Math.max(0, Math.abs(q.x - p.x) - q.w - p.w), Math.max(0, Math.abs(q.y - p.y) - q.h - p.h)) < q.r + p.r - 3))); }
function choose(id){ if (sel) $(sel).classList.remove('secili'); sel = id; if (id) $(id).classList.add('secili'); $('duzenB').hidden = !id; if (id){ $('duzenA').textContent = ITEMS[id][0]; sizes(); } tell(); dodge(); }
function sizes(){ const k = where(sel)[2]; $('kucult').disabled = k <= ITEMS[sel][1] + .01; $('buyut').disabled = k >= most(sel) - .01; }
function keep(id, p){ spots()[id] = p.map(v => Math.round(v * 1e4) / 1e4); store.set('isik-tus', JSON.stringify(all)); place(); }
// the panel steps aside: it goes where it hides the least, and a hidden small button counts more than a bit of the map
function dodge(){ const a = bar.getBoundingClientRect(), all = shown().map(id => Object.assign(box(id), { much:id === 'petri' ? 1 : 2 })); let best = innerHeight / 2, low = 1e9; for (let i = 0; i < 25; i++){ const y = innerHeight * (.5 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * .035), up = y - a.height / 2, down = y + a.height / 2; if (up < 4 || down > innerHeight - 4) continue; let s = i * .004; for (const q of all) s += Math.max(0, Math.min(a.right, q.right) - Math.max(a.left, q.left)) * Math.max(0, Math.min(down, q.bottom) - Math.max(up, q.top)) / (q.width * q.height) * q.much; if (s < low){ low = s; best = y; } } bar.style.top = best + 'px'; }
function grow(d){ const old = spots()[sel], p = where(sel), k = clamp(Math.round((p[2] + d) * 10) / 10, ITEMS[sel][1], most(sel)), a = area.getBoundingClientRect(), r = box(sel), was = meets(sel), q = k / p[2], X = r.left + r.width / 2 - a.left, Y = r.top + r.height / 2 - a.top, w = r.width * q, h = r.height * q; // grows around its own middle
  keep(sel, [clamp((X - w / 2) / Math.max(1, a.width - w), 0, 1), clamp((Y - h / 2) / Math.max(1, a.height - h), 0, 1), k]); const hit = d > 0 && !was && meets(sel); if (hit){ if (old) keep(sel, old); else { delete spots()[sel]; place(); } say('Yanındaki tuşa değiyor: ' + ITEMS[hit][0]); } sizes(); dodge(); }
function put(e, on){ if (!editing) return; const t = e.target.closest && Object.keys(ITEMS).find(id => $(id).contains(e.target)); if (!t) return; e.preventDefault(); e.stopPropagation(); if (!on || drag) return; choose(t); const p = where(t), r = box(t); drag = { id:t, p, x:e.clientX - r.left, y:e.clientY - r.top, by:e.pointerId, w:r.width, h:r.height, from:spots()[t] }; try { $(t).setPointerCapture(e.pointerId); } catch (x) {} bar.classList.add('cekil'); }
area.addEventListener('pointerdown', e => put(e, true), true); area.addEventListener('click', e => put(e, false), true);
area.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.by) return; const a = area.getBoundingClientRect(), s = $(drag.id), x = clamp((e.clientX - drag.x - a.left) / Math.max(1, a.width - drag.w), 0, 1), y = clamp((e.clientY - drag.y - a.top) / Math.max(1, a.height - drag.h), 0, 1); drag.now = [x, y, drag.p[2]]; s.classList.add('tasindi'); s.style.setProperty('--x', x); s.style.setProperty('--y', y); s.style.setProperty('--k', drag.p[2]); if (drag.id === 'petri') shape(); s.classList.toggle('carpti', !!meets(drag.id)); }, true);
const drop = e => { if (!drag || e.pointerId !== drag.by) return; const { id, now, from } = drag; drag = null; bar.classList.remove('cekil'); $(id).classList.remove('carpti'); if (!now) return; const hit = meets(id); if (hit){ if (from) spots()[id] = from; else delete spots()[id]; place(); say('Orada başka bir tuş var: ' + ITEMS[hit][0]); } else keep(id, now); dodge(); };
for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) area.addEventListener(k, drop, true);
addEventListener('keydown', e => { if (!editing) return; if (e.code === 'Escape'){ e.stopImmediatePropagation(); return leave(); } const d = { ArrowLeft:[-1, 0], ArrowRight:[1, 0], ArrowUp:[0, -1], ArrowDown:[0, 1] }[e.code]; if (!d || !sel) return; e.preventDefault(); const p = where(sel), old = spots()[sel]; keep(sel, [clamp(p[0] + d[0] * .02, 0, 1), clamp(p[1] + d[1] * .02, 0, 1), p[2]]); if (meets(sel)){ if (old) keep(sel, old); else { delete spots()[sel]; place(); } } dodge(); });
$('kucult').onclick = () => grow(-.1); $('buyut').onclick = () => grow(.1); $('sifirla').onclick = () => { delete all[side()]; store.set('isik-tus', JSON.stringify(all)); choose(null); place(); dodge(); }; $('tamam').onclick = leave;
function edit(after){ done = after; editing = true; hud.classList.add('duzende'); bar.hidden = false; place(); choose(null); $('tamam').focus({ preventScroll:true }); }
function leave(){ if (!editing) return; if (sel) $(sel).classList.remove('secili'); editing = false; sel = drag = null; clearTimeout(talk); hud.classList.remove('duzende'); bar.hidden = true; done(); }
return me; })();
