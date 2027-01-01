// Germ Gang on the website: connects the ads (kasa.js) with Google's ads for web games (AdSense, H5 Games Ads, Ad Placement API). data-reklam of the page holds the publisher number and "acik", or "deneme" for Google's test ads; site/reklam.sh has site/kur.sh write it there, together with the pages about privacy that tell of it. Empty: nothing of Google is loaded, nothing is asked or sent.
// The ads are asked for as child-directed and never personalised: children may play. Nothing about the player goes to Google from here, no name, no account, no progress.
'use strict';
(() => {
const [pub, how] = (document.documentElement.dataset.reklam || '').split(' '); if (!/^pub-\d{10,20}$/.test(pub || '')) return;
const LONG = 8e3, SHORT = 3e3, queue = window.adsbygoogle = window.adsbygoogle || [], push = o => window.adsbygoogle.push(o), $ = q => document.querySelector(q); let script = null, ready = false;
queue.requestNonPersonalizedAds = 1;
const saved = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, heard = () => saved('isik-ses') !== '0' || saved('isik-muzik') === '1' ? 'on' : 'off'; // whether the game is played with sound: Google then also takes ads that need it
// Google's script, once. Where it cannot be loaded (no connection, an ad blocker) the next ad that is asked for tries again
function load(){ if (script) return; const s = script = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'; s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-' + pub; s.dataset.adClient = 'ca-' + pub; s.dataset.tagForAgeTreatment = '1'; s.dataset.tagForChildDirectedTreatment = '1'; /* the newer and the older name of the same wish */ if (how === 'deneme') s.dataset.adbreakTest = 'on';
  s.onload = () => { ready = true; }; s.onerror = () => { s.remove(); script = null; s.dispatchEvent(new Event('bitti')); }; push({ preloadAdBreaks:'on', sound:heard() }); document.head.append(s); }

// one ad. Resolves to true (watched to its end, or shown after a round), false (closed early) or 'yok'. Google answers by itself when there is none; if it does not answer in time the game goes on, and what comes later is not shown any more
function one(kind, name, limit, gone){ return new Promise(done => { let over = false, on = false, won = false; const end = v => { if (over) return; over = true; clearTimeout(timer); done(v); }, timer = setTimeout(() => { if (!on) end('yok'); }, limit), last = () => end(!on ? 'yok' : kind !== 'reward' || won);
  if (script) script.addEventListener('bitti', () => end('yok')); gone(() => { if (!on) end(false); });
  push({ type:kind, name, beforeAd:() => { on = true; if (over) $('#dur').click(); /* came after all: a round that has begun waits */ }, afterAd:() => setTimeout(last, 1e3), adBreakDone:last,
    ...(kind === 'reward' && { beforeReward:show => { if (!over) show(); }, adViewed:() => { won = true; }, adDismissed:() => {} }) }); }); }

// for a reward. An ad that was fetched ahead opens at once; only when it takes longer a small window says so, and closing it means never mind
const NAME = { can:'can', 'iki kat iksir':'iki-kat', hediye:'hediye' };
Kasa.ad = async what => { load(); push({ sound:heard() }); let box = null, leave = null; const wait = setTimeout(() => { Home.win('Reklam geliyor', '<p class="bekler">Birkaç saniye sürebilir.</p><button class="go" data-x>Vazgeç</button>', !$('#perde').hidden); box = $('.box .bekler'); }, 500), look = setInterval(() => { if (box && leave && ($('#perde').hidden || !box.isConnected)) leave(); }, 100);
  const got = await one('reward', NAME[what] || 'odul', LONG, f => { leave = f; }); clearTimeout(wait); clearInterval(look); if (got === false && box && box.isConnected && !$('#perde').hidden) Home.down(); return got; };
// after a round: only when Google's script is there already. The game never waits for it to load
Kasa.ara = async () => { if (!ready){ load(); return false; } push({ sound:heard() }); return await one('next', 'tur-arasi', SHORT, () => {}) === true; };
// fetched ahead once the game stands, so that the first picture does not wait for it. With Premium nobody is shown an ad: then nothing is loaded
const first = () => setTimeout(() => { if (!Prog.premium()) load(); }, 1500); if (document.readyState === 'complete') first(); else addEventListener('load', first, { once:true });
})();
