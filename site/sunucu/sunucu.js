// Germ Gang: the server behind "İlerlemeni koru". It signs players in with Google or Apple and keeps their progress, next to the website under /api/. Only Node (18 or newer), no packages. site/kur.sh installs it, the game reaches it through site/hesap-baglan.js.
// It learns as little as it can. Google and Apple are asked for no name and no e-mail, only for the number of the account, and that number is kept only as a code made with this server's own key. One file per account; whoever deletes the account deletes the file and all its copies.
'use strict';
const http = require('http'), fs = require('fs'), fsp = fs.promises, path = require('path'), crypto = require('crypto');

const env = process.env, AYAR = JSON.parse(fs.readFileSync(env.AYAR || '/etc/germ-gang-hesap.json', 'utf8')), YER = env.YER || '/var/lib/germ-gang', KAPI = env.KAPI || '/run/germ-gang/api.sock';
const HESAP = path.join(YER, 'hesap'), KOPYA = path.join(YER, 'kopya'), DAY = 864e5;
const MAX = 200e3;        // bytes of one record; a real one has about 5,000
const GUN = 365;          // days a phone stays signed in after its last visit
const TELEFON = 10;       // phones signed in at the same time, the one that was away longest goes
const KOPYA_GUN = 7;      // days the daily copies are kept
if (!/^https?:\/\/[^/]+$/.test(AYAR.adres) || !/^[0-9a-f]{64}$/.test(AYAR.anahtar)) throw Error('ayar dosyasında adres ya da anahtar yok');

const YOL = {
  google:{ gir:'https://accounts.google.com/o/oauth2/v2/auth', al:'https://oauth2.googleapis.com/token', imza:'https://www.googleapis.com/oauth2/v3/certs', kim:['https://accounts.google.com', 'accounts.google.com'], ek:{ scope:'openid', prompt:'select_account' }, vazgecti:'access_denied' },
  apple:{ gir:'https://appleid.apple.com/auth/authorize', al:'https://appleid.apple.com/auth/token', imza:'https://appleid.apple.com/auth/keys', geri:'https://appleid.apple.com/auth/revoke', kim:['https://appleid.apple.com'], ek:{ response_mode:'query' }, vazgecti:'user_cancelled_authorize' } }; // no scope for Apple: with one it would insist on sending name and e-mail
for (const k in YOL) Object.assign(YOL[k], AYAR.deneme && AYAR.deneme[k]); // the tests put a pretended Google and Apple here
const yollar = ['google', 'apple'].filter(k => AYAR[k] && AYAR[k].kimlik);
const SAYFA = { oyun:'/', sil:'/hesap-sil/', delete:'/delete-account/' }; // where a sign-in can begin and ends again

/* ---------- small things ---------- */
const KEY = Buffer.from(AYAR.anahtar, 'hex'), b64 = b => Buffer.from(b).toString('base64url'), rnd = n => crypto.randomBytes(n).toString('base64url'), sha = s => crypto.createHash('sha256').update(s).digest('hex'), mac = s => crypto.createHmac('sha256', KEY).update(s).digest('hex');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); }, day = (t = Date.now()) => Math.floor(t / DAY);
const say = (...a) => console.log(...a), one = s => String(s).replace(/[^\p{L}\p{N}_ .:/-]/gu, '').slice(0, 120); // what others sent goes into the log only as one tame line, and never a token or the number of an account
class Yanit extends Error { constructor(code, o){ super('yanit'); this.code = code; this.o = o; } }
// Apple's token is needed once more, when the account is deleted. It lies in the file only locked with the key
const BOX = crypto.createHash('sha256').update('kilit').update(KEY).digest();
const lockUp = s => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', BOX, iv), d = Buffer.concat([c.update(s, 'utf8'), c.final()]); return b64(Buffer.concat([iv, c.getAuthTag(), d])); };
const unlock = s => { const b = Buffer.from(s, 'base64url'), c = crypto.createDecipheriv('aes-256-gcm', BOX, b.subarray(0, 12)); c.setAuthTag(b.subarray(12, 28)); return c.update(b.subarray(28), undefined, 'utf8') + c.final('utf8'); };

/* ---------- the files: one per account, always replaced as a whole. What touches the same account waits in line ---------- */
const file = id => path.join(HESAP, id.slice(0, 2), id + '.json'), lines = new Map();
function line(id, fn){ const p = (lines.get(id) || Promise.resolve()).then(fn), q = p.catch(() => {}).then(() => { if (lines.get(id) === q) lines.delete(id); }); lines.set(id, q); return p; }
async function read(id){ let t; try { t = await fsp.readFile(file(id), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } try { return JSON.parse(t); } catch (e) { throw Error('bozuk hesap dosyası ' + id.slice(0, 12)); } } // a damaged file is an error, not an empty account: nothing may be written over it
async function write(id, o){ const f = file(id), dir = path.dirname(f); await fsp.mkdir(dir, { recursive:true, mode:0o700 }); const h = await fsp.open(f + '.yeni', 'w', 0o600); try { await h.writeFile(JSON.stringify(o)); await h.sync(); } finally { await h.close(); } await fsp.rename(f + '.yeni', f); const d = await fsp.open(dir, 'r'); try { await d.sync(); } finally { await d.close(); } }
const names = async d => { try { return (await fsp.readdir(d)).sort(); } catch (e) { if (e.code === 'ENOENT') return []; throw e; } };
async function drop(id){ for (const f of [file(id), file(id) + '.yeni']) await fsp.rm(f, { force:true }); for (const g of await names(KOPYA)) await fsp.rm(path.join(KOPYA, g, id.slice(0, 2), id + '.json'), { force:true }); }
// once a day every file gets a second name in kopya/<day>/, which costs no space because a file is never changed in place. It helps against mistakes of the game or of this program, not against a broken disk
async function copies(){ const g = new Date().toISOString().slice(0, 10), have = await names(KOPYA), to = path.join(KOPYA, g + '.yarim'); if (have.includes(g)) return; for (const d of have) if (d.endsWith('.yarim')) await fsp.rm(path.join(KOPYA, d), { recursive:true, force:true });
  for (const a of await names(HESAP)) for (const f of await names(path.join(HESAP, a))){ if (!/^[0-9a-f]{64}\.json$/.test(f)) continue; await line(f.slice(0, 64), async () => { await fsp.mkdir(path.join(to, a), { recursive:true, mode:0o700 }); const x = path.join(HESAP, a, f), y = path.join(to, a, f); try { await fsp.link(x, y); } catch (e) { if (e.code === 'EPERM' || e.code === 'EMLINK' || e.code === 'ENOTSUP') await fsp.copyFile(x, y); else if (e.code !== 'ENOENT' && e.code !== 'EEXIST') throw e; } }); }
  await fsp.mkdir(to, { recursive:true, mode:0o700 }); await fsp.rename(to, path.join(KOPYA, g)); const days = (await names(KOPYA)).filter(d => /^\d{4}-\d\d-\d\d$/.test(d)); for (const d of days.slice(0, -KOPYA_GUN)) await fsp.rm(path.join(KOPYA, d), { recursive:true, force:true }); }

/* ---------- Google and Apple ---------- */
const back = yol => `${AYAR.adres}/api/donus/${yol}`, part = o => b64(JSON.stringify(o));
// Apple has no lasting password: every request carries one made with the key from the developer account
function secret(yol){ const a = AYAR[yol]; if (yol !== 'apple') return a.gizli; const t = Math.floor(Date.now() / 1e3), s = `${part({ alg:'ES256', kid:a.anahtarNo })}.${part({ iss:a.takim, iat:t, exp:t + 300, aud:'https://appleid.apple.com', sub:a.kimlik })}`; return `${s}.${crypto.sign('sha256', Buffer.from(s), { key:a.anahtar, dsaEncoding:'ieee-p1363' }).toString('base64url')}`; }
const ask = (url, o) => fetch(url, { method:o ? 'POST' : 'GET', body:o && new URLSearchParams(o), headers:{ accept:'application/json' }, redirect:'error', signal:AbortSignal.timeout(1e4) });
const signs = {}; // the public keys with which they sign, looked up again when an unknown one turns up
async function signKey(yol, kid){ const s = signs[yol]; if (s && s.keys[kid] && Date.now() - s.at < DAY) return s.keys[kid]; if (s && !s.keys[kid] && Date.now() - s.at < 6e4) throw Error('imza anahtarı bilinmiyor'); const r = await ask(YOL[yol].imza); if (!r.ok) throw Error('imza anahtarları ' + r.status); const keys = Object.create(null); for (const k of (await r.json()).keys) if (k.kty === 'RSA') keys[k.kid] = crypto.createPublicKey({ key:k, format:'jwk' }); signs[yol] = { at:Date.now(), keys }; if (!keys[kid]) throw Error('imza anahtarı bilinmiyor'); return keys[kid]; }
async function who(yol, token, nonce){ const [h, c, s, more] = String(token).split('.'); if (!s || more !== undefined) throw Error('jeton biçimi'); const head = JSON.parse(Buffer.from(h, 'base64url')), o = JSON.parse(Buffer.from(c, 'base64url')); if (head.alg !== 'RS256') throw Error('jeton imza türü'); if (!crypto.verify('sha256', Buffer.from(`${h}.${c}`), await signKey(yol, String(head.kid)), Buffer.from(s, 'base64url'))) throw Error('jeton imzası');
  if (!YOL[yol].kim.includes(o.iss)) throw Error('jeton sahibi'); if (o.aud !== AYAR[yol].kimlik) throw Error('jeton başka uygulamanın'); if (!(o.exp * 1e3 > Date.now() - 6e4)) throw Error('jeton süresi'); if (!same(o.nonce, nonce)) throw Error('jeton tek kullanımlık sayı'); if (typeof o.sub !== 'string' || !o.sub || o.sub.length > 255) throw Error('jeton kimliği'); return mac(`${yol}:${o.sub}`); }
async function trade(yol, code, nonce){ const r = await ask(YOL[yol].al, { grant_type:'authorization_code', code, redirect_uri:back(yol), client_id:AYAR[yol].kimlik, client_secret:secret(yol) }), o = await r.json().catch(() => ({})); if (!r.ok) throw Error(`kod değişimi ${r.status} ${o.error || ''}`); return { id:await who(yol, o.id_token, nonce), token:yol === 'apple' && o.refresh_token || '' }; }
// Apple wants to hear of it when somebody deletes the account. The account goes in any case, also when Apple does not answer
async function revoke(a){ if (!a.apple || !AYAR.apple) return; for (let i = 0; i < 2; i++) try { const r = await ask(YOL.apple.geri, { client_id:AYAR.apple.kimlik, client_secret:secret('apple'), token:unlock(a.apple), token_type_hint:'refresh_token' }); if (r.ok) return; say('Apple izni geri alınamadı:', r.status); if (r.status < 500) return; } catch (e) { say('Apple izni geri alınamadı:', one(e.message)); } }

/* ---------- cookies: gg says who is signed in (code of the account and a secret, of which only a fingerprint is kept), gg-yol goes along to Google or Apple, gg-sil allows ten minutes for deleting ---------- */
const C = AYAR.adres.startsWith('https:') ? '__Host-' : '', cookies = q => Object.fromEntries(String(q.headers.cookie || '').split(';').map(s => s.trim().split('=')).filter(a => a.length === 2)), bake = (n, v, sec) => `${C}${n}=${v}; Path=/; Max-Age=${sec}; HttpOnly; SameSite=Lax${C ? '; Secure' : ''}`, away = n => bake(n, '', 0);
const phone = q => { const m = /^([0-9a-f]{64})\.([\w-]{43})$/.exec(cookies(q)[C + 'gg'] || ''); return m && { id:m[1], k:sha(m[2]) }; }, known = (a, w) => a && a.oturum.find(o => same(o.k, w.k) && day() - o.son <= GUN);
const mayDelete = q => { const [id, t, m] = (cookies(q)[C + 'gg-sil'] || '').split('.'); return m && +t > Date.now() && same(m, mac(`sil:${id}:${t}`)) ? id : ''; };

/* ---------- not more than a player needs. ip comes from the web server on the same machine ---------- */
const counts = new Map(); setInterval(() => counts.clear(), 6e5).unref();
const limit = (k, n) => { const c = (counts.get(k) || 0) + 1; counts.set(k, c); if (c > n) throw new Yanit(429, { hata:'cok' }); }, ip = q => { const a = String(q.headers['x-real-ip'] || (q.headers['x-forwarded-for'] || '').split(',').pop() || q.socket.remoteAddress || '').trim(); return a.includes(':') && !a.includes('.') ? a.split(':').slice(0, 4).join(':') : a; };

/* ---------- what the server does ---------- */
const go = (r, to, ...set) => { r.writeHead(302, { location:to, 'cache-control':'no-store', 'referrer-policy':'no-referrer', 'set-cookie':set }); r.end(); }, tell = (r, o, code = 200, ...set) => { r.writeHead(code, { 'content-type':'application/json; charset=utf-8', 'cache-control':'no-store', 'x-content-type-options':'nosniff', ...(set.length && { 'set-cookie':set }) }); r.end(JSON.stringify(o)); };
async function body(q){ if (!/^application\/json\b/.test(q.headers['content-type'] || '')) throw new Yanit(415, { hata:'tur' }); if (+q.headers['content-length'] > MAX) throw new Yanit(413, { hata:'buyuk' }); const all = []; let n = 0; for await (const c of q){ if ((n += c.length) > MAX) throw new Yanit(413, { hata:'buyuk' }); all.push(c); } try { return JSON.parse(Buffer.concat(all)); } catch (e) { throw new Yanit(400, { hata:'okunmadi' }); } }
const thing = o => !!o && typeof o === 'object' && !Array.isArray(o);

// off to Google or Apple. state comes back with the player, nonce inside the signed answer: both have to fit the cookie
function leave(q, r, yol, u){ limit('gir ' + ip(q), 300); const ne = SAYFA[u.searchParams.get('ne')] ? u.searchParams.get('ne') : 'oyun', state = rnd(24), nonce = rnd(24); go(r, `${YOL[yol].gir}?${new URLSearchParams({ client_id:AYAR[yol].kimlik, redirect_uri:back(yol), response_type:'code', state, nonce, ...YOL[yol].ek })}`, bake('gg-yol', `${state}.${nonce}.${yol}.${ne}`, 900)); }
// and back. The page that sent the player reads the end from the address: #giris-google-tamam
async function arrive(q, r, yol, u){ limit('gir ' + ip(q), 300); const [state, nonce, y, ne] = (cookies(q)[C + 'gg-yol'] || '').split('.'), end = (how, ...set) => go(r, `${SAYFA[ne] || '/'}#giris-${yol}-${how}`, away('gg-yol'), ...set), p = u.searchParams;
  if (!ne || y !== yol || !same(state, p.get('state'))) return end('olmadi'); if (p.get('error')){ if (p.get('error') === YOL[yol].vazgecti) return end('vazgecti'); say(`${yol} girişi olmadı:`, one(p.get('error'))); return end('olmadi'); }
  let t; try { t = await trade(yol, p.get('code') || '', nonce); } catch (e) { say(`${yol} girişi olmadı:`, one(e.message)); return end('olmadi'); } const { id, token } = t;
  if (ne !== 'oyun'){ const there = await line(id, async () => { const a = await read(id); if (a && token) await write(id, Object.assign(a, { apple:lockUp(token) })); return !!a; }), till = Date.now() + 6e5; return there ? end('tamam', bake('gg-sil', `${id}.${till}.${mac(`sil:${id}:${till}`)}`, 600)) : end('yok'); } // to delete an account none is made
  const k = rnd(32); await line(id, async () => { const a = await read(id) || { v:1, yol, gun:day(), an:0, kayit:null, oturum:[] }; if (token) a.apple = lockUp(token); a.oturum = [...a.oturum.filter(o => day() - o.son <= GUN).sort((x, y) => y.son - x.son).slice(0, TELEFON - 1), { k:sha(k), son:day() }]; await write(id, a); }); end('tamam', bake('gg', `${id}.${k}`, GUN * 86400)); }
// what the account keeps
async function give(q, r){ const w = phone(q); if (!w) return tell(r, { cikti:true }, 401); limit('hesap ' + w.id, 600); const a = await line(w.id, async () => { const a = await read(w.id), o = known(a, w); if (!o) return null; if (o.son !== day()){ o.son = day(); await write(w.id, a); } return a; }); if (!a) return tell(r, { cikti:true }, 401, away('gg')); tell(r, { yol:a.yol, an:a.an, kayit:a.kayit }, 200, bake('gg', cookies(q)[C + 'gg'], GUN * 86400)); }
// keeps a record, but only when the phone knew the last one: an is its time. Otherwise another phone was faster, and the game asks the player
async function keep(q, r){ const w = phone(q); if (!w) return tell(r, { cikti:true }, 401); limit('hesap ' + w.id, 600); const b = await body(q), k = thing(b) && b.kayit; if (!thing(k) || !thing(k.ilerleme) || !Number.isInteger(k.v) || !Number.isInteger(b.an)) return tell(r, { hata:'kayit' }, 400);
  const res = await line(w.id, async () => { const a = await read(w.id); if (!known(a, w)) return null; if (b.an !== a.an) return { eski:true }; a.an = Math.max(Date.now(), a.an + 1); a.kayit = { v:k.v, ilerleme:k.ilerleme, ad:String(k.ad ?? '').slice(0, 24), yuz:k.yuz | 0, ruh:k.ruh | 0 }; await write(w.id, a); return { an:a.an }; }); if (!res) return tell(r, { cikti:true }, 401, away('gg')); tell(r, res, res.eski ? 409 : 200); }
async function out(q, r){ const w = phone(q); if (w) await line(w.id, async () => { const a = await read(w.id); if (known(a, w)){ a.oturum = a.oturum.filter(o => !same(o.k, w.k)); await write(w.id, a); } }); tell(r, { tamam:true }, 200, away('gg')); }
async function erase(q, r){ const w = phone(q), free = mayDelete(q), id = free || w && w.id; if (!id) return tell(r, { cikti:true }, 401); limit('sil ' + ip(q), 60); const a = await line(id, async () => { const a = await read(id); if (!a || !free && !known(a, w)) return null; await drop(id); return a; }); if (!a && !free) return tell(r, { cikti:true }, 401, away('gg')); tell(r, { tamam:true }, 200, away('gg-sil'), ...(w && w.id === id ? [away('gg')] : [])); if (a) await revoke(a); }

/* ---------- the door ---------- */
async function serve(q, r){ const u = new URL(q.url, 'http://x'), [, api, what, yol, more] = u.pathname.split('/'), at = `${q.method} ${what}`; if (api !== 'api' || more !== undefined) return tell(r, { hata:'yok' }, 404); limit('hep ' + ip(q), 6000);
  if (at === 'GET durum' && !yol) return tell(r, { tamam:true, yollar }); if (yol !== undefined){ if (!yollar.includes(yol)) return tell(r, { hata:'yok' }, 404); if (at === 'GET gir') return leave(q, r, yol, u); if (at === 'GET donus') return arrive(q, r, yol, u); return tell(r, { hata:'yok' }, 404); }
  const f = { 'GET kayit':give, 'PUT kayit':keep, 'POST cik':out, 'POST sil':erase, 'POST vazgec':(q, r) => tell(r, { tamam:true }, 200, away('gg-sil')) }[at]; if (!f) return tell(r, { hata:'yok' }, 404); if (q.headers['x-germ-gang'] !== '1' || q.headers.origin && q.headers.origin !== AYAR.adres) return tell(r, { hata:'yer' }, 403); /* other websites cannot send this header */ return f(q, r); }
const server = http.createServer((q, r) => { serve(q, r).catch(e => { if (!(e instanceof Yanit)) say('HATA', one(q.method + ' ' + String(q.url).split('?')[0]), one(e.stack.split('\n').slice(0, 2).join(' '))); if (r.headersSent) return r.destroy(); if (!q.complete) r.setHeader('connection', 'close'); tell(r, e instanceof Yanit ? e.o : { hata:'sunucu' }, e instanceof Yanit ? e.code : 500); }); });
server.requestTimeout = 2e4; server.headersTimeout = 1e4;

fs.mkdirSync(HESAP, { recursive:true, mode:0o700 }); fs.mkdirSync(KOPYA, { recursive:true, mode:0o700 });
const sock = !/^\d+$/.test(KAPI); if (sock) fs.rmSync(KAPI, { force:true });
server.listen(sock ? KAPI : { port:+KAPI, host:'127.0.0.1' }, () => { if (sock) fs.chmodSync(KAPI, 0o666); say('Germ Gang hesap hizmeti hazır:', yollar.join(', ') || 'yol yok', sock ? KAPI : server.address().port); });
const daily = () => copies().catch(e => say('HATA günlük kopya', one(e.message))); daily(); setInterval(daily, 36e5).unref();
// told to stop: finishes what it is writing
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { server.close(async () => { await Promise.all(lines.values()); process.exit(0); }); server.closeIdleConnections(); setTimeout(() => process.exit(0), 15e3).unref(); });
