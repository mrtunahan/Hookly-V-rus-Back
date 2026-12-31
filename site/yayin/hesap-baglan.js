// Germ Gang on the website: connects "İlerlemeni koru" (hesap.js) with the server next to the site (site/sunucu/sunucu.js, under /api/). Which ways in are open stands in data-hesap of the page; site/kur.sh writes it there on a server that has the service. Empty: nothing is connected, and nothing is asked or sent.
'use strict';
(() => {
const yollar = (document.documentElement.dataset.hesap || '').split(' ').filter(Boolean); if (!yollar.length) return;
// one request. Throws without a connection, and when the server has trouble: the game then tries again later
async function call(method, what, body){ const stop = new AbortController(), t = setTimeout(() => stop.abort(), 15e3), text = body && JSON.stringify(body);
  try { const r = await fetch('/api/' + what, { method, body:text, headers:{ 'x-germ-gang':'1', ...(text && { 'content-type':'application/json' }) }, credentials:'same-origin', cache:'no-store', signal:stop.signal, keepalive:method !== 'GET' && (text || '').length < 2e4 }); /* keepalive: goes on when the game is left */ if (r.status === 401) return 'cikti'; if (r.status === 409) return 'eski'; if (!r.ok) throw Object.assign(Error('sunucu ' + r.status), { kod:r.status, hata:(await r.json().catch(() => ({}))).hata }); /* hata: why it was refused, in one word */ return await r.json(); } finally { clearTimeout(t); } }
const hizmet = { yollar,
  gir:yol => new Promise(done => { addEventListener('pageshow', e => { if (e.persisted) done(false); }, { once:true }); /* came back with the browser's own button */ location.assign('/api/gir/' + yol); }),
  al:async () => { const r = await call('GET', 'kayit'); return r === 'cikti' ? r : r.kayit && { ...r.kayit, an:r.an }; },
  koy:async (kayit, an) => { const r = await call('PUT', 'kayit', { kayit, an }); return typeof r === 'string' ? r : r.an; },
  sirala:o => call(o ? 'POST' : 'GET', 'siralama', o), // the ranking of the month (ay.js): read it, or { ad } to join or change the name, { cik:true } to leave
  dost:o => call('POST', 'arkadas', o), // friends (arkadas.js): { ne } says what, the answer is the whole circle
  cik:() => call('POST', 'cik'), sil:async () => { if (await call('POST', 'sil') === 'cikti') throw Error('cikti'); } };
const m = /^#giris-(google|apple)-(tamam|vazgecti|olmadi)$/.exec(location.hash); if (m) history.replaceState(null, '', location.pathname + location.search);
Hesap.use(hizmet); if (m) Hesap.back(m[1], m[2]);
})();
