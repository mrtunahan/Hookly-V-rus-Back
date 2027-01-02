// Germ Gang: the bridge to the ad network and to the store of the phone. It only does something inside the app (Capacitor with @capacitor-community/admob and @revenuecat/purchases-capacitor), and there only for what has a name below. As long as the names are empty there are no ads and nothing can be bought.
// They are no secrets, but they belong to Germ Gang alone: never put those of another game here. The products have the same names in the App Store and in Google Play: "germ_" and the id of veri.js, for example germ_sise1; only Premium is called germg_premium in the App Store (EK below). All of them are paid once, none renews itself (Premium is a non-renewing subscription there); germ_reklamsiz and germ_baslangic are lasting ones (non-consumable).
'use strict';
const KIMLIK = {
  reklam:{ android:{ ara:'', odul:'' }, ios:{ ara:'ca-app-pub-7694350832593138/7449889104', odul:'ca-app-pub-7694350832593138/9661119473' } }, // the two ad units of each system: the one after a round and the one that is watched for a reward
  odeme:{ android:'', ios:'appl_lpDSCWuoVjKKsIdZYNPWXXAoXzS' }, // the public keys of RevenueCat
  cocuk:true,                                                      // children may play: only ads for families, never personalised. Without children it may be false, the ads stay not personalised
  deneme:false                                                     // true: the ad network sends its test ads, whatever units stand above. tools/uygulama.js does the same with data-reklam="deneme" in every build that is not for the store
};
(() => {
const C = window.Capacitor; if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
const os = C.getPlatform(), plug = n => C.Plugins && C.Plugins[n], PRE = 'germ_', EK = { germg_premium:'premium' } /* names a store knows otherwise: there a name can never be changed again */, pause = ms => new Promise(r => setTimeout(r, ms));

/* ---------- ads. One of each kind is fetched ahead, so that nobody waits for it. An ad that is not there is skipped after a round, and "yok" for a reward ---------- */
async function ads(){ const P = plug('AdMob'), test = KIMLIK.deneme || document.documentElement.dataset.reklam === 'deneme', id = test ? { ara:'deneme', odul:'deneme' } : KIMLIK.reklam[os]; if (!P || !id || !id.ara && !id.odul) return; const child = KIMLIK.cocuk, more = { npa:true, isTesting:test };
  await P.initialize({ initializeForTesting:test, tagForChildDirectedTreatment:child, tagForUnderAgeOfConsent:child, maxAdContentRating:'General' }); // General: suitable for families
  try { let c = await P.requestConsentInfo({ tagForUnderAgeOfConsent:child }); if (c.isConsentFormAvailable && c.status === 'REQUIRED') c = await P.showConsentForm(); if (c.canRequestAds === false) return; } catch (e) {}
  // kind: what the plugin calls it, told: what its events are called. Shown means closed again; the reward counts only when the network has said so
  const make = (adId, kind, told) => { let ready = false, wait = 5e3, end = null, won = false; const fetch_ = async () => { try { await P['prepare' + kind]({ adId, ...more }); ready = true; wait = 5e3; } catch (e) { setTimeout(fetch_, wait); wait = Math.min(wait * 2, 3e5); } }, over = v => { const f = end; end = null; if (f) f(v); };
    P.addListener(told + 'Dismissed', () => { over(won || kind === 'Interstitial'); }); P.addListener(told + 'FailedToShow', () => over('yok')); if (kind !== 'Interstitial') P.addListener('onRewardedVideoAdReward', () => { won = true; }); fetch_();
    return () => new Promise(done => { if (!ready || end) return done('yok'); ready = won = false; end = v => { done(v); fetch_(); }; Promise.resolve(P['show' + kind]()).catch(() => over('yok')); }); };
  if (id.odul) Kasa.ad = make(id.odul, 'RewardVideoAd', 'onRewardedVideoAd'); if (id.ara) Kasa.ara = make(id.ara, 'Interstitial', 'interstitialAd'); }

/* ---------- the store. Prices come from it as it writes them. A payment is known by its number, so that it never counts twice ---------- */
async function shop(){ const P = plug('Purchases'), apiKey = KIMLIK.odeme[os]; if (!P || !apiKey) return; const goods = {}, plain = t => String(t || '').split(':')[0], own = t => { const n = plain(t); return EK[n] || (n.startsWith(PRE) ? n.slice(PRE.length) : ''); }; // the id of veri.js, or nothing when it is not ours
  const list = r => { const c = r && (r.customerInfo || r); return ((c && c.nonSubscriptionTransactions) || []).filter(t => own(t.productIdentifier)).map(t => ({ id:own(t.productIdentifier), at:Date.parse(t.purchaseDate) || 0, no:t.transactionIdentifier })); };
  await P.configure({ apiKey });
  Kasa.pay = async id => { const product = goods[id]; if (!product) return false; try { const r = await P.purchaseStoreProduct({ product }); return (r && r.transaction && r.transaction.transactionIdentifier) || true; } catch (e) { return false; } };
  Kasa.geri = async () => list(await P.restorePurchases()); Kasa.came();
  // a payment that took longer (a parent has to agree, cash) arrives here, and so does what was bought on another phone
  await P.addCustomerInfoUpdateListener(r => { if (!Prog.fresh()) Kasa.came(list(r)); });
  for (let wait = 2e3; ; wait = Math.min(wait * 2, 3e5)){ try { const r = await P.getProducts({ productIdentifiers:[...Object.keys(FIYAT).map(id => PRE + id), ...Object.keys(EK)], type:'NON_SUBSCRIPTION' }); for (const p of r.products || []){ const id = own(p.identifier); if (!id) continue; goods[id] = p; Kasa.fiyat[id] = p.priceString; } if (Object.keys(goods).length){ Kasa.came(); break; } } catch (e) {} await pause(wait); }
  try { if (!Prog.fresh()) Kasa.came(list(await P.getCustomerInfo())); } catch (e) {} }
ads().catch(() => {}); shop().catch(() => {});
})();
