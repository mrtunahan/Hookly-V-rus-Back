// Germ Gang: rounds, pause, camera, input, sound, messages and the loop. Rules are in dunya.js, pictures in sanat.js and cizim.js, numbers and texts in veri.js.
'use strict';
{
const $ = id => document.getElementById(id);
const ICON = {
  kirlangic:'<path fill="currentColor" d="M14.500 2.500h-6L4 13h5.500L7.500 21.500 19 10h-6.500z"/>', balina:'<path stroke-width="2.700" d="M3 7.500c2.600-3.200 5-2.200 7.300-.7s5.200 2 10.700-1M3 13c2.600-3.200 5-2.200 7.300-.7s5.200 2 10.700-1M3 18.500c2.600-3.200 5-2.200 7.300-.7s5.200 2 10.700-1"/>',
  baykus:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 21.500V10.500a8 8 0 0 1 16 0v11l-4-2.800-4 2.800-4-2.800zM9 8.300c-.9 0-1.500 1-1.500 2.200s.6 2.200 1.500 2.200 1.500-1 1.500-2.200S9.900 8.300 9 8.300zM15 8.300c-.9 0-1.500 1-1.500 2.200s.6 2.200 1.500 2.200 1.500-1 1.500-2.200-.6-2.200-1.500-2.200z"/>', kaplumbaga:'<path d="M3 20.500h18M6 20v-9M18 20v-9M3 10.800h18L17 6.200H7zM9.500 6a2.500 2.500 0 0 1 5 0"/><ellipse cx="12" cy="15.600" rx="1.500" ry="2.200" fill="currentColor"/>',
  deniz:'<path fill="currentColor" stroke="none" d="M3.500 2.500h6V6h-6zM14.500 2.500h6V6h-6zM3.500 7.500h6V13a2.500 2.500 0 0 0 5 0V7.500h6V13a8.500 8.500 0 0 1-17 0z"/>', ejder:'<circle cx="12" cy="12" r="4.300" fill="currentColor"/><ellipse cx="12" cy="12" rx="11" ry="4.600" transform="rotate(-28 12 12)"/><circle cx="6" cy="4.700" r="2" fill="currentColor"/>',
  kanat:'<path d="M3 17C5 9 11 5 21 4c-1 4-3 6-6 7 1 0 2 0 3-.500-1 3-3 4.500-6 4.500l2 .500c-3 3-7 3-11 1.500zM3 21c1-4 4-7 8-9"/>', iz:'<path d="M4 20c0-9 16-7 16-16M9 21c0-6 12-6 12-12M3 14c0-6 11-5 11-11"/>', saf:'<path d="M12 3l7.500 3v5.500c0 4.500-3 7.500-7.500 9.500-4.500-2-7.500-5-7.500-9.500V6zM12 8v8M8 12h8"/>', cagri:'<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3.500M12 18.500V22M2 12h3.500M18.500 12H22M5 5l2.500 2.500M16.500 16.500L19 19M19 5l-2.500 2.500M7.500 16.500L5 19"/>',
  yurt:'<path d="M3 12l9-8 9 8M6 10v10h12V10M10 20v-5h4v5"/>', bereket:'<path d="M12 21v-9M12 12c0-5-3-7-8-7 0 5 3 7 8 7zM12 15c0-4 3-6 8-6 0 4-3 6-8 6z"/>', kapma:'<path d="M4 8l5 4-5 4M20 8l-5 4 5 4M12 4v3M12 17v3"/><circle cx="12" cy="12" r="1.800" fill="currentColor"/>', taze:'<path d="M20 12a8 8 0 1 1-2.500-5.800M18 2v4.500h-4.500"/><path d="M12.500 8l-2 4.500h3.500l-2 4"/>',
  uclu:'<circle cx="5" cy="12" r="2.500" fill="currentColor"/><circle cx="19" cy="5" r="2.500" fill="currentColor"/><circle cx="19" cy="19" r="2.500" fill="currentColor"/><path d="M8 11l8-5M8 13l8 5"/>', batak:'<path d="M3 17c3-3 6 0 9-3s6 0 9-3M3 21c3-3 6 0 9-3s6 0 9-3M8 11V4M8 11L5.500 8.500M8 11l2.500-2.500"/>', uyandiran:'<circle cx="12" cy="13" r="5"/><path d="M12 3v2.500M4 6l2 2M20 6l-2 2M3 14h1.500M19.500 14H21M7 21h10"/>', son:'<path d="M12 21C5 16 3 12.500 3 9a4.500 4.500 0 0 1 9-1.500A4.500 4.500 0 0 1 21 9c0 3.500-2 7-9 12zM12 9v6M9 12h6"/>' };
let W = null, mode = 'menu', mapI = Home.map, spirit = Home.spirit, shown = 150, offer = null, choosing = 0;

if (!Draw) $('nogl').hidden = false; else (document.fonts ? Promise.race([document.fonts.load('700 58px Fredoka', '0123456789'), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).catch(() => {}).then(start);

function open(){ Draw.open(W); if (Home.name) TEAMS[0][0] = Home.name; Hud.open(W); } // colours change with the characters of the round
const face = o => { const s = W.teams[o].spirit, l = LOOK[o]; return `<i class="face" style="--c:${s};--v:${l === s ? 0 : l - 5}"></i>`; };
function settle(){ for (const c of W.clusters) for (const m of c.motes){ m.x = c.x + rnd(-40, 40); m.y = c.y + rnd(-40, 40); m.vx = m.vy = 0; } }
function start(){ const lead = new Image(); lead.onload = () => { Draw.leaders(lead); Hud.pictures(lead); warm = true; }; const file = 'resim/liderler.webp'; fetch(file).then(r => r.ok ? r.blob() : Promise.reject()).then(b => URL.createObjectURL(b)).catch(() => file).then(u => { lead.src = u; }); // through a blob, because WebGL refuses pictures that a sandboxed page counts as foreign
  W = makeWorld(MAPS[mapI], { player:false, spirit, shown }); settle(); open(); last = performance.now(); requestAnimationFrame(frame); }
let warm = false; // one picture is drawn unseen under the home screen, so that the first round starts without a pause

function play(){ mapI = Home.map; spirit = Home.spirit; Result.close(); Result.load(spirit); paused = still = false; W = makeWorld(MAPS[mapI], { player:true, spirit, shown }); W.live = true; open(); mode = 'play'; Home.close(); $('evo').hidden = true; $('hud').hidden = false; Keys.place(); offer = null; for (const k in keys) keys[k] = false; stick = null; input.x = input.y = 0; Keys.release(); const m = W.teams[0].main; Draw.view.x = m.x; Draw.view.y = m.y; Draw.view.z = 1.5; Draw.view.a = 0;
  badge(); tip = store.get('isik-tip2') ? 9 : 0; tipT = 0; newsUntil = 0; warned = false; hudT = 0; $('msg').classList.remove('on'); countdown(); }
function badge(){ const s = SPIRITS[spirit]; $('power').querySelector('svg').innerHTML = ICON[s.id]; $('power').querySelector('span').textContent = s.power.replace(' ', '\n'); $('power').classList.toggle('long', s.power.split(' ').some(w => w.length > 9)); $('power').setAttribute('aria-label', s.power); }
// arranging the buttons happens over a living world: the rivals go on, nothing counts
function living(){ mapI = Home.map; spirit = Home.spirit; W = makeWorld(MAPS[mapI], { player:false, spirit, shown }); settle(); open(); const m = W.teams[0].main; Object.assign(Draw.view, { x:m.x, y:m.y, z:.8, a:ANGLE[angle] }); $('msg').classList.remove('on'); Home.close(); }
function arrange(){ living(); badge(); mode = 'duzen'; hudT = 0; $('hud').hidden = false; Keys.edit(() => { mode = 'menu'; $('hud').hidden = true; Home.open(); Home.settings(); }); }
// the end: the camera flies up to the whole world, then the paper comes with a picture of it (sonuc.js)
function finish(){ mode = 'end'; stick = null; Keys.release(); $('hud').hidden = $('evo').hidden = true; offer = null; fanfare(); Result.prepare(W); setTimeout(() => { if (mode !== 'end') return; still = true; Result.open(W); }, 1500); }
function home(){ mode = 'menu'; paused = still = false; count = 0; stick = null; offer = null; Keys.release(); $('say').className = ''; $('ara').hidden = $('hud').hidden = $('evo').hidden = true; $('hud').inert = $('evo').inert = false; Result.close(); Home.open(); }
let leaving = false; function begin(){ if (leaving) return; leaving = true; wake(); $('fade').classList.add('on'); setTimeout(() => { play(); leaving = false; requestAnimationFrame(() => $('fade').classList.remove('on')); }, 230); }
$('again').onclick = begin; $('change').onclick = $('cik').onclick = () => { if (!leaving) home(); };

/* ---------- pause: the world stands still and nothing is drawn. Starting and going on count down from three, so nobody gets a head start ---------- */
let paused = false, still = false, count = 0, since = 0; const BEAT = .6;
function countdown(){ count = BEAT * 3; }
function pause(){ if (mode !== 'play' || paused || leaving) return; paused = still = true; since = performance.now(); for (const k in keys) keys[k] = false; stick = null; input.x = input.y = 0; Keys.release(); $('hud').inert = $('evo').inert = true; Pause.dress(W.map); $('ara').hidden = false; $('devam').focus({ preventScroll:true }); }
function resume(){ if (!paused) return; paused = still = false; const d = performance.now() - since; msgUntil += d; newsUntil += d; choosing += d; $('ara').hidden = true; $('hud').inert = $('evo').inert = false; if (offer) $('cards').firstChild.focus({ preventScroll:true }); else countdown(); }
$('dur').onclick = pause; $('devam').onclick = resume; document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
// the phone was turned while the round stands still: one new picture in the new size
addEventListener('resize', () => { if (paused) requestAnimationFrame(() => { if (!paused) return; if (!Draw.lost()) Draw.frame(0, { air:true, labels:true, stick:false }); for (let i = 0; i < 4; i++) Hud.draw(Draw.view, input); }); });
function counting(dt){ const was = Math.ceil(count / BEAT); count -= dt; const n = Math.ceil(count / BEAT), s = $('say'); if (n <= 0){ count = 0; s.className = ''; tone(784, .08, .35, 'triangle'); if (tip === 9 && !W.time) say(MAPS[mapI].rule, 5); } else if (n !== was || !s.className){ s.textContent = n; s.className = ''; void s.offsetWidth; s.className = 'on'; tone(392, .06, .16, 'triangle'); } }

/* ---------- camera ---------- */
let shake = 0; const calm = matchMedia('(prefers-reduced-motion: reduce)');
// 0 straight from above, 1 and 2 lower and lower, 3 from above again but from much higher (HIGH), which shows more of the world. The end of a round always goes back up, to show the whole world
const HIGH = 3, ANGLE = [0, .74, 1.06, 0]; let angle = clamp(+store.get('isik-aci') | 0, 0, 3);
// choosing the camera happens over the same living world, so that every angle is seen before it is taken
const ANGLES = []; for (const b of $('acilar').children){ const i = +b.dataset.aci; ANGLES[i] = b; b.onclick = () => { angle = i; store.set('isik-aci', i); told(); }; } const told = () => ANGLES.forEach((b, i) => b.setAttribute('aria-checked', i === angle));
function look(){ living(); mode = 'kamera'; told(); $('bakis').hidden = false; ANGLES[angle].focus({ preventScroll:true }); }
function looked(){ mode = 'menu'; $('bakis').hidden = true; Home.open(); Home.settings(); } $('bakisK').onclick = looked;
function camera(dt){ const v = Draw.view, ta = mode === 'end' ? 0 : ANGLE[angle]; v.a = calm.matches ? ta : v.a + (ta - v.a) * (1 - Math.exp(-dt * 3.2)); const w = innerWidth, h = innerHeight, base = Math.min(w, h * .62); let tx = v.x, ty = v.y, tz = v.z, sp = 5, sz = 2; const m = W.teams[0].main;
  if (mode !== 'end'){ if (m){ tx = m.x; ty = m.y; const low = Math.sin(ta); tz = clamp(base / (radiusOf(m.n) * (2.5 + 1.1 * low) + 320 - 103 * low), .42, 1.35 + .25 * low); if (angle === HIGH) tz = Math.max(.28, tz * .6); ty += ((mode === 'kamera' ? $('bakis').offsetHeight / 2 : 0) - h * .1 * low) / tz / Math.cos(ta); const s = W.teams[0].sats[0]; if (s){ tx += (s.x - m.x) * .25; ty += (s.y - m.y) * .25; tz *= .9; } if (Math.hypot(tx - v.x, ty - v.y) > 1100){ v.x = tx; v.y = ty; } } }
  else { tz = Math.min(w, h) * .96 / (R * 2 + 60); tx = 0; ty = 30; sp = sz = 2.6; }
  const k = 1 - Math.exp(-dt * sp); v.x += (tx - v.x) * k; v.y += (ty - v.y) * k; v.z += (tz - v.z) * (1 - Math.exp(-dt * sz)); if (shake > 0 && !calm.matches){ shake -= dt; v.x += rnd(-1, 1) * shake * 16; v.y += rnd(-1, 1) * shake * 16; } }

/* ---------- hud (ten times a second at most), messages ---------- */
let hudT = 0, msgUntil = 0, newsUntil = 0, tip = 9, tipT = 0, warned = false;
function say(t, s, hint){ const now = performance.now(); if (mode !== 'play' || (hint && now < newsUntil)) return; if (!hint) newsUntil = now + s * 1000; $('msg').textContent = t; $('msg').classList.add('on'); msgUntil = now + s * 1000; }
function hud(){ const me = W.teams[0]; Hud.draw(Draw.view, input);
  $('split').disabled = !me.main || me.sats.length > 0 || me.main.n < 16; const p = clamp(1 - (me.cd - W.time) / me.cdLen, 0, 1); $('power').style.setProperty('--p', p); $('power').classList.toggle('wait', p < 1); if (performance.now() > msgUntil) $('msg').classList.remove('on'); }
function tips(){ const me = W.teams[0], m = me.main; if (tip > 4 || !m) return; const hint = t => say(t, .6, true), next = () => { tip++; tipT = W.time; }, age = W.time - tipT;
  if (tip === 0){ hint(set.yon ? 'Yön kolunu it ya da ekranı sürükle, ışıkları topla' : 'Parmağını sürükle, ışıkları topla'); if (m.n >= START_N + 6) next(); } else if (tip === 1){ hint('Şimdi bırak: sürün toplanır ve güçlenir'); if (m.c > .9) next(); } else if (tip === 2){ if (W.time > me.cd) hint('Gücün hazır: ' + SPIRITS[spirit].power); if (me.cd > W.time + 1 && age > .5) next(); else if (age > 14) next(); }
  else if (tip === 3){ if (age > 3) hint(MAPS[mapI].mark + ' uyandır: yanında dur ve bekle'); if (me.woke || age > 14) next(); } else if (performance.now() > newsUntil){ say(MAPS[mapI].rule, 4); next(); store.set('isik-tip2', '1'); } }

/* ---------- evolutions: time almost stops while you choose ---------- */
function evolve(){ const me = W.teams[0]; if (offer || !me.choices || !me.main || W.left < 2) return; offer = W.offer(me); choosing = performance.now(); $('cards').innerHTML = offer.map(id => { const e = EVOS.find(k => k.id === id), n = me.evo[id] || 0; return `<button data-id="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[id]}</svg><b>${e.name}</b><span>${e.text}</span>${e.max > 1 ? `<small>${n + 1}. kademe</small>` : ''}</button>`; }).join(''); $('evo').hidden = false; tone(660, .07, .5, 'triangle'); }
function take(id){ if (!offer || !offer.includes(id) || performance.now() - choosing < 250) return; const me = W.teams[0]; W.evolve(me, id); me.choices--; offer = null; $('evo').hidden = true; fanfare(); if (me.main) W.ev.push({ k:'born', o:0, x:me.main.x, y:me.main.y }); }
$('cards').onclick = e => { const b = e.target.closest('button'); if (b) take(b.dataset.id); };

function events(){ for (const e of W.ev){ Draw.fx(e); if (mode !== 'play') continue; const mine = e.o === 0, name = TEAMS[e.o] && TEAMS[e.o][0];
    if (mine && (e.k === 'join' || e.k === 'steal')) chime(); if (e.k === 'gone'){ if (mine){ say('Işıkların ' + TEAMS[e.by][0] + ' sürüsüne katıldı. Yeniden doğuyorsun.', 2.4); buzz(60); tone(196, .1, .6, 'triangle'); shake = .4; } else if (e.by === 0){ say(name + ' sürüsü sana katıldı!', 1.8); fanfare(); buzz(30); } }
    if (e.k === 'saved' && mine) say('Son ışık seni kurtardı!', 1.8); if (e.k === 'born' && mine && W.time > 5 && !offer && e.x !== undefined && W.teams[0].main && W.teams[0].main.shield > 2) say('Yeni sürün hazır', 1); if (e.k === 'wake'){ if (mine){ say(MAPS[mapI].mark + ' uyandı!', 1.8); fanfare(); buzz(40); shake = .3; } else if (e.was === 0) say(name + ' senin anıtını aldı', 1.8); }
    if (e.k === 'rain'){ say('Işık yağıyor! Haritadaki halkaya koş', 2.6); tone(880, .06, .8); } if (mine && e.k === 'gate'){ tone(740, .08, .4, 'triangle'); } if (mine && e.k === 'ring'){ shake = .25; tone(262, .12, .5, 'triangle'); } if (mine && e.k === 'power'){ whoosh(e.id); buzz(25); if (e.id === 'balina') shake = .35; } } W.ev.length = 0; }

/* ---------- sound: a soft scale that climbs while lights keep joining ---------- */
const set = { ses:store.get('isik-ses') !== '0', titresim:store.get('isik-titresim') !== '0', sade:store.get('isik-sade') === '1', yon:store.get('isik-yon') !== '0' }; let AC = null, note = 0, noteT = 0; const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
function tone(f, v, len, type, to){ if (!set.ses || !AC || mode === 'menu') return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + len + .02); }
function chime(){ const n = performance.now(); if (n - noteT < 55) return; note = n - noteT > 900 ? 0 : (note + 1) % SCALE.length; noteT = n; tone(392 * Math.pow(2, SCALE[note] / 12), .05, .22); }
function fanfare(){ [0, 4, 7, 12].forEach((s, i) => setTimeout(() => tone(330 * Math.pow(2, s / 12), .09, .4, 'triangle'), i * 90)); }
function whoosh(id){ const s = { kirlangic:[330, 1320, .45], balina:[220, 70, .9], baykus:[523, 262, .6], kaplumbaga:[392, 523, .35], deniz:[180, 720, 1.1], ejder:[262, 784, 1.2] }[id]; tone(s[0], .13, s[2], 'triangle', s[1]); tone(s[0] * 1.5, .05, s[2], 'sine', s[1] * 1.5); }
const wake = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} }, buzz = ms => { try { set.titresim && navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
// settings: sound is also in the pause window, everything is in the window behind the gear
function change(k){ set[k] = !set[k]; store.set('isik-' + k, set[k] ? '1' : '0'); settings(); if (k === 'ses' && set.ses) wake(); if (k === 'titresim') buzz(30); if (k === 'sade') plainer(); if (k === 'yon') pads(); }
function pads(){ $('pad').hidden = !set.yon; Keys.release(); } Keys.steer = (x, y) => { if (mode === 'play'){ stick = null; input.x = x; input.y = y; } };
function settings(){ for (const b of document.querySelectorAll('[data-set]')) b.setAttribute('aria-checked', set[b.dataset.set]); }
$('ara').querySelector('[data-set]').onclick = () => change('ses');
// the opening film: the home screen under it waits, and both share the sound setting
Intro.heard = on => { if (set.ses !== on) change('ses'); }; Intro.after = () => { $('ana').inert = false; }; $('ana').inert = Intro.on; if (!Draw) Intro.end();
Home.start({ icon:ICON, play:begin, change, arrange, look, angle:() => ANGLES[angle].textContent.trim(), show:settings, film(){ Intro.play(); $('ana').inert = true; $('skip').focus({ preventScroll:true }); } });

/* ---------- input: drag anywhere, the thumb stick (tuslar.js), or arrow keys / WASD, space for the power, E for the split and Esc or P for a pause ---------- */
const input = { x:0, y:0 }, keys = {}; let stick = null; const cv = $('cv');
cv.addEventListener('pointerdown', e => { if (mode !== 'play' || stick || Keys.held) return; stick = { id:e.pointerId, x:e.clientX, y:e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
cv.addEventListener('pointermove', e => { if (!stick || e.pointerId !== stick.id) return; const dx = e.clientX - stick.x, dy = e.clientY - stick.y, l = Math.hypot(dx, dy); if (l < 8){ input.x = input.y = 0; return; } input.x = dx / l; input.y = dy / l; if (l > 64){ stick.x = e.clientX - dx / l * 64; stick.y = e.clientY - dy / l * 64; } });
const lift = e => { if (stick && e.pointerId === stick.id){ stick = null; input.x = input.y = 0; } }; for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(k, lift);
const DIR = { ArrowLeft:[-1, 0], KeyA:[-1, 0], ArrowRight:[1, 0], KeyD:[1, 0], ArrowUp:[0, -1], KeyW:[0, -1], ArrowDown:[0, 1], KeyS:[0, 1] };
function key(e, on){ if (mode === 'kamera' && on && e.code === 'Escape') looked(); if (mode !== 'play') return; if (e.code === 'Escape' || e.code === 'KeyP'){ if (on && !e.repeat) (paused ? resume : pause)(); return; } if (paused) return; if (offer && on && /^Digit[123]$/.test(e.code)){ take(offer[e.code[5] - 1]); return; } if (e.code === 'Space' || e.code === 'KeyE'){ if (e.target.closest && e.target.closest('#cards')) return; e.preventDefault(); if (on && !e.repeat) (e.code === 'Space' ? doPower : doSplit)(); return; } if (!DIR[e.code]) return; e.preventDefault(); keys[e.code] = on; let x = 0, y = 0; for (const k in keys) if (keys[k]){ x += DIR[k][0]; y += DIR[k][1]; } const l = Math.hypot(x, y) || 1; input.x = x / l; input.y = y / l; }
addEventListener('keydown', e => key(e, true)); addEventListener('keyup', e => key(e, false)); addEventListener('blur', () => { for (const k in keys) keys[k] = false; stick = null; input.x = input.y = 0; Keys.release(); }); pads();
const doSplit = () => { if (mode === 'play' && !count && W.split(W.teams[0])){ tone(523, .1, .25, 'triangle'); buzz(20); } }, doPower = () => { if (mode !== 'play' || count) return; const me = W.teams[0]; if (!W.power(me) && me.main && W.time > me.cd && SPIRITS[spirit].id === 'kaplumbaga') say('Fener için en az 18 ışık gerek', 1.4); };
for (const [id, fn] of [['split', doSplit], ['power', doPower]]){ $(id).addEventListener('pointerdown', e => { e.preventDefault(); fn(); }); $(id).addEventListener('click', e => { if (e.detail === 0) fn(); }); } document.addEventListener('contextmenu', e => e.preventDefault());

/* ---------- loop ---------- */
let last = 0, sum = 0, cnt = 0, before = 0, locked = false, plain = false;
// weak phone: fewer pixels first, then fewer creatures. One long frame must not decide, so each counts for at most a tenth of a second. If that did not help (a phone that is held at 30 frames by its battery saver), put the picture back.
const TOP = Math.min(2, devicePixelRatio || 1), LEVELS = [TOP, ...[1.5, 1.1, .9].filter(q => q < TOP - .05)]; let level = 0; Draw.quality = TOP;
// "Sade görüntü": start from the lightest picture and stay there
function plainer(){ plain = set.sade; level = plain ? LEVELS.length - 1 : 0; Draw.quality = plain ? Math.min(.9, TOP) : TOP; shown = plain ? 80 : 150; if (W) W.shown = shown; before = sum = cnt = 0; locked = false; } settings(); if (Draw && set.sade) plainer();
function adapt(raw){ sum += clamp(raw, 0, .1); if (++cnt < 50) return; const avg = sum / cnt; sum = cnt = 0; if (locked || plain || window.__steady) return; if (before && avg > before * .93){ level = 0; Draw.quality = TOP; W.shown = shown = 150; locked = true; return; }
  if (avg < .0235 || shown < 100){ before = 0; return; } before = avg; if (level < LEVELS.length - 1){ level = Math.min(LEVELS.length - 1, level + (avg > .038 ? 2 : 1)); Draw.quality = LEVELS[level]; } else W.shown = shown = 80; }
function frame(now){ requestAnimationFrame(frame); const raw = (now - last) / 1000, real = Math.max(0, Math.min(.034, raw)); last = now; if (raw > .5 || Draw.lost() || Intro.on || (mode === 'menu' && !warm) || still) return; // came back from the background, or nothing on the picture moves
  if (mode === 'menu') warm = false; else adapt(raw);
  const dt = offer && W.left > 4 ? real * .05 : real, me = W.teams[0]; steer(me); if (count > 0) counting(Math.min(raw, .1)); else if (mode !== 'end') W.step(dt); else { W.time += dt; for (const c of W.clusters){ c.vx = c.vy = 0; c.c = Math.min(1, c.c + dt); } } for (const c of W.clusters) Draw.flock(c, dt); for (const c of W.decoys) Draw.flock(c, dt); events();
  if (mode === 'play'){ if (!warned && W.left < 30){ warned = true; say('Son 30 saniye!', 1.6); } if (!count) tips(); evolve(); if ((hudT -= real) <= 0){ hudT = .12; hud(); } if (W.left <= 0) finish(); } else if (mode === 'duzen' && (hudT -= real) <= 0){ hudT = .12; hud(); } if (mode !== 'menu') camera(real); Draw.frame(real, { air:mode !== 'end', labels:mode === 'play', stick:mode === 'play' && thumb() }); }
// a low camera squeezes the ground from top to bottom: the swarm goes where the thumb points on the screen
function steer(me){ const y = input.y / Math.cos(Draw.view.a), k = Math.hypot(input.x, input.y) / (Math.hypot(input.x, y) || 1); me.ix = input.x * k; me.iy = y * k; }
// one stick at a time: where the thumb drags on the open field, otherwise the fixed one
function thumb(){ const s = stick ? { x:stick.x, y:stick.y, r:58 } : set.yon && Keys.spot(); if (s){ const k = s.r * .6 * (stick ? 1 : Keys.pull); s.dx = input.x * k; s.dy = input.y * k; } return s; }
if (location.hash === '#debug') window.__isik = { get W(){ return W; }, get mode(){ return mode; }, get count(){ return count; }, set count(v){ count = v; if (!v) $('say').className = ''; }, get paused(){ return paused; }, get offer(){ return offer; }, Draw, play, finish, take, choose:Home.choose, set map(i){ Home.world(i); }, set, camera:(x, y, z) => { Draw.view.x = x; Draw.view.y = y; Draw.view.z = z; }, auto:v => { W.teams[0].bot = v; }, input, fast(s){ for (let i = 0; i < s * 30; i++) W.step(1 / 30); W.ev.length = 0; settle(); } };
}
