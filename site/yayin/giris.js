// Germ Gang: the opening film (video/), over the menu while the game gets ready underneath. It plays whenever the game is opened, and from the settings. Where the phone lets no film begin by itself (iPhones that save power) or the player wants things to keep still, its picture waits with a button to play it.
'use strict';
const Intro = (() => {
const $ = id => document.getElementById(id), box = $('intro'), film = $('film'), name = $('introT'), snd = $('introS'), TITLE = 7.5; // second at which the logo lands in the sky
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const wide = matchMedia('(min-aspect-ratio:21/20)'), me = { on:false, play, end, after(){}, heard:null }; let watch = 0, stuck = 0, seen = 0, blob = false, held = false;

function mark(){ snd.setAttribute('aria-pressed', !film.muted); snd.setAttribute('aria-label', film.muted ? 'Sesi aç' : 'Sesi kapat'); }
function pick(){ const n = 'giris-' + (wide.matches ? 'yatay' : 'dikey'); film.poster = `resim/${n}.webp?v=f18c2323f4`; film.src = `video/${n}.mp4?v=77ec0b42b5`; blob = false; }
// Browsers may refuse sound until the first touch: then the film goes on silently and the sound button shows it.
function roll(){ const p = film.play(); if (p) p.catch(e => { if (!me.on || e.name === 'AbortError' || film.error) return; if (e.name === 'NotAllowedError' && !film.muted){ film.muted = true; mark(); roll(); } else if (e.name === 'NotAllowedError') hold(); else end(); }); }
function hold(){ held = true; clearInterval(watch); box.classList.add('bekler'); $('oynat').focus({ preventScroll:true }); }
function go(){ if (!held) return; held = false; box.classList.remove('bekler'); film.muted = read('isik-ses') === '0'; mark(); roll(); stuck = 0; clearInterval(watch); watch = setInterval(look, 100); }
function play(still){ if (me.on) return; me.on = true; held = false; seen = stuck = 0; name.getAnimations().forEach(a => a.cancel()); box.className = ''; box.hidden = false; film.muted = read('isik-ses') === '0'; mark(); pick(); if (still === true) return hold(); roll(); clearInterval(watch); watch = setInterval(look, 100); }
function look(){ const t = film.currentTime; if (t !== seen || document.hidden) stuck = 0; else if (++stuck > 60) return end(); seen = t; if (t >= TITLE) box.classList.add('titled'); } // nothing moved for six seconds: straight to the menu
function end(){ if (!me.on) return; me.on = false; held = false; clearInterval(watch); write('isik-giris', '1'); const to = document.querySelector('#logo svg'), a = name.getBoundingClientRect(), b = to && to.getBoundingClientRect();
  if (box.classList.contains('titled') && b && b.width) name.animate([{ transform:'none' }, { transform:`translate(${b.x + b.width / 2 - a.x - a.width / 2}px,${b.y + b.height / 2 - a.y - a.height / 2}px) scale(${b.width / a.width})` }], { duration:560, easing:'cubic-bezier(.5,0,.2,1)', fill:'forwards' }); // the logo flies to its place in the menu
  box.classList.add('out'); const v = film.volume; let k = 1; const down = setInterval(() => { k -= .1; if (k > 0 && !me.on) film.volume = v * k; else clearInterval(down); }, 50);
  setTimeout(() => { clearInterval(down); film.volume = v; if (me.on) return; box.hidden = true; film.pause(); film.removeAttribute('src'); film.load(); }, 600); me.after(); }

film.addEventListener('ended', () => setTimeout(end, 250));
film.addEventListener('error', () => { if (!me.on || !film.getAttribute('src')) return; if (blob) return end(); blob = true; const from = film.currentTime, src = film.src; fetch(src).then(r => r.ok ? r.blob() : Promise.reject()).then(b => { if (!me.on || film.src !== src) return; film.src = URL.createObjectURL(b); film.currentTime = from; roll(); }).catch(end); }); // some servers cannot serve a film in pieces, which iPhones insist on: fetch it whole once
wide.addEventListener('change', () => { if (!me.on) return; const t = film.currentTime; pick(); if (held) return; film.currentTime = t; roll(); }); // phone turned
document.addEventListener('visibilitychange', () => { if (me.on && !held) document.hidden ? film.pause() : roll(); });
function hear(on){ film.muted = !on; mark(); if (me.heard) me.heard(on); else write('isik-ses', on ? '1' : '0'); if (on && !held) roll(); }
snd.onclick = () => hear(film.muted); $('skip').onclick = end; $('oynat').onclick = go; film.onclick = () => { if (held) return go(); if (film.muted && read('isik-ses') !== '0') hear(true); }; // a touch anywhere brings the sound the browser held back
addEventListener('keydown', e => { if (me.on && e.code === 'Escape') end(); });

// not when the game was only left for a moment: on the way back from signing in or through an invitation (#…), with the button of the browser, or when the game loads itself again and has left a mark (isik-gecis, good for once)
function passing(){ let m = null; try { m = sessionStorage.getItem('isik-gecis'); sessionStorage.removeItem('isik-gecis'); } catch (e) {} const n = performance.getEntriesByType('navigation')[0]; return !!m || /^#(?!debug$)./.test(location.hash) || !!n && n.type === 'back_forward'; }
if (!passing()){ if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play(); else if (!read('isik-giris')) play(true); }
return me; })();
