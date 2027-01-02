// Germ Gang: live rounds against real players, and the "Canlı" half of the Çevrimiçi tab. The round itself runs on the server (site/sunucu/canli.js); tel.js says what goes over the wire and keeps the world of this phone, oyun.js plays it like any other.
// The website says where that server is (site/canli-baglan.js). Without one nothing of this is to be seen, and nothing is asked or sent.
// Two ways in, each with its part of the tab: "Arkadaşlar", a room of one's own, which friends enter with its code or its link (#oda=KODU) and which begins only when one of them is there; and "Canlı", the next round with whoever comes, or one that has just begun, where the computer hands over one of its swarms. Everybody has the name of their profile (Home.known).
'use strict';
const Canli = (() => {
const { $, esc, ico, small, outbreak } = Home, WAIT = 8e3, QUIET = 3500, AGAIN = 25e3; // ms: for a connection, without a word during a round, for finding back into one
const APP = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform()); // an app is not renewed by loading the page again
const SAYS = { surum:APP ? 'Canlı maçlar için oyunu güncelle: App Store’da yeni sürüm var.' : 'Oyunun yeni sürümü çıktı. Sayfayı yenile.', yogun:'Şu an bütün maçlar dolu. Birazdan yeniden dene.', yok:'Bu kodla açık bir oda yok. Kodu kontrol et.', oynuyor:'Odada tur sürüyor. Bitince yeniden katıl.', dolu:'Oda dolu.', kalabalik:'3v3 odasında en çok altı kişi olur.', kapali:'Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.', kapaniyor:'Sunucu yenileniyor. Birazdan yeniden dene.' };
let url = '', s = null, now = '' /* '' nothing, 'bagla' on the way, 'bekle' in a queue or a room, 'oyun' in a round */, room = null, wrong = '', end = 0 /* when the queue is over */, run = null, lag = .05, sent = -1, sentAt = 0, heard = 0, asked = '', clock = 0, link = '', typed = '' /* the code in the field, while the page is drawn again */;

/* ---------- the connection ---------- */
const kim = () => { const g = Prog.gear(Home.spirit) || {}; return { ruh:Home.spirit, renk:Prog.skin(Home.spirit), esya:[g.iz | 0, g.halka | 0, g.tac | 0], takma:Home.nicks(), ad:Home.name, ark:Dost.code }; }; // ark: the code of the friends list, so that those who play together can ask each other (arkadas.js)
const say = o => { if (s && s.readyState === 1) s.send(JSON.stringify(o)); }, sign = (...b) => { if (s && s.readyState === 1) s.send(Uint8Array.from(b)); };
function hang(){ const old = s; s = null; clearTimeout(clock); if (old){ old.onopen = old.onmessage = old.onclose = old.onerror = null; try { old.close(); } catch (e) {} } }
function call(first){ hang(); let t; try { t = s = new WebSocket(url); } catch (e) { return lost(); } t.binaryType = 'arraybuffer'; clock = setTimeout(() => { if (s === t) lost(); }, WAIT); t.onopen = () => { clearTimeout(clock); heard = performance.now(); sent = -1; say({ t:'gel', s:Tel.SURUM, kim:kim(), ...first }); ask(); };
  t.onmessage = e => { heard = performance.now(); if (typeof e.data !== 'string'){ const b = new Uint8Array(e.data); if (b[0] === 5){ const ms = (Math.round(heard) - (b[1] | b[2] << 8)) & 65535; lag += (Math.min(.4, ms / 2e3) - lag) * .4; } else if (run) run.W.hear(Tel.oku(b), lag); return; } const m = JSON.parse(e.data); if (HEAR[m.t]) HEAR[m.t](m); }; t.onclose = t.onerror = () => { if (s === t) lost(); }; }
const ask = () => { const t = Math.round(performance.now()) & 65535; sign(5, t & 255, t >> 8); }; // how long is the way
// the connection is gone. In a round the place is kept for a while, everywhere else it is said and tried again by hand
function lost(){ hang(); if (now === 'oyun') return again(); if (now) fail('kapali'); }
function fail(k){ const was = now; hang(); now = ''; room = null; wrong = SAYS[k] || SAYS.kapali; asked = k; if (was) show(); }
function again(){ const r = run; if (!r) return; r.lost ||= performance.now(); if (performance.now() - r.lost > AGAIN) return out(); Home.game.note('Bağlantı koptu, yeniden bağlanılıyor'); clock = setTimeout(() => { if (run === r) call({ ne:'don', jeton:r.jeton }); }, r.tried ? 1500 : 200); r.tried = true; }
// the round goes on without this player. gone: the service broke off, so the life comes back
function out(gone){ const r = run; if (!r) return; run = null; now = ''; hang(); const paid = gone && !r.W.bos && !r.W.gec; if (paid) Prog.back(); Home.game.quit(); Home.win(gone ? 'Maç yarıda kaldı' : 'Maçtan koptun', `<p>${gone ? `Sunucu yenileniyor. ${paid ? 'Canını geri aldın, birazdan' : 'Birazdan'} yeniden oynayabilirsin.` : 'Bağlantın geri gelmedi, yerine bilgisayar geçti.'}</p><button class="go" data-x>Tamam</button>`); }
setInterval(() => { if (now === 'oyun' && run && !run.lost && !document.hidden){ if (performance.now() - heard > (run.go ? QUIET : 12e3)) return lost(); ask(); } if (now === 'bekle' && end) tick(); }, 1000); document.addEventListener('visibilitychange', () => { heard = performance.now(); });

const HEAR = {
  oda(m){ now = 'bekle'; room = m; wrong = ''; end = m.kip === 'hizli' ? performance.now() + m.kalan : 0; typed = ''; show(); if (m.kip === 'oda' && m.sahip === m.ben) Dost.roomed(); },
  basla(m){ const W = Tel.uzak(MAPS[m.harita], { yer:m.yer, kim:m.kim, duo:m.mod === 1, kal:m.mod === 2, dark:m.mod === 3, sure:m.sure, hedef:m.hedef, shown:Home.game.shown(), desen:Prog.drawn(Prog.s.desen) }), r = run = { W, jeton:m.jeton, kod:m.kod, kip:m.kip, ev:!!room && room.sahip === room.ben, go:false, lost:0 }; now = 'oyun'; room = null; end = 0; W.choice = null; W.gec = m.gec | 0; // gec: the round is running already, for so many seconds
    W.split = t => { const ok = !!t.main && !t.sats.length && t.main.n >= 16; if (ok) sign(3); return ok; }; W.power = t => { if (!t.main || W.time < t.cd || t.ring || t.main.zip > W.time || t.main.rew > W.time || SPIRITS[t.spirit].id === 'kaplumbaga' && t.main.n < 18) return false; sign(2); return true; }; W.flare = t => { const ok = !!t.main && t.fisek > 0 && !(t.isik > W.time); if (ok) sign(6); return ok; }; Home.game.live(W, m.kip === 'oda' ? 'oda' : 'canli', () => { if (run === r) say({ t:'hazir' }); }); },
  gir(){ run.go = true; Home.game.enter(); }, girdi(m){ Home.game.came(run.W, run.W.sit(m.k, m.y)); },
  say(m){ run.go = true; Home.game.count(m.ms / 1e3 - lag); }, dunya(m){ run.W.news(m); }, olay(m){ run.W.news(m); }, dondu(){ run.lost = 0; run.tried = false; Home.game.note(''); if (!run.go) say({ t:'hazir' }); }, evrim(m){ run.W.choice = m.ids; Home.game.offer(m.ids); },
  bitti(){ const r = run; run = null; now = ''; hang(); past = { kod:r.kod, ev:r.ev && r.jeton }; r.W.over = true; r.W.left = 0; Home.game.ended(); },
  hata(m){ if (now === 'oyun') return out(m.ne === 'bozuldu'); if (m.ne === 'kalabalik'){ wrong = SAYS.kalabalik; return show(); } fail(m.ne); }, kapaniyor(){ if (now === 'oyun') out(true); else if (now) fail('kapaniyor'); } };
for (const k of ['gir', 'girdi', 'say', 'dunya', 'olay', 'dondu', 'evrim', 'bitti']){ const f = HEAR[k]; HEAR[k] = m => { if (run) f(m); }; }
let past = null; // the room of the round before

/* ---------- ways in and out ---------- */
function enter(first){ Pages.side(first.ne === 'hizli' ? 1 : 0); wrong = ''; now = 'bagla'; room = null; asked = first.ne; call(first); show(); }
const alive = () => { const c = Prog.lives(); return c.n > 0 || c.free > 0; };
function quick(){ if (!alive()) return Can.open(quick); enter({ ne:'hizli' }); }
const rules = () => { const r = Home.rules(); return { harita:Home.map, mod:r.duo ? 1 : r.kal ? 2 : r.dark ? 3 : 0, ...(r.goal ? { hedef:r.goal } : { sure:r.time }) }; };
function open(){ if (now === 'bekle' && room.kip === 'oda') return say({ t:'ayar', ayar:rules() }); enter({ ne:'kur', ayar:rules() }); }
const join = (kod, ev) => { typed = String(kod); kod = String(kod).toUpperCase().replace(/[^A-Z0-9]/g, ''); if (kod.length !== 5){ wrong = 'Oda kodu beş harf ve rakamdır.'; return show(); } enter({ ne:'katil', kod, ev }); };
function leave(){ if (!now) return; Dost.unroomed(); if (now === 'oyun') say({ t:'cik' }); hang(); now = ''; room = null; run = null; end = 0; wrong = ''; }
const away = () => { if (now === 'bagla' || now === 'bekle' && room.kip === 'hizli') leave(); }; // the queue is only for who waits on its page; a room stays
// a friend's link. It waits until the home screen is there and nothing lies over it
function news(){ if (!me.on || !link || !Home.idle() || Sivi.busy || Rulo.busy) return; const k = link; link = ''; Home.go('cevrimici'); join(k); }

/* ---------- the page. The top is the table of the round: a dish for every place with a name below it, and whoever comes sits down in it ---------- */
const free = i => `<span class="kap bos_"><i class="face" style="--c:${(Home.spirit + i) % SPIRITS.length};--v:0"></i></span>`; // a free place shows the shadow of a germ: here sits whoever comes
const seat = (p, i, mine, tap) => `<li${mine ? ' class="ben"' : ''}>${p ? small(p.ruh, p.renk) : tap ? `<button data-yer="${i}" aria-label="Bu yere geç">${free(i)}</button>` : free(i)}<b>${p ? esc(p.ad) : ''}</b></li>`, inside = () => now === 'bekle' && room.kip === (side ? 'hizli' : 'oda');
let side = 0; // the part that is drawn: 0 friends, 1 whoever comes
function table(){ const wait = inside(), duo = wait && room.ayar.mod === 1, places = Array.from({ length:duo ? 6 : 8 }, (_, i) => wait ? room.kisi.find(k => k.y === i) : i ? null : { ruh:Home.spirit, renk:Prog.skin(Home.spirit), ad:Home.known }), n = wait ? room.kisi.length : 1, row = (l, from) => l.map((p, i) => seat(p, i + from, wait ? i + from === room.ben : !(i + from), duo)).join('');
  return `<div class="masa${duo ? ' karsi_' : ''}" role="group" aria-label="${n} oyuncu, ${places.length} yer">${duo ? `<ul>${row(places.slice(0, 3), 0)}</ul><ul>${row(places.slice(3), 3)}</ul>` : `<ul>${row(places, 0)}</ul>`}${wait ? '' : `<p class="yazi">${side ? 'Sekiz kişilik maç. Boş yerlere bilgisayar geçer.' : 'Odana yedi arkadaşın sığar.'}</p>`}</div>`; }
const hint = () => alive() ? '' : '<p class="yazi ipucu">Canın yok. Oynarsın ama bu tur iksir getirmez.</p>', bad = () => wrong ? `<p class="hata" role="alert">${wrong}</p>` : '';
// the name the others will see, and the way to change it. Without one of one's own the game gives one
const named = () => `<div class="satir takma"><span><small>Oyunda görünen adın</small>${esc(Home.known)}</span><button class="kucuk" data-adim>${Home.known === Home.nick ? 'Adını yaz' : 'Değiştir'}</button></div>`, retry = go => asked === 'surum' && !APP ? '<button class="go" data-yenile>Sayfayı yenile</button>' : go;
function sheet(){
  if (now === 'bagla') return `<div class="ic"><h3 class="baslik">Bağlanıyor</h3><p class="yazi">Sunucuya ulaşılıyor.</p></div><button class="duz" data-cik>Vazgeç</button>`;
  if (inside() && side){ const n = room.kisi.length; return `<div class="ic" aria-live="polite"><p class="kalan" role="timer"><b>${left()}</b></p><h3 class="baslik">${n > 1 ? `${n} oyuncu hazır` : 'Oyuncular bekleniyor'}</h3><p class="yazi">${n > 7 ? 'Herkes geldi.' : n > 1 ? 'Kalan yerlere bilgisayar geçer.' : 'Kimse gelmezse bilgisayara karşı başlarsın. Sonradan gelen olursa maça katılır.'}</p></div><button class="duz" data-cik>Vazgeç</button>`; }
  if (inside()){ const a = room.ayar, own = room.sahip === room.ben, n = room.kisi.length, h = room.kisi.find(k => k.y === room.sahip), m = MAPS[a.harita], t = `${MODES[a.mod].name}, ${a.hedef ? `%${a.hedef} hedef` : `${a.sure / 60} dk`}`; // nobody begins alone: until a friend is there the big button calls them
    return `<div class="ic"><div class="odam"><p><small>Oda kodu</small><b>${room.kod}</b></p>${n > 1 ? `<button class="kucuk" data-link>${ico('paylas')}Paylaş</button>` : ''}</div><div class="satir">${Home.dish(a.harita)}<span>${m.name}<small>${t}</small></span>${own ? '<button class="kucuk" data-ayar>Değiştir</button>' : ''}</div>${bad()}<p class="yazi" aria-live="polite">${n < 2 ? 'Bir arkadaşın katılınca oyunu başlatırsın.' : own ? 'Boş yerlere bilgisayar geçer.' : `${esc(h.ad)} başlatınca oyun açılır.`}</p>${hint()}</div>${n < 2 ? '<button class="go" data-link>Arkadaşlarını çağır</button>' : own ? outbreak('data-odabasla') : ''}<button class="duz" data-cik>Odadan çık</button>`; }
  if (side) return `<div class="ic"><h3 class="baslik">Canlı maç</h3><p class="yazi">${now ? 'Açık bir odan var. Maça girersen odadan çıkarsın.' : 'Sıradaki maça girersin, karşına kim çıkarsa.'}</p>${named()}${bad()}</div>${retry(outbreak('data-canli'))}`;
  return `<div class="ic"><h3 class="baslik">Arkadaşlarınla oyna</h3><p class="yazi">Oda kur, kodunu gönder. Oyun arkadaşların gelince başlar.</p>${named()}${Dost.line()}<form class="kod"><input id="odaK" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Oda kodu" aria-label="Arkadaşının oda kodu" value="${esc(typed)}"><button class="kucuk">Katıl</button></form>${bad()}</div>${retry('<button class="go" data-kur>Oda kur</button>')}`; }
const page = (head, pills, part) => { side = part; return head('Çevrimiçi', pills + table()) + `<div class="kagit canlim">${sheet()}</div>`; }, left = () => Math.max(0, Math.ceil((end - performance.now()) / 1e3));
function tick(){ const e = $('#sayfa .kalan b'); if (e) e.textContent = left(); }
function show(){ Home.top(); Pages.live(); }
// the page has been drawn: the field for the code of a friend's room
function bind(f){ const k = $('#odaK'); k.oninput = () => { typed = k.value; }; f.onsubmit = e => { e.preventDefault(); if (!k.value.trim()) return k.focus(); join(k.value); const now_ = $('#odaK'); if (now_ && wrong) now_.focus(); }; }
function press(b){ const d = b.dataset; if ('canli' in d) quick(); else if ('cik' in d){ leave(); asked = ''; show(); } else if ('adim' in d) Home.edit(() => { show(); const a = $('#sayfa [data-adim]'); if (a) a.focus({ preventScroll:true }); }); else if ('kur' in d || 'ayar' in d){ wrong = ''; Home.step('oda'); } else if ('yer' in d) say({ t:'yer', y:+d.yer }); else if ('odabasla' in d) say({ t:'basla' }); else if ('yenile' in d){ try { sessionStorage.setItem('isik-gecis', '1'); } catch (e) {} location.reload(); } else if ('dost' in d) Dost.open(); else if ('link' in d) Dost.any ? Dost.invite(link_) : link_(b); else return false; return true; }
function link_(b){ Pages.send(`Germ Gang’de oda kurdum, gel birlikte oynayalım. Oda kodu: ${room.kod}\n${Pages.link}#oda=${room.kod}`, b, room.kod); }

const me = { on:false, use(u){ url = u; me.on = true; const m = /^#oda=([a-z0-9]{5})$/i.exec(location.hash); if (m){ link = m[1]; history.replaceState(null, '', location.pathname + location.search); } setTimeout(news, 700); }, news, page, bind, press, leave, away, open, quick, waits:() => now === 'bekle' && room.kip === 'oda', join, get code(){ return now === 'bekle' && room.kip === 'oda' ? room.kod : ''; }, get here(){ return !!room && room.kip === 'oda'; },
  back(){ if (past && past.kod) join(past.kod, past.ev); }, grow:i => sign(4, i), // which evolution, and the way the thumb points: told when it has changed, no more than twenty-five times a second
  steer(x, y){ const a = x || y ? 1 + Math.round((Math.atan2(y, x) / TAU + 1) * 254) % 254 : 0, t = performance.now(); if (a === sent || a && t - sentAt < 40) return; sent = a; sentAt = t; sign(1, a); },
  dress(){ if (now === 'bekle') say({ t:'kim', kim:kim() }); } };
return me; })();
