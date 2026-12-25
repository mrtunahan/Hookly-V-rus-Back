// Germ Gang: the colours of the pages, the home screen, the step with mode and map, and the small windows. The four tabs and the characters page are in sekmeler.js.
'use strict';
const store = { get:k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set:(k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

/* ---------- "Kendi Rengin": the pages take the colours of the player's germ (TONE in sanat.js); stil.css says where each one goes ---------- */
const Tema = (() => {
const of = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const B = of(b); return '#' + of(a).map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const light = h => of(h).reduce((a, v, i) => { v /= 255; return a + (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4) * [.2126, .7152, .0722][i]; }, 0), reads = (a, b) => { const p = light(a), q = light(b); return (Math.max(p, q) + .05) / (Math.min(p, q) + .05); };
function tones(look){ const [d0, d1, d2] = TONE[look], W = '#ffffff'; let z = d2; for (let t = .05; reads(z, d0) < 4.6 && t < .6; t += .05) z = mix(d2, W, t); let v = d1; for (let t = .1; reads(v, W) < 4.6 && t < 1; t += .1) v = mix(d1, d0, t); return { vurgu:v, d0, d1, d2, zemin:z, soluk:mix(d0, W, .28), sat:mix(d2, W, .86), yol:mix(d2, W, .7), bos:mix(z, W, .3), golge:mix(z, d1, .5), dgolge:mix(z, d0, .45), a2:mix(d2, W, .62) }; } // the ground gets a little lighter until the deep colour can be read on it
const me = { look:0, now:null, tones, reads, mix, set(look){ me.look = look; me.now = tones(look); const s = document.documentElement.style; for (const k in me.now) s.setProperty('--' + k, me.now[k]); },
  inside:(look, big) => { const c = TONE[look][2]; return big ? `--a1:#fff;--a2:${mix(c, '#ffffff', .62)}` : `--a1:${mix(c, '#ffffff', .6)};--a2:${mix(c, '#ffffff', .15)}`; } };
return me; })();

const Home = (() => {
const $ = q => document.querySelector(q), all = q => [...document.querySelectorAll(q)], num = (k, top) => clamp(+store.get(k) | 0, 0, top);
const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`, esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
const face = (spirit, skin = 0) => `<i class="face" style="--c:${spirit};--v:${skin}"></i>`, small = (spirit, skin = 0) => `<span class="kap" style="${Tema.inside(skin ? 5 + skin : spirit)}">${face(spirit, skin)}</span>`, ofLook = l => l > 5 ? small(l === 6 ? 1 : 4, l - 5) : small(l);
const file = (spirit, skin = 0) => `resim/${SPIRITS[spirit].pic}${['', '-gece', '-cimen'][skin]}.webp`, big = (spirit, skin = 0, k = 1.12, more = '', cls = '') => `<div class="kap ana ${cls}" style="--k:${k};${Tema.inside(skin ? 5 + skin : spirit, true)}">${more}<img class="kar" src="${file(spirit, skin)}" width="512" height="512" alt="" draggable="false"></div>`;
const world = (i, cls = '') => `<span class="kap har ${cls}" style="--c:${i}"></span>`;
const me = { spirit:num('isik-ruh', 5), map:num('isik-harita', 4), look:num('isik-yuz', 7), name:(store.get('isik-ad') || '').slice(0, 12), start, open, close, choose, world:toWorld, settings, go, step, top, $, all, ico, esc, face, small, ofLook, big, dish:world };
const LOOK8 = [...SPIRITS.map((s, i) => [s.name, i, 0]), ['Gece', 1, 1], ['Çimen', 4, 2]]; // pictures for the profile
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let game, tab = null, back = null;

/* ---------- home: your germ in the dish, the six to choose from below it ---------- */
const shelf = () => SPIRITS.map((s, i) => `<button role="radio" data-i="${i}" aria-label="${s.name}, ${s.power}" aria-checked="${i === me.spirit}" tabindex="${i === me.spirit ? 0 : -1}">${small(i, Prog.skin(i))}</button>`).join('');
// a row of round choices: a tap or the arrow keys
function choices(box, n, now, pick){ box.onclick = e => { const b = e.target.closest('[role=radio]'); if (!b || b.disabled) return; pick(+b.dataset.i); const c = box.isConnected && box.querySelector('[aria-checked=true]'); if (c) c.focus({ preventScroll:true }); }; box.onkeydown = e => { const d = { ArrowRight:1, ArrowDown:1, ArrowLeft:n - 1, ArrowUp:n - 1 }[e.code]; if (!d) return; e.preventDefault(); pick((now() + d) % n); const b = box.querySelector('[aria-checked=true]'); if (b) b.focus(); }; }
function germ(jump){ const s = SPIRITS[me.spirit], skin = Prog.skin(me.spirit), b = $('#buyuk'), pic = b.firstChild; Tema.set(Prog.look(me.spirit)); $('#vitrin').innerHTML = shelf(); $('#etiket').textContent = s.name.toLocaleUpperCase('tr'); b.setAttribute('aria-label', `${s.name}, gücünü gör`); if (pic.getAttribute('src') !== file(me.spirit, skin)) pic.src = file(me.spirit, skin); b.classList.remove('zip'); if (jump){ void b.offsetWidth; b.classList.add('zip'); } }
function choose(i){ if (i === me.spirit) return; const a = $('#ana'); if (!tab){ a.style.background = Tema.now.zemin; a.classList.remove('boyan'); void a.offsetWidth; a.classList.add('boyan'); $('#boya').onanimationend = () => { a.classList.remove('boyan'); a.style.background = ''; }; if (calm.matches) $('#boya').onanimationend(); } me.spirit = i; store.set('isik-ruh', i); germ(true); }
me.shelf = shelf; me.choices = choices; me.dress = () => germ(false);
function top(){ const n = me.name || 'Oyuncu', f = LOOK8[me.look], w = Prog.waiting(); $('#ad').textContent = n; $('#prof .kap').outerHTML = small(f[1], f[2]); $('#prof').setAttribute('aria-label', `Profilini düzenle: ${n}`); all('.elmas b').forEach(b => { b.textContent = Prog.s.gem.toLocaleString('tr'); }); $('#gem').setAttribute('aria-label', `${Prog.s.gem} VirusGem, atölyeyi aç`); $('#mod span').textContent = MAPS[me.map].name; $('#mod').setAttribute('aria-label', `Mod ve harita seç. Harita: ${MAPS[me.map].name}`); all('[data-s]').forEach(b => b.classList.toggle('var', !!w[b.dataset.s])); }
function toWorld(i){ me.map = i; store.set('isik-harita', i); top(); }

/* ---------- the page over the home screen: a tab, or the characters ---------- */
function go(t){ if (!t || tab === t) return shut(); tab = t; $('#sayfa').hidden = false; Pages.show(t); lock(); $('#sayfaX').focus({ preventScroll:true }); }
function shut(){ const b = tab && ($(`[data-s=${tab}]`) || $('#buyuk')); tab = null; $('#sayfa').hidden = true; $('#sayfa').innerHTML = ''; germ(false); top(); lock(); if (b) b.focus({ preventScroll:true }); }
function lock(){ const over = !$('#perde').hidden || !$('#kur').hidden, full = tab === 'karakterler'; $('#sayfa').classList.toggle('tam', full); $('#menu').inert = over || !!tab; $('#sekme').inert = over || full; $('#sayfa').inert = over; all('[data-s]').forEach(b => b.setAttribute('aria-expanded', b.dataset.s === tab)); }

/* ---------- the step after the character: mode and map. From "Salgını Başlat" its button starts the round, from "Mod" it goes back, from a duel it starts the duel ---------- */
let from = null, why = '';
function setup(){ $('#kur .haritalar').innerHTML = MAPS.map((m, i) => `<button role="radio" data-i="${i}" aria-label="${m.name}">${world(i)}</button>`).join(''); choices($('#kur .haritalar'), 5, () => me.map, i => { toWorld(i); picture(); }); $('#kurX').onclick = leave; $('#basla').onclick = () => why === 'mod' ? leave() : game.play(why, why === 'duello' ? Prog.invite(me.map) : null); }
function picture(){ const m = MAPS[me.map]; $('#kurP').style.backgroundImage = `url(resim/harita-${m.id}.webp)`; $('#kurP').setAttribute('aria-label', m.name); $('#kurA').textContent = m.name; $('#kural').textContent = m.rule; all('#kur .haritalar button').forEach((b, i) => { b.setAttribute('aria-checked', i === me.map); b.tabIndex = i === me.map ? 0 : -1; }); }
function step(kind){ from = document.activeElement; why = kind; $('#kurT').textContent = kind === 'duello' ? 'Düello haritası' : 'Mod ve harita'; $('#kur .iki').hidden = kind === 'duello'; $('#basla').textContent = kind === 'mod' ? 'Tamam' : 'Başla'; picture(); $('#kur').hidden = false; lock(); $('#basla').focus({ preventScroll:true }); }
function leave(){ $('#kur').hidden = true; lock(); if (from) from.focus({ preventScroll:true }); }

/* ---------- small windows: profile and settings ---------- */
function win(title, html){ back = document.activeElement; $('#perde .box').innerHTML = `<div class="bas"><h2 id="perdeT">${title}</h2><button class="yuv" data-x aria-label="Kapat">${ico('kapat')}</button></div><div class="ic">${html}</div>`; $('#perde').hidden = false; lock(); $('#perde [data-x]').focus({ preventScroll:true }); }
function down(){ $('#perde').hidden = true; lock(); if (back) back.focus({ preventScroll:true }); }
function profile(){ let look = me.look; win('Profilin', `<label for="isim">Oyuncu adı</label><input id="isim" class="yazgi" maxlength="12" autocomplete="off" placeholder="Oyuncu" value="${esc(me.name)}"><label id="yl">Resmin</label><div class="yuzler" role="radiogroup" aria-labelledby="yl">${LOOK8.map(([n, c, v], i) => `<button role="radio" data-i="${i}" aria-label="${n}" aria-checked="${i === look}">${small(c, v)}</button>`).join('')}</div><button class="go" id="kaydet">Kaydet</button>`); choices($('.yuzler'), 8, () => look, i => { look = i; all('.yuzler button').forEach((b, k) => b.setAttribute('aria-checked', k === i)); });
  const save = () => { me.name = $('#isim').value.trim(); me.look = look; store.set('isik-ad', me.name); store.set('isik-yuz', look); top(); down(); }; $('#kaydet').onclick = save; $('#isim').onkeydown = e => { if (e.key === 'Enter') save(); }; }
function settings(){ const row = (k, n, t = '') => `<button class="satir" role="switch" data-set="${k}"><span>${n}${t && `<small>${t}</small>`}</span><i class="anahtar"></i></button>`; win('Ayarlar', `${row('ses', 'Ses')}<button class="satir" role="switch" aria-checked="false" disabled><span>Müzik</span><em>Yakında</em></button>${row('titresim', 'Titreşim')}${row('yon', 'Yön kolu')}<button class="satir" id="yerlestir"><span>Tuşları yerleştir</span>${ico('ileri')}</button><button class="satir" id="kamera"><span>Kamera açısı<small>${game.angle()}</small></span>${ico('ileri')}</button>${row('sade', 'Sade görüntü', 'Oyun takılırsa aç.')}<button class="duz" id="again0">Giriş filmini izle</button>`); game.show(); all('.box [data-set]').forEach(b => b.onclick = () => game.change(b.dataset.set)); $('#yerlestir').onclick = () => { down(); game.arrange(); }; $('#kamera').onclick = () => { down(); game.look(); }; $('#again0').onclick = () => { down(); game.film(); }; }

function open(t){ $('#ana').hidden = false; germ(false); top(); if (t) go(t); else $('#go').focus({ preventScroll:true }); }
function close(){ tab = null; $('#sayfa').innerHTML = ''; $('#sayfa').hidden = $('#perde').hidden = $('#kur').hidden = true; lock(); $('#ana').hidden = true; }
function start(g){ game = me.game = g; setup(); germ(false); top(); choices($('#vitrin'), 6, () => me.spirit, choose); all('[data-s]').forEach(b => b.onclick = () => go(b.dataset.s)); $('#gem').onclick = () => go('atolye'); $('#prof').onclick = profile; $('#cark').onclick = settings; $('#mod').onclick = () => step('mod'); $('#go').onclick = () => step(''); $('#buyuk').onclick = () => go('karakterler'); $('#sayfa').addEventListener('click', e => { if (e.target.closest('#sayfaX')) shut(); }); $('#perde').onclick = e => { if (e.target === $('#perde') || e.target.closest('[data-x]')) down(); }; lock();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('#ana').hidden) top(); }); // a new day may have begun
  addEventListener('keydown', e => { if (e.code !== 'Escape' || $('#ana').hidden || $('#ana').inert) return; if (!$('#perde').hidden) down(); else if (!$('#kur').hidden) leave(); else if (tab) shut(); }); }
return me; })();
