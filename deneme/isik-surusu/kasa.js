// Germ Gang: the two places where the published game plugs in something from outside. An ad that is watched for a reward (a life, twice the iksir of a round, the present of the day), and the counter where things cost money (iksir, the season card, no more ads).
// Nothing is given for closing an ad early, and no ad ever starts by itself. In this trial samples stand in both places: five seconds of waiting, and a window that says that nothing is sold here.
'use strict';
const Kasa = (() => {
const LONG = 5, $ = q => document.querySelector(q), put = (e, t) => { if (e.innerHTML !== t) e.innerHTML = t; }; let film = 0;
// ad: shows an ad and resolves to true when it was watched to its end. pay: takes a name out of veri.js (PAKET, 'kart', 'reklamsiz') and resolves to true when it was paid for
const me = { ad:null, pay:null, reward, buy };
// what: what does not come when the ad is closed early. Whoever has paid for no ads gets the reward at once
async function reward(what){ if (Prog.s.reklamsiz) return true; try { return await (me.ad || sample)(what) === true; } catch (e) { return false; } }
const sample = what => new Promise(done => { const n = ++film, t0 = performance.now(); Home.win('Reklam yeri', `<div class="reklam"><p>Yayınlanan oyunda burada bir reklam oynar. Bu denemede yalnızca ${LONG} saniye beklersin.</p><div class="tup"><i class="su"></i><b></b></div><p class="yazi">Erken kapatırsan ${what} gelmez.</p></div>`, !$('#perde').hidden); const box = $('.box .reklam');
  (function step(){ if (n !== film || $('#perde').hidden || !box.isConnected) return done(false); const q = (performance.now() - t0) / 1000 / LONG; box.querySelector('.su').style.width = Math.min(100, q * 100).toFixed(1) + '%'; put(box.querySelector('b'), `${Math.max(0, Math.ceil(LONG * (1 - q)))} sn`); if (q >= 1) return done(true); setTimeout(step, 200); })(); });
// name and price are said again before anything is paid
async function buy(id, name, price){ if (me.pay){ let ok = false; try { ok = await me.pay(id) === true; } catch (e) {} return ok && Prog.bought(id); }
  Home.win('Ödeme yeri', `<div class="reklam"><p><b>${name}, ${price}</b></p><p>Yayınlanan oyunda burada telefonunun mağazası ödemeyi alır.</p><p class="yazi">Bu denemede para alınmaz, bir şey satılmaz. Fiyatlar örnektir.</p></div><button class="go" data-x>Tamam</button>`); return false; }
return me; })();
