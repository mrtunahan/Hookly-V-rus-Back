// App services shared by the screens and the game, as window.App.
// Storage (every key starts with "sekme-", so the cloud backup carries it), language, settings, the wallet (gold, diamonds),
// captains, ads, purchases, statistics, error reports, update check, cloud backup and the back button.
// Account IDs come from config.js (window.GAME_CONFIG); an empty one turns that service off.
(() => {
'use strict';
const CFG = window.GAME_CONFIG || {};
if (CFG.NAME){ document.title = CFG.NAME; ['brandName', 'loadName'].forEach(id => { const e = document.getElementById(id); if (e) e.textContent = CFG.NAME; }); }
const ls = { get(k, d){ try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const CAP = window.Capacitor, isApp = () => !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
const PLATFORM = (CAP && CAP.getPlatform && CAP.getPlatform()) || 'web';
const plug = n => isApp() && CAP.Plugins && CAP.Plugins[n];
const DEBUG = location.hash.startsWith('#debug');

/* ---------- language ---------- */
const I18 = window.SURV_I18N || {}, LANGS = ['tr', 'en', 'es', 'pt', 'de', 'ar'];
let LANG = (() => { const q = new URLSearchParams(location.search).get('lang'); if (LANGS.includes(q)) return q; const s = ls.get('sekme-lang', ''); if (LANGS.includes(s)) return s;
  const n = (navigator.language || 'en').slice(0, 2).toLowerCase(); return LANGS.includes(n) ? n : 'en'; })();
const T = (k, v) => { const U = (I18[LANG] || I18.en || {}).ui || {}, s = U[k] != null ? U[k] : ((I18.en || {}).ui || {})[k]; return String(s == null ? k : s).replace(/\{(\w+)\}/g, (_, x) => v && v[x] != null ? v[x] : ''); };
const setLang = l => { if (!LANGS.includes(l) || l === LANG) return; ls.set('sekme-lang', l); location.reload(); };
document.documentElement.lang = LANG; document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';

/* ---------- settings ---------- */
const SET = Object.assign({ snd:ls.get('sekme-sound', true), vib:true, stats:true }, ls.get('sekme-set', {}));
const saveSet = () => { ls.set('sekme-set', SET); ls.set('sekme-sound', !!SET.snd); };
const vib = ms => { if (!SET.vib) return; const H = plug('Haptics'); try { if (H) H.vibrate({ duration:ms || 20 }); else if (navigator.vibrate) navigator.vibrate(ms || 20); } catch (e) {} };

/* ---------- wallet and captains ---------- */
const num = k => { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } };
const setNum = (k, n) => { try { localStorage.setItem(k, String(Math.max(0, Math.round(n)))); } catch (e) {} };
const listeners = new Set(), changed = () => listeners.forEach(f => { try { f(); } catch (e) {} });
const fishers = () => Object.assign({ own:['ali'], sel:'ali' }, ls.get('sekme-fishers', {}));
const wallet = {
  coins: () => num('sekme-coins'), addCoins(n){ setNum('sekme-coins', num('sekme-coins') + n); changed(); },
  gems: () => num('sekme-gems'), addGems(n){ setNum('sekme-gems', num('sekme-gems') + n); changed(); },
  owns: id => fishers().own.includes(id),
  buyCap(id, cost){ const f = fishers(); if (f.own.includes(id)) return true; if (num('sekme-coins') < cost) return false; setNum('sekme-coins', num('sekme-coins') - cost); f.own.push(id); ls.set('sekme-fishers', f); changed(); return true; },
  onChange: f => listeners.add(f),
};

/* ---------- toast ---------- */
let toastT = 0;
function toast(text, ms){ let el = document.getElementById('toast'); if (!el){ el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = text; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms || 1800); }

/* ---------- server: counters, error reports, update prompt, cloud backup ---------- */
const API_SERVER = CFG.API_SERVER || '';   // the game's own server; see docs/SKOR-SUNUCUSU.md
const API_URL = DEBUG ? ls.get('sekme-apiurl', '') : API_SERVER;   // #debug builds (tests) never touch the live server unless a test points them at one
const pid = (() => { let v = ls.get('sekme-pid', ''); if (!v){ v = Array.from(crypto.getRandomValues(new Uint8Array(12)), x => x.toString(16).padStart(2, '0')).join(''); ls.set('sekme-pid', v); } return v; })();
const appVer = { v:'', b:'' };
async function api(path, body){ const r = await fetch(API_URL + path, body ? { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(body) } : {}); if (!r.ok) throw new Error('http ' + r.status); return r.json(); }
const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
// anonymous: no player id, no name, no device id; only counts per day with platform, app version and language. Off with Settings > Anonymous statistics.
const Stat = (() => {
  let q = ls.get('sekme-evq', {}), dirty = false; const on = () => !!API_URL && SET.stats !== false;
  const add = (k, n) => { if (!on() || !/^[a-z0-9_]{1,32}$/.test(k)) return; q[k] = (q[k] || 0) + (n || 1); dirty = true; };
  const flush = () => { if (!on() || !Object.keys(q).length) return; const ev = q; q = {}; ls.set('sekme-evq', q); dirty = false;
    fetch(API_URL + '/api/ev', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ ev, p:PLATFORM, v:appVer.v || 'web', l:LANG }), keepalive:true }).catch(() => { Object.entries(ev).forEach(([k, n]) => add(k, n)); }); };
  setInterval(() => { if (dirty) ls.set('sekme-evq', q); }, 15000); setInterval(flush, 300000);
  document.addEventListener('visibilitychange', () => { if (document.hidden){ ls.set('sekme-evq', q); flush(); } });
  const inst = ls.get('sekme-inst', 0) || (ls.set('sekme-inst', ls.get('sekme-runs', 0) ? 1 : Date.now()), ls.get('sekme-inst', 0));
  const dayOn = () => { if (ls.get('sekme-stday', 0) === today()) return; ls.set('sekme-stday', today()); const d = inst > 1 ? Math.floor((Date.now() - inst) / 864e5) : -1;
    add('day'); add(d < 0 ? 'day_old' : d === 0 ? 'day_new' : d === 1 ? 'day_d1' : d < 7 ? 'day_d2_6' : d < 30 ? 'day_d7_29' : 'day_d30p'); };
  setTimeout(dayOn, 3000); document.addEventListener('visibilitychange', () => { if (!document.hidden) dayOn(); });
  // script errors: the first five different ones in a session
  const seen = new Set(); const err = (m, s) => { m = String(m || '').slice(0, 200); if (!on() || seen.has(m) || seen.size >= 5) return; seen.add(m);
    fetch(API_URL + '/api/err', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ m, s:String(s || '').slice(0, 600), p:PLATFORM, v:appVer.v || 'web' }), keepalive:true }).catch(() => {}); };
  addEventListener('error', e => err(e.message, e.error && e.error.stack)); addEventListener('unhandledrejection', e => err(e.reason && (e.reason.message || e.reason), e.reason && e.reason.stack));
  return { add, flush };
})();
const STORE_URL = PLATFORM === 'ios' ? (CFG.IOS_APP_ID ? 'https://apps.apple.com/app/id' + CFG.IOS_APP_ID : '') : (CFG.ANDROID_ID ? 'https://play.google.com/store/apps/details?id=' + CFG.ANDROID_ID : '');
const verCmp = (a, b) => { const x = String(a || '0').split('.').map(Number), y = String(b || '0').split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++){ const d = (x[i] || 0) - (y[i] || 0); if (d) return d < 0 ? -1 : 1; } return 0; };
async function checkVersion(){
  if (!API_URL || !appVer.v || (PLATFORM !== 'ios' && PLATFORM !== 'android') || document.querySelector('.upd')) return;
  let V; try { V = (await api('/api/version'))[PLATFORM]; } catch (e) { return; } if (!V) return;
  const must = verCmp(appVer.v, V.min) < 0, soft = !must && verCmp(appVer.v, V.latest) < 0 && ls.get('sekme-updnag', '') !== V.latest;
  if (!must && !soft) return; if (soft) ls.set('sekme-updnag', V.latest); Stat.add(must ? 'upd_must' : 'upd_soft');
  const d = document.createElement('div'); d.className = 'upd'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = '<div class="updc"><h2>' + T('up_h') + '</h2><p>' + T(must ? 'up_must' : 'up_p') + '</p><button type="button" class="btn" id="upGo">' + T('up_go') + '</button>' + (must ? '' : '<button type="button" class="btn alt" id="upLater">' + T('up_later') + '</button>') + '</div>';
  document.body.appendChild(d);
  d.querySelector('#upGo').onclick = () => { Stat.add('upd_go'); const u = V.url || STORE_URL; if (!u) return; if (isApp()) location.href = u; else window.open(u, '_blank'); if (!must) d.remove(); };
  const l = d.querySelector('#upLater'); if (l) l.onclick = () => d.remove();
}
(async () => { const A = plug('App'); if (A){ try { const i = await A.getInfo(); appVer.v = String(i.version || ''); appVer.b = String(i.build || ''); } catch (e) {} } setTimeout(checkVersion, 2500); })();
document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(checkVersion, 800); });
// cloud backup: one backup per player on the server, always the same recovery code (Settings shows it)
async function cloudBackup(){ const data = {}; for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); if (k.startsWith('sekme-') && !k.startsWith('sekme-run-')) data[k] = localStorage.getItem(k); } return (await api('/api/save', { id:pid, data })).code; }
async function cloudRestore(code){ const r = await api('/api/save/' + encodeURIComponent(String(code).trim().toUpperCase())); if (!r || !r.data) throw new Error('none'); Object.keys(r.data).forEach(k => { if (k.startsWith('sekme-')) localStorage.setItem(k, r.data[k]); }); }
let bkBusy = false;
async function autoBackup(force){ if (!API_URL || bkBusy) return null; const at = ls.get('sekme-bkat', 0);
  if (!force && Date.now() - at < (force === false ? 30 : 10) * 6e4) return null;
  bkBusy = true; try { const c = await cloudBackup(); ls.set('sekme-bkcode', c); ls.set('sekme-bkat', Date.now()); Stat.add('backup'); return c; } catch (e) { return null; } finally { bkBusy = false; } }
document.addEventListener('visibilitychange', () => { if (document.hidden) autoBackup(false); });

/* ---------- ads: rewarded (revive, double gold) and one between runs; real ads only in the app ---------- */
const ADMOB = Object.assign({ testing:false }, PLATFORM === 'ios' ? CFG.ADMOB_IOS : CFG.ADMOB_ANDROID);
// the between-run ad: never on a player's first day or first 3 runs, at most once every 3 minutes, never with "remove ads"
const AD_GAP = 3 * 60 * 1000, AD_FREE_RUNS = 3, AD_FREE_MS = 24 * 3600 * 1000;
if (!ls.get('sekme-born', 0)) ls.set('sekme-born', Date.now());
const noAds = () => ls.get('sekme-noads', false);
const adDue = () => !noAds() && ls.get('sekme-runs', 0) > AD_FREE_RUNS && Date.now() - ls.get('sekme-born', Date.now()) > AD_FREE_MS && Date.now() - ls.get('sekme-adt', 0) > AD_GAP;
const Ads = { P:null, ready:false };
async function adsInit(){
  const P = plug('AdMob'); if (!P || !ADMOB.interstitial) return; Ads.P = P;
  try { await P.initialize({ initializeForTesting:ADMOB.testing }); } catch (e) {}
  try { const c = await P.requestConsentInfo(); if (c && c.isConsentFormAvailable && c.status === 'REQUIRED') await P.showConsentForm(); } catch (e) {}
  // iOS asks once whether ads may track the player (App Tracking Transparency); a no still shows ads, just not personalised
  if (PLATFORM === 'ios') try { const t = await P.trackingAuthorizationStatus(); if (t && t.status === 'notDetermined') await P.requestTrackingAuthorization(); } catch (e) {}
  adsPrepare();
}
function adsPrepare(){ if (!Ads.P) return; Ads.P.prepareInterstitial({ adId:ADMOB.interstitial, isTesting:ADMOB.testing }).then(() => { Ads.ready = true; }).catch(() => { Ads.ready = false; }); }
// a run just ended: count it, back it up, and show the between-run ad when one is due; done() runs afterwards
async function runEnded(){ ls.set('sekme-runs', ls.get('sekme-runs', 0) + 1); autoBackup(); }
async function betweenRuns(done){
  if (!Ads.P || !adDue()) return done();
  ls.set('sekme-adt', Date.now()); Stat.add('ad_break');
  try { if (!Ads.ready) await Ads.P.prepareInterstitial({ adId:ADMOB.interstitial, isTesting:ADMOB.testing }); await Ads.P.showInterstitial(); } catch (e) {}
  Ads.ready = false; adsPrepare(); done();
}
// a rewarded ad: true when it was watched to the end. Outside the app a short stand-in plays.
function rewardAd(){
  return new Promise(res => {
    if (Ads.P){ Ads.P.prepareRewardVideoAd({ adId:ADMOB.reward, isTesting:ADMOB.testing }).then(() => Ads.P.showRewardVideoAd()).then(r => { Stat.add('ad_reward'); res(!!r); }).catch(() => res(false)); return; }
    const el = document.createElement('div'); el.className = 'radbox'; el.innerHTML = '<b>' + T('rw_ph') + '</b><span>' + T('ad_ph2') + '</span><em></em>'; document.body.appendChild(el);
    let n = DEBUG ? 1 : 3; const em = el.querySelector('em'); em.textContent = T('rw_wait', { n });
    const iv = setInterval(() => { n--; if (n > 0){ em.textContent = T('rw_wait', { n }); return; } clearInterval(iv); el.remove(); res(true); }, 1000);
  });
}

/* ---------- purchases: diamonds, remove ads, starter pack (RevenueCat; the same products as before) ---------- */
const RC_KEY = (PLATFORM === 'ios' ? CFG.REVENUECAT_IOS : CFG.REVENUECAT_ANDROID) || '';
const PACKS = [{ id:'gems_small', gems:100, k:'pk_s' }, { id:'gems_medium', gems:550, k:'pk_m' }, { id:'gems_large', gems:1200, k:'pk_l' }];
const EXCHANGE = [{ g:20, c:1000 }, { g:100, c:6000 }, { g:250, c:16000 }];
const OFFERS = [{ id:'no_ads', k:'noads' }, { id:'starter_pack', k:'start', gems:150, gold:5000, char:'kolomb' }];
const FIRST_SEEN = (() => { let v = ls.get('sekme-first', 0); if (!v){ v = Date.now(); ls.set('sekme-first', v); } return v; })();
const starterLeft = () => ls.get('sekme-starter', false) ? 0 : Math.max(0, FIRST_SEEN + 48 * 3.6e6 - Date.now());
const IAP = { P:null, products:{}, ready:false };
function grantOffer(o){
  if (o.k === 'noads'){ ls.set('sekme-noads', true); changed(); return; }
  wallet.addGems(o.gems); wallet.addCoins(o.gold); const f = fishers(); if (!f.own.includes(o.char)){ f.own.push(o.char); ls.set('sekme-fishers', f); } else wallet.addGems(60);
  ls.set('sekme-starter', true); changed();
}
const cancelled = e => e && (e.userCancelled || e.code === '1');
async function buy(id){
  const prod = IAP.products[id]; if (!IAP.P || !prod){ toast(T('g_unavail'), 2600); return false; }
  try { await IAP.P.purchaseStoreProduct({ product:prod }); } catch (e) { if (!cancelled(e)) toast(T('g_fail')); return false; }
  const pk = PACKS.find(p => p.id === id), of = OFFERS.find(o => o.id === id);
  if (pk){ wallet.addGems(pk.gems); toast(T('g_thanks', { n:pk.gems }), 2200); } else if (of){ grantOffer(of); toast(T('of_thanks'), 2200); }
  Stat.add('buy_' + id); autoBackup(true); return true;
}
function applyCustomer(ci){ const c = ci && (ci.customerInfo || ci), tx = (c && c.nonSubscriptionTransactions) || []; if (tx.some(t => String(t.productIdentifier || t.productId || '').split(':')[0] === 'no_ads')){ ls.set('sekme-noads', true); changed(); } }
async function restore(){ if (!IAP.P){ toast(T('g_unavail'), 2600); return; } try { applyCustomer(await IAP.P.restorePurchases()); toast(T('of_restored')); } catch (e) { toast(T('g_fail')); } }
async function iapInit(){
  const P = plug('Purchases'); if (!P || !RC_KEY) return; IAP.P = P;
  try { await P.configure({ apiKey:RC_KEY }); const r = await P.getProducts({ productIdentifiers:[...PACKS, ...OFFERS].map(p => p.id), type:'NON_SUBSCRIPTION' }); (r.products || []).forEach(p => { IAP.products[p.identifier.split(':')[0]] = p; }); IAP.ready = true; changed(); } catch (e) {}
  try { applyCustomer(await P.getCustomerInfo()); } catch (e) {}
}
const price = id => { const p = IAP.products[id]; return p ? p.priceString : ''; };
function exchange(i){ const x = EXCHANGE[i]; if (!x || wallet.gems() < x.g) return false; wallet.addGems(-x.g); wallet.addCoins(x.c); toast(T('g_got', { n:x.c.toLocaleString(LANG) })); Stat.add('exchange'); return true; }

/* ---------- the phone's back button: the newest handler that returns true wins; none, and the app goes to the background ---------- */
const backers = [];
const onBack = f => backers.push(f);
const back = () => { for (let i = backers.length - 1; i >= 0; i--){ try { if (backers[i]()) return true; } catch (e) {} } return false; };
(() => { const A = plug('App'); if (A) A.addListener('backButton', () => { if (!back()) A.minimizeApp(); }); })();
addEventListener('keydown', e => { if (e.key === 'Escape') back(); });

setTimeout(() => { adsInit(); iapInit(); }, 600);

window.App = { ls, LANG, LANGS, T, setLang, SET, saveSet, vib, toast, wallet, isApp, PLATFORM, DEBUG, Stat, appVer,
  stat: k => Stat.add('sv_' + k), runEnded, betweenRuns, rewardAd, noAds,
  shop:{ PACKS, EXCHANGE, OFFERS, buy, restore, price, exchange, starterLeft, ready:() => IAP.ready },
  backup:{ now:() => autoBackup(true), restore:cloudRestore, code:() => ls.get('sekme-bkcode', ''), at:() => ls.get('sekme-bkat', 0), on:() => !!API_URL },
  PRIVACY_URL:CFG.PRIVACY_URL || '', NAME:CFG.NAME || 'Sürü Avı', onBack, back };
})();
