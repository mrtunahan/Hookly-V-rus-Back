// Germ Gang: the lives. Every round costs one. Five can be saved up, one comes back every quarter of an hour, and up to ten a day can be had for watching an ad (numbers: CAN in veri.js, counting: ilerleme.js).
// On the home screen they are a glass heart with as much liquid in it as there are lives; it opens the window with all five.
'use strict';
const Can = (() => {
const $ = q => document.querySelector(q), btn = $('#can'), clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; }, put = (e, t) => { if (e.innerHTML !== t) e.innerHTML = t; }, name = (e, t) => { if (e.getAttribute('aria-label') !== t) e.setAttribute('aria-label', t); };
// part: how full it is, 0 to 1. The glass, the liquid that moves in it, then the edge and the light on it
const heart = part => `<svg class="kalp" viewBox="0 0 48 46" style="--p:${part}" aria-hidden="true"><use href="#y-kalp"/><g clip-path="url(#kalpK)"><g class="sv"><path class="d1" d="M-48 0q12-5 24 0t24 0 24 0 24 0 24 0 24 0V46H-48z"/><path class="d2" d="M-48 3q12 5 24 0t24 0 24 0 24 0 24 0 24 0V46H-48z"/></g></g><use href="#y-kalpU"/><text x="24" y="28.500"></text></svg>`;
const me = { open, show, heart, ad:null }; // ad: where the ads of the published game are plugged in, a function that shows one and resolves to true when it was watched to its end. Without it a sample takes its place
let timer = 0, had = -1, then = null, film = 0, form = '', full = -1; // had, full, form: what the heart and the window show just now

const still = () => Sivi.plain || matchMedia('(prefers-reduced-motion: reduce)').matches, pop = e => { if (e.animate && !still()) e.animate([{ scale:'1' }, { scale:'1.3 1.12', offset:.25 }, { scale:'.92 1.08', offset:.55 }, { scale:'1' }], { duration:520, easing:'ease-out' }); };
// the heart on the home screen and the open window; once a second, only while a life is on its way
btn.innerHTML = heart(1) + '<small hidden></small>'; const [glass, left] = btn.children;
function show(){ clearTimeout(timer); if ($('#ana').hidden || document.hidden) return; const c = Prog.lives(); put(glass.lastChild, String(c.n)); glass.style.setProperty('--p', c.n / CAN.top); left.hidden = !c.left; if (c.left) put(left, clock(c.left)); name(btn, `${c.n} can${c.left ? `, sonraki ${Math.ceil(c.left / 6e4)} dakika sonra` : ', hepsi dolu'}`); if (had >= 0 && c.n > had) pop(glass); had = c.n;
  if (!$('#perde').hidden && $('.box .canlar')) fill(c); if (c.left) timer = setTimeout(show, 1005 - Date.now() % 1000); }

/* ---------- the window: five hearts, when the next one is full, and the way to one more. go: what was to begin when there was none left; more: a life has just been won ---------- */
function open(go, more){ then = go || null; Home.win('', `<div class="canlar"><div class="kalpler" role="img">${heart(0).repeat(CAN.top)}</div><p class="sonraki"></p><div class="dugme"></div><p class="yazi">Her tur 1 can harcar. ${CAN.ms / 6e4}&nbsp;dakikada 1 can yenilenir.</p></div>`, more); form = ''; full = more ? Prog.lives().n - 1 : CAN.top; show(); const b = $('.canlar .go'); if (b) b.focus({ preventScroll:true }); }
function fill(c){ const box = $('.box .canlar'), grow = c.left ? 1 - c.left / CAN.ms : 0; box.querySelectorAll('.kalp').forEach((h, i) => { h.style.setProperty('--p', i < c.n ? 1 : i === c.n ? (grow * .92).toFixed(3) : 0); if (i >= full && i < c.n) pop(h); }); full = c.n;
  put($('#perdeT'), c.n ? 'Canların' : 'Canın bitti'); name(box.firstChild, `${CAN.top} candan ${c.n} tanesi dolu`); put(box.querySelector('.sonraki'), c.left ? `Sonraki can <b>${clock(c.left)}</b> sonra` : 'Bütün canların dolu.');
  const room = c.n < CAN.top, start = then && c.n > 0, now = [start, room, c.ads].join(); if (now === form) return; form = now; const d = box.querySelector('.dugme'), in_ = d.contains(document.activeElement);
  d.innerHTML = (start ? '<button class="go" data-basla>Salgını Başlat</button>' : '') + (room && c.ads ? `<button class="${start ? 'duz' : 'go'}" data-reklam><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.500 5.500v13l11-6.500z"/></svg>Reklam izle, 1 can al</button>` : '') + (room ? `<p class="yazi">${c.ads ? `Bugün ${c.ads} reklam hakkın var.` : `Bugünkü ${CAN.reklam} reklam hakkını kullandın. Yarın yenilenir.`}</p>` : '');
  if (in_) (d.querySelector('button') || $('#perde [data-x]')).focus({ preventScroll:true }); }

/* ---------- an ad. Whoever closes it before its end gets nothing ---------- */
const LONG = 5; // seconds of the sample
const sample = () => new Promise(done => { const n = ++film, t0 = performance.now(); Home.win('Reklam yeri', `<div class="reklam"><p>Yayınlanan oyunda burada bir reklam oynar. Bu denemede yalnızca ${LONG} saniye beklersin.</p><div class="tup"><i class="su"></i><b></b></div><p class="yazi">Erken kapatırsan can gelmez.</p></div>`, true); const box = $('.box .reklam');
  (function step(){ if (n !== film || $('#perde').hidden || !box.isConnected) return done(false); const q = (performance.now() - t0) / 1000 / LONG; box.querySelector('.su').style.width = Math.min(100, q * 100).toFixed(1) + '%'; put(box.querySelector('b'), `${Math.max(0, Math.ceil(LONG * (1 - q)))} sn`); if (q >= 1) return done(true); setTimeout(step, 200); })(); });
async function watch(){ const go = then, c = Prog.lives(); if (c.n >= CAN.top || c.ads < 1) return; let seen = false; try { seen = await (me.ad || sample)() === true; } catch (e) {} if (!seen || !Prog.gift()) return show(); open(go, true); Home.game.cheer(); }

$('#perde').addEventListener('click', e => { const b = e.target.closest('.canlar button'); if (!b) return; if ('basla' in b.dataset){ const go = then; Home.down(); go(); } else if ('reklam' in b.dataset) watch(); });
btn.onclick = () => open(); document.addEventListener('visibilitychange', show);
return me; })();
