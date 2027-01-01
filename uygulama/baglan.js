// Germ Gang in the iPhone app: connects the game with what the phone and the website have. tools/uygulama.js puts this file behind the game and writes into the page where the website is (data-site), which ways in are open there (data-hesap) and whether it has live rounds (data-canli). The ads and the store are connected by kopru.js.
// Signing in goes through a window of the system (Giris in ios/App/App/Uygulama.swift). It comes back with a code that only this phone can change into its key, because only it knows the secret (sir). The key lies in isik-jeton and goes along with every request.
'use strict';
(() => {
const C = window.Capacitor; if (!C || !C.isNativePlatform || !C.isNativePlatform()) return; const plug = n => C.Plugins && C.Plugins[n], page = document.documentElement.dataset, site = new URL(page.site).origin, KEY = 'isik-jeton';
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, write = (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }, swap = (k, v) => { try { Object.defineProperty(navigator, k, { value:v, configurable:true }); } catch (e) {} };

/* ---------- what the web page of the system cannot do on an iPhone ---------- */
const Haptics = plug('Haptics'), Share = plug('Share');
if (Haptics) swap('vibrate', ms => { const n = Array.isArray(ms) ? Math.max(...ms) : ms; if (n) Haptics.impact({ style:n > 60 ? 'HEAVY' : n > 20 ? 'MEDIUM' : 'LIGHT' }).catch(() => {}); return true; });
if (Share) swap('share', ({ text }) => Share.share({ text }).then(() => {}, e => { throw Object.assign(Error('paylaşılmadı'), { name:/cancel/i.test(e && e.message) ? 'AbortError' : 'Error' }); }));

/* ---------- a second copy of the progress. The system may empty the store of a web page when the phone runs out of space. The copy is only fetched back when the app has just been opened and nothing at all is there, never after the player has started over ---------- */
const P = plug('Preferences'), COPY = 'kayit'; const mine = () => Object.keys(localStorage).filter(k => k.startsWith('isik-') && k !== KEY);
async function copy(){ if (!P) return; try { const l = mine(); if (l.length) await P.set({ key:COPY, value:JSON.stringify(Object.fromEntries(l.map(k => [k, localStorage.getItem(k)]))) }); } catch (e) {} }
async function fetchBack(){ let fresh = false; try { fresh = !sessionStorage.getItem('acik'); sessionStorage.setItem('acik', '1'); } catch (e) {} if (P && fresh && window.__bos) try { const { value } = await P.get({ key:COPY }), o = value && JSON.parse(value); if (o && Object.keys(o).length){ for (const k of mine()) localStorage.removeItem(k); for (const [k, v] of Object.entries(o)) if (k.startsWith('isik-') && typeof v === 'string') localStorage.setItem(k, v); location.reload(); return; } } catch (e) {} copy(); }
fetchBack(); document.addEventListener('visibilitychange', () => { if (document.hidden) copy(); }); addEventListener('pagehide', copy);

/* ---------- the account ---------- */
const yollar = (page.hesap || '').split(' ').filter(Boolean), Giris = plug('Giris'), b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// SHA-256 of a short text. Written out, because crypto.subtle is only there on pages a browser calls secure, and whether capacitor:// is one is up to the iPhone
function sha256(text){ const rot = (x, n) => x >>> n | x << 32 - n, K = [], H = [], part = x => (x - Math.floor(x)) * 2 ** 32 | 0; for (let n = 2; K.length < 64; n++){ let prime = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) prime = false; if (prime){ if (H.length < 8) H.push(part(Math.sqrt(n))); K.push(part(Math.cbrt(n))); } }
  const m = new TextEncoder().encode(text), b = new Uint8Array((m.length + 9 + 63 >> 6) << 6), v = new DataView(b.buffer), w = []; b.set(m); b[m.length] = 128; v.setUint32(b.length - 4, m.length * 8);
  for (let at = 0; at < b.length; at += 64){ for (let i = 0; i < 64; i++){ const p = w[i - 15], q = w[i - 2]; w[i] = i < 16 ? v.getInt32(at + i * 4) : w[i - 16] + (rot(p, 7) ^ rot(p, 18) ^ p >>> 3) + w[i - 7] + (rot(q, 17) ^ rot(q, 19) ^ q >>> 10) | 0; } let [a, c, d, e, f, g, h, k] = H;
    for (let i = 0; i < 64; i++){ const x = k + (rot(f, 6) ^ rot(f, 11) ^ rot(f, 25)) + (f & g ^ ~f & h) + K[i] + w[i] | 0, y = (rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + (a & c ^ a & d ^ c & d) | 0; k = h; h = g; g = f; f = e + x | 0; e = d; d = c; c = a; a = x + y | 0; } [a, c, d, e, f, g, h, k].forEach((x, i) => { H[i] = H[i] + x | 0; }); }
  const out = new DataView(new ArrayBuffer(32)); H.forEach((x, i) => out.setInt32(i * 4, x)); return out.buffer; }
// one request. Throws without a connection, and when the server has trouble: the game then tries again later
async function call(method, what, body){ const stop = new AbortController(), t = setTimeout(() => stop.abort(), 15e3), text = body && JSON.stringify(body), key = read(KEY);
  try { const r = await fetch(`${site}/api/${what}`, { method, body:text, headers:{ 'x-germ-gang':'1', ...(key && { authorization:'Bearer ' + key }), ...(text && { 'content-type':'application/json' }) }, credentials:'omit', cache:'no-store', signal:stop.signal, keepalive:method !== 'GET' && (text || '').length < 2e4 }); if (r.status === 401){ if (read(KEY) === key) write(KEY, ''); return 'cikti'; } if (r.status === 409) return 'eski'; if (!r.ok) throw Object.assign(Error('sunucu ' + r.status), { kod:r.status, hata:(await r.json().catch(() => ({}))).hata }); return await r.json(); } finally { clearTimeout(t); } }
// true: signed in, false: the player went back
async function enter(yol){ const sir = b64(crypto.getRandomValues(new Uint8Array(32))), iz = b64(sha256(sir)), { url } = await Giris.ac({ url:`${site}/api/gir/${yol}?${new URLSearchParams({ ne:'uygulama', iz })}`, sema:'germgang' }); if (!url) return false;
  const q = new URL(url).searchParams; if (q.get('son') === 'vazgecti') return false; if (q.get('son') !== 'tamam' || q.get('yol') !== yol) throw Error('giriş olmadı'); const { jeton } = await call('POST', 'jeton', { kod:q.get('kod'), sir }); if (!jeton) throw Error('anahtar gelmedi'); write(KEY, jeton); return true; }
if (yollar.length && Giris) Hesap.use({ yollar, gir:enter,
  al:async () => { const r = await call('GET', 'kayit'); return r === 'cikti' ? r : r.kayit && { ...r.kayit, an:r.an }; },
  koy:async (kayit, an) => { const r = await call('PUT', 'kayit', { kayit, an }); return typeof r === 'string' ? r : r.an; },
  sirala:o => call(o ? 'POST' : 'GET', 'siralama', o), dost:o => call('POST', 'arkadas', o),
  cik:async () => { const r = call('POST', 'cik'); write(KEY, ''); await r; }, sil:async () => { if (await call('POST', 'sil') === 'cikti') throw Error('cikti'); write(KEY, ''); } });

/* ---------- live rounds ---------- */
if (page.canli) Canli.use(`${site.replace(/^http/, 'ws')}/canli/ws`);
})();
