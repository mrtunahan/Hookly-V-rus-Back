// The settings and shop screens, and the menu's top bar (settings button, diamonds, gold).
// Uses window.App (app.js). Looks: style.css (#settings, #store, .row, .tgl, .langs, .offer).
(() => {
'use strict';
const T = App.T, $ = id => document.getElementById(id), W = App.wallet, fmt = n => Number(n).toLocaleString(App.LANG);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);
// A result-only counter. Doubling the reward replaces this element with the final amount.
customElements.define('gold-count', class extends HTMLElement {
  connectedCallback(){
    const total = Number(this.textContent);
    if (!total || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const tick = () => {
      const progress = Math.min(1, (performance.now() - start) / 320);
      this.textContent = Math.floor(total * (1 - (1 - progress) ** 3));
      if (progress < 1) this.frame = requestAnimationFrame(tick);
    };
    tick();
  }
  disconnectedCallback(){ cancelAnimationFrame(this.frame); }
});

function sheet(id, title){ let el = $(id); if (!el){ el = document.createElement('div'); el.id = id; el.className = 'ov sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
  el.setAttribute('aria-labelledby', id + '-title');
  el.innerHTML = `<header class="sheet-head">
      <i aria-hidden="true">${id === 'settings' ? '⚙️' : '🛍️'}</i>
      <h1 class="big sheet-h" id="${id}-title">${esc(title)}</h1>
      <button class="sheet-x" type="button" aria-label="${esc(T('close'))}">×</button>
    </header><div class="sheet-body"></div>`;
  el.querySelector('.sheet-x').onclick = () => close(id); el.classList.add('on'); return el.querySelector('.sheet-body'); }
const close = id => { const el = $(id); if (el) el.classList.remove('on'); topbar(); };
const isOpen = id => { const el = $(id); return !!(el && el.classList.contains('on')); };

/* ---------- settings ---------- */
function settings(){
  const b = sheet('settings', T('set_h'));
  const NAMES = { tr:'Türkçe', en:'English', es:'Español', pt:'Português', de:'Deutsch', ar:'العربية' };
  const tg = (k, icon, name, help) => `
    <button type="button" class="row tgl" data-k="${k}" aria-pressed="${!!App.SET[k]}">
      <span class="setting-icon" aria-hidden="true">${icon}</span>
      <span><b>${esc(name)}</b><small>${esc(help)}</small></span><i aria-hidden="true"></i>
    </button>`;
  b.innerHTML = '<h2 class="lab">' + esc(T('s_lang')) + '</h2><div class="langs">' + App.LANGS.map(l =>
    `<button type="button" lang="${l}" data-l="${l}" aria-pressed="${l === App.LANG}">${NAMES[l]}</button>`).join('') + '</div>'
    + tg('snd', '🔊', T('s_snd'), T('s_snd_d')) + tg('vib', '📳', T('s_vib'), T('s_vib_d'))
    + (App.backup.on() ? tg('stats', '📊', T('s_stats'), T('s_stats_d')) : '')
    + (App.backup.on() ? '<h2 class="lab">' + esc(T('on_h')) + '</h2><div class="row col"><small>' + esc(T('on_auto')) + '</small><div class="bk"><span>' + esc(T('on_mycode')) + '</span><b id="bkCode" dir="ltr">' + esc(App.backup.code() || '—') + '</b></div><small id="bkLast"></small>'
      + '<button type="button" class="btn sm" id="bkNow">' + esc(T('on_now')) + '</button><div class="bkin"><input id="bkIn" maxlength="12" autocomplete="off" autocapitalize="characters" dir="ltr" placeholder="' + esc(T('on_code_in')) + '" aria-label="' + esc(T('on_code_in')) + '"><button type="button" class="btn sm alt" id="bkLoad">' + esc(T('on_load')) + '</button></div></div>' : '')
    + '<button type="button" class="row link" id="sRestore"><b>' + esc(T('of_restore')) + '</b></button>'
    + (App.PRIVACY_URL ? '<a class="row link" id="sPriv" href="' + App.PRIVACY_URL + '" target="_blank" rel="noopener"><b>' + esc(T('priv')) + '</b></a>' : '')
    + '<p class="ver" id="verLine"></p>';
  b.querySelectorAll('.langs button').forEach(x => x.onclick = () => App.setLang(x.dataset.l));
  b.querySelectorAll('.tgl').forEach(x => x.onclick = () => { const k = x.dataset.k; App.SET[k] = !App.SET[k]; App.saveSet(); x.setAttribute('aria-pressed', App.SET[k] ? 'true' : 'false'); if (k === 'vib') App.vib(30); });
  const last = () => { const el = b.querySelector('#bkLast'); if (!el) return; const t = App.backup.at(); try { el.textContent = t ? T('on_last', { t:new Date(t).toLocaleString(App.LANG, { dateStyle:'short', timeStyle:'short' }) }) : T('on_nocode'); } catch (e) {} };
  last();
  const now = b.querySelector('#bkNow'); if (now) now.onclick = async () => { now.disabled = true; const c = await App.backup.now(); now.disabled = false; if (!c) App.toast(T('on_fail')); else { b.querySelector('#bkCode').textContent = c; last(); App.toast(T('on_ok')); } };
  const load = b.querySelector('#bkLoad'); if (load) load.onclick = async () => { const v = b.querySelector('#bkIn').value.trim(); if (!v) return; load.disabled = true;
    try { await App.backup.restore(v); App.toast(T('on_load_ok')); setTimeout(() => location.reload(), 900); } catch (e) { load.disabled = false; App.toast(/none|404/.test(String(e && e.message)) ? T('on_bad') : T('on_fail'), 2400); } };
  b.querySelector('#sRestore').onclick = () => App.shop.restore();
  if (App.backup.on() && !App.backup.code()) App.backup.now().then(c => { const el = b.querySelector('#bkCode'); if (c && el){ el.textContent = c; last(); } });
  const v = App.appVer.v ? App.NAME + ' · v' + App.appVer.v + ' (' + App.appVer.b + ')' : App.NAME + ' · web'; b.querySelector('#verLine').textContent = v;
}

/* ---------- shop: remove ads, starter pack, diamond packs, diamonds to gold ---------- */
function store(){
  const b = sheet('store', T('shop')), S = App.shop;
  const left = S.starterLeft(), h = Math.floor(left / 3.6e6), m = Math.floor(left % 3.6e6 / 6e4);
  const price = id => S.price(id) || (App.isApp() ? '…' : '—');
  const owned = App.noAds();
  let html = `
    <div class="purse2"><span>🪙 ${fmt(W.coins())}</span><span>💎 ${fmt(W.gems())}</span></div>
    <h2 class="lab">${esc(T('of_h'))}</h2>
    <div class="featured">
      <button type="button" class="row offer" data-buy="no_ads" ${owned ? 'disabled' : ''}>
        <i aria-hidden="true">🚫</i>
        <span><b>${esc(T('of_noads'))}</b><small>${esc(T('of_noads_d'))}</small></span>
        <em>${esc(owned ? T('of_owned') : price('no_ads'))}</em>
      </button>`;
  if (left > 0) html += `
      <button type="button" class="row offer hot" data-buy="starter_pack">
        <i aria-hidden="true">🎁</i>
        <span><b>${esc(T('of_start'))}</b><small>${esc(T('of_start_d'))}</small>
          <small class="remaining">⏳ ${esc(T('of_left', { h, m }))}</small></span>
        <em>${esc(price('starter_pack'))}</em>
      </button>`;
  html += `</div>
    <h2 class="lab">${esc(T('g_packs'))}</h2>
    <div class="packs">${S.PACKS.map(p => `
      <button type="button" class="row offer" data-buy="${p.id}">
        <i aria-hidden="true">💎</i><b>${esc(T(p.k))}</b>
        <strong>${fmt(p.gems)}</strong><em>${esc(price(p.id))}</em>
      </button>`).join('')}
    </div>
    <h2 class="lab">${esc(T('g_ex'))}</h2>
    <div class="exch">${S.EXCHANGE.map((x, i) => `
      <button type="button" class="btn sm" data-ex="${i}" ${W.gems() < x.g ? 'disabled' : ''}>
        <span>💎 ${x.g}</span><span>↓</span><span>🪙 ${fmt(x.c)}</span>
      </button>`).join('')}
    </div>`;
  if (!App.isApp()) html += '<p class="note">' + esc(T('g_unavail')) + '</p>';
  html += '<button type="button" class="row link" id="stRestore"><b>' + esc(T('of_restore')) + '</b></button>';
  b.innerHTML = html;
  b.querySelectorAll('[data-buy]').forEach(x => x.onclick = async () => { x.disabled = true; const ok = await S.buy(x.dataset.buy); x.disabled = false; if (ok) store(); });
  b.querySelectorAll('[data-ex]').forEach(x => x.onclick = () => { if (S.exchange(+x.dataset.ex)) store(); });
  b.querySelector('#stRestore').onclick = async () => { await S.restore(); store(); };
}

/* ---------- the menu's top bar ---------- */
function topbar(){ const g = $('gemN'); if (g) g.textContent = fmt(W.gems()); const c = $('purseN'); if (c) c.textContent = fmt(W.coins()); }
(() => { const menu = $('menuBar'); if (!menu) return;
  const set = document.createElement('button'); set.id = 'setBtn'; set.type = 'button'; set.className = 'corner'; set.setAttribute('aria-label', T('set_h')); set.textContent = '⚙️'; set.onclick = settings; menu.prepend(set);
  const gem = document.createElement('button'); gem.id = 'gemPill'; gem.type = 'button'; gem.setAttribute('aria-label', T('shop')); gem.innerHTML = '💎 <span id="gemN">0</span><b aria-hidden="true">+</b>'; gem.onclick = store;
  const purse = $('purse'); if (purse) purse.after(gem); else menu.prepend(gem);
  W.onChange(topbar); topbar(); })();

App.onBack(() => { for (const id of ['store', 'settings']) if (isOpen(id)){ close(id); return true; } return false; });
window.Screens = { settings, store, close, topbar };
})();
