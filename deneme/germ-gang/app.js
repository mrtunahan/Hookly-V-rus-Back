import { createView } from './view.js';
import { colors } from './art.js';
import { maps } from './maps.js';
import { dictionary, languages } from './i18n.js';
import { icon, powerIcons, evoIcons } from './icons.js';
import { preview } from './demo.js';
const $ = (s) => document.querySelector(s),
  el = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
let lang = languages.includes(query.get('lang')) ? query.get('lang') : 'tr',
  D = dictionary(lang);
let level = Math.max(
    0,
    maps.findIndex((m) => m.id === query.get('map'))
  ),
  leader = Number(query.get('leader')) || 0;
if (!Number.isInteger(leader) || leader < 0 || leader > 5) leader = 0;
let scene,
  mode,
  popup = '',
  last = 0,
  ui = 0,
  sound = true,
  audio,
  quality = 'auto',
  demo,
  frame,
  noticeUntil = -1,
  round = 0;
const modal = el('modal'),
  panel = el('panel'),
  board = el('board'),
  mini = el('mini').getContext('2d');
const button = (act, text, style = 'soft', ico = '') =>
  '<button data-act="' +
  act +
  '" class="' +
  style +
  '" aria-label="' +
  text +
  '">' +
  (ico ? icon(ico) : '') +
  '<span>' +
  text +
  '</span></button>';
const options = (choices, names, curr) =>
  choices
    .map(
      (id, n) =>
        '<option value="' + id + '" ' + (id === curr ? 'selected' : '') + '>' + names[n] + '</option>'
    )
    .join('');
function beep(freq = 480) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  const t = audio.currentTime,
    o = audio.createOscillator(),
    g = audio.createGain();
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(freq * 1.55, t + 0.12);
  g.gain.setValueAtTime(0.07, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
  o.connect(g).connect(audio.destination);
  o.start();
  o.stop(t + 0.2);
}
function labels() {
  D = dictionary(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i]').forEach((e) => (e.textContent = D[e.dataset.i]));
  document.querySelectorAll('[data-label]').forEach((e) => e.setAttribute('aria-label', D[e.dataset.label]));
  document.querySelectorAll('[data-icon]').forEach((e) => (e.innerHTML = icon(e.dataset.icon)));
  el('sound').innerHTML = icon(sound ? 'volume' : 'mute');
  el('sound').setAttribute('aria-label', sound ? D.soundoff : D.sound);
  el('sound').setAttribute('aria-pressed', sound);
  $('#gallery strong').textContent = D.maps[level];
  board.setAttribute('aria-label', D.maps[level]);
  el('leaders').innerHTML = D.characters
    .map(
      (s, j) =>
        '<button data-act="leader-' +
        j +
        '" aria-pressed="' +
        (leader === j) +
        '" aria-label="' +
        s +
        '"><i style="--pos:' +
        j * 20 +
        '%"></i></button>'
    )
    .join('');
  el('bio').innerHTML =
    '<b>' + D.characters[leader] + '</b><span>' + icon(powerIcons[leader]) + D.powers[leader] + '</span>';
  el('power').innerHTML = icon(powerIcons[leader]) + '<span>' + D.powers[leader] + '</span>';
  el('power').setAttribute('aria-label', D.powers[leader]);
  el('split').setAttribute('aria-label', D.split);
  el('strip').innerHTML = colors.map((c) => '<i style="background:' + c + '"></i>').join('');
  el('items').innerHTML = ['dash', 'shield', 'grow']
    .map(
      (s, i) =>
        '<button data-act="bonus-' +
        i +
        '" style="--item:' +
        ['#ffce35', '#67e3ff', '#93fa75'][i] +
        '" aria-label="' +
        D[['speed', 'shield', 'grow'][i]] +
        '">' +
        icon(s) +
        '</button>'
    )
    .join('');
}
function close() {
  if (modal.open) modal.close();
  popup = '';
  last = performance.now();
}
function reset(next = 'menu') {
  close();
  mode = next;
  noticeUntil = -1;
  round = 0;
  last = performance.now();
  el('menu').hidden = mode !== 'menu';
  el('hud').hidden = mode === 'menu';
  el('message').hidden = true;
  el('meter').hidden = mode !== 'stress';
  el('actions').hidden = mode === 'stress';
  el('items').hidden = mode === 'stress';
  labels();
  demo.reset(maps[level].id, leader, next);
  draw(0, true);
  if (mode === 'stress') {
    frames = 0;
    since = last;
    el('meter').textContent = D.test + ' · 8 + 1000';
  }
  if (mode === 'arena' && !query.has('still')) message(D.hint, 1.7);
}
function message(text, seconds = 1.3, warn = false) {
  el('message').hidden = false;
  el('message').innerHTML = (warn ? icon('warn') : '') + text;
  noticeUntil = demo.state.time + seconds;
}
function overlay(type) {
  if (type === '') return close();
  popup = type;
  demo.stop();
  const heading = { map: D.map, pause: D.pause, settings: D.settings, evolve: D.evolve, end: D.result }[type];
  const x = ['end', 'evolve'].includes(type)
    ? ''
    : '<button data-act="close" class="round" aria-label="' + D.close + '">' + icon('close') + '</button>';
  let html = '<div class="head"><h2>' + heading + '</h2>' + x + '</div>';
  if (type === 'map') {
    html +=
      '<div class="list">' +
      maps
        .map(
          (m, i) =>
            '<button data-act="map-' +
            i +
            '" aria-label="' +
            D.maps[i] +
            '" aria-pressed="' +
            (level === i) +
            '"><img alt="" src="assets/' +
            m.id +
            '.webp">' +
            D.maps[i] +
            '</button>'
        )
        .join('') +
      '</div>';
  } else if (type === 'pause') {
    html +=
      '<small>' +
      D.gallery +
      '</small>' +
      button('resume', D.resume, 'play', 'play') +
      '<div class="pairs">' +
      button('event', D.effect, 'soft', 'warn') +
      button('evolve', D.evolve, 'soft', 'spark') +
      button('settings', D.settings, 'soft', 'gear') +
      button('finish', D.finish, 'soft', 'trophy') +
      '</div>' +
      button('home', D.home);
  } else if (type === 'settings') {
    html +=
      '<label class="row">' +
      D.lang +
      '<select id="language">' +
      options(languages, ['Türkçe', 'English', 'Español', 'Português', 'Deutsch', 'العربية'], lang) +
      '</select></label>' +
      '<label class="row">' +
      D.graph +
      '<select id="quality">' +
      options(['auto', 'high', 'low'], [D.auto, D.high, D.low], quality) +
      '</select></label>' +
      '<div class="row"><span>' +
      D.sound +
      '</span>' +
      button('sound', sound ? D.sound : D.soundoff, 'soft', sound ? 'volume' : 'mute') +
      '</div>';
    if (mode === 'menu') html += button('stress', D.test + ' · 8 + 1000');
    html += button('close', D.back, 'play');
  } else if (type === 'evolve') {
    const offer = Array.from({ length: 3 }, (_, j) => (round * 3 + j) % 12);
    html +=
      '<div class="cards">' +
      offer
        .map(
          (i) =>
            '<button data-act="evo-' +
            i +
            '" aria-label="' +
            D.evo[i] +
            '"><i>' +
            icon(evoIcons[i]) +
            '</i><b>' +
            D.evo[i] +
            '</b><small>' +
            D.details[i] +
            '</small></button>'
        )
        .join('') +
      '</div>';
  } else if (type === 'end') {
    html +=
      '<div class="results">' +
      standings(frame)
        .map(
          ({ i, p }) =>
            '<div class="' +
            (i === 0 ? 'mine' : '') +
            '"><b>' +
            D.teams[i] +
            '</b><i style="background:' +
            colors[i] +
            ';width:' +
            Math.min(100, (p / Math.max(1, ...frame.shares)) * 100) +
            '%"></i><b>' +
            pct(p) +
            '</b></div>'
        )
        .join('') +
      '</div>' +
      button('start', D.again, 'play', 'play') +
      button('home', D.home);
  }
  panel.innerHTML = html;
  modal.setAttribute('aria-label', heading);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
const pct = (n) => (lang === 'tr' ? '%' + Math.round(n) : Math.round(n) + '%');
const standings = (f) => f.shares.map((p, i) => ({ p, i })).sort((a, b) => b.p - a.p);
function hud(f) {
  const seconds = Math.max(0, f.seconds),
    s = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  if (el('clock').textContent !== s) el('clock').textContent = s;
  const rank = standings(f).findIndex((r) => r.i === 0) + 1;
  const line = pct(f.shares[0]) + ' · ' + D.rank.replace('{n}', rank);
  if (el('rank').textContent !== line) el('rank').textContent = line;
  const bar = el('strip').children;
  f.shares.forEach((p, i) => (bar[i].style.width = p + '%'));
  $('#growth i').style.width = 100 * f.progress + '%';
  el('power').classList.toggle('wait', f.cooldown > 0);
  el('power').style.setProperty('--ready', 100 * (1 - f.cooldown) + '%');
  if (f.time >= noticeUntil) el('message').hidden = true;
  mini.clearRect(0, 0, 184, 184);
  mini.drawImage(scene.paint.canvas, 0, 0, 184, 184);
  for (const a of f.actors) {
    const x = 92 + (a.x * 92) / 1500,
      y = 92 + (a.y * 92) / 1500;
    mini.beginPath();
    mini.arc(x, y, a.team ? 5 : 9, 0, Math.PI * 2);
    mini.fillStyle = colors[a.team];
    mini.fill();
    mini.strokeStyle = a.team ? '#301329' : '#fff';
    mini.lineWidth = a.team ? 2 : 4;
    mini.stroke();
  }
  for (const [i, p] of f.pickups.entries()) {
    const b = el('items').children[i],
      [x, y] = scene.project(p.x, p.y, 24);
    b.hidden = p.until > f.time || x < 24 || x > innerWidth - 24 || y < 135 || y > innerHeight - 146;
    b.style.left = x + 'px';
    b.style.top = y + 'px';
  }
}
function emit(type, i) {
  if (type === 'evolve' || type === 'end') {
    el('message').hidden = true;
    return overlay(type);
  }
  if (type === 'warning') {
    beep(225);
    message(D.traps[level], 1.5, true);
  } else if (type === 'bonus') {
    beep(812);
    message(D[['speed', 'shield', 'grow'][i]]);
  }
}
function action(key) {
  const [id, k] = key.split('-'),
    n = Number(k);
  beep();
  switch (id) {
    case 'prev':
    case 'next':
      level = (level + (id === 'next' ? 1 : maps.length - 1)) % maps.length;
      reset();
      break;
    case 'map':
      level = n;
      reset();
      break;
    case 'leader':
      leader = n;
      reset();
      el('leaders').children[n].focus({ preventScroll: true });
      break;
    case 'gallery':
      overlay('map');
      break;
    case 'sound':
      sound = !sound;
      labels();
      if (popup) overlay(popup);
      break;
    case 'settings':
    case 'pause':
    case 'evolve':
      overlay(id);
      break;
    case 'start':
      reset('arena');
      break;
    case 'stress':
      level = 0;
      reset('stress');
      break;
    case 'close':
      if (popup === 'settings' && mode !== 'menu') overlay('pause');
      else if (popup === 'end') reset();
      else close();
      break;
    case 'resume':
      close();
      break;
    case 'home':
      reset();
      break;
    case 'event':
      close();
      demo.event();
      break;
    case 'finish':
      el('message').hidden = true;
      overlay('end');
      break;
    case 'power':
      demo.power();
      break;
    case 'split':
      demo.split();
      break;
    case 'bonus':
      demo.bonus(n);
      break;
    case 'evo':
      round++;
      close();
      scene.fx.add(frame.actors[0].x, frame.actors[0].y, 0, 'wave');
      message(D.evo[n]);
      break;
  }
}
let fps = 0,
  frames = 0,
  since = performance.now();
function draw(dt, force = false) {
  frame = demo.tick(dt);
  scene.frame(frame);
  if (mode === 'menu') return;
  const t = performance.now();
  frames++;
  if (t - since > 800) {
    fps = Math.round((frames * 1000) / (t - since));
    frames = 0;
    since = t;
    if (mode === 'stress') el('meter').textContent = fps + ' FPS · ' + scene.stats.children + ' / 1000';
  }
  if (force || t - ui >= 100) {
    hud(frame);
    ui = t;
  }
}
function loop(now) {
  if (!popup && !query.has('still') && !document.hidden) {
    const dt = Math.min(0.067, Math.max(0, (now - last) / 1000));
    last = now;
    draw(dt);
  }
  requestAnimationFrame(loop);
}
async function boot() {
  labels();
  scene = await createView(board);
  demo = preview(scene, emit);
  const page = query.get('screen') || 'menu';
  reset(['menu', 'map', 'settings'].includes(page) ? 'menu' : page === 'stress' ? 'stress' : 'arena');
  if (['pause', 'settings', 'evolve', 'map', 'end'].includes(page)) overlay(page);
  el('loading').hidden = true;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) action(b.dataset.act || b.id);
  });
  modal.addEventListener('cancel', (e) => {
    e.preventDefault();
    action('close');
  });
  modal.addEventListener('change', (e) => {
    if (e.target.id === 'language') {
      lang = e.target.value;
      labels();
      hud(frame);
      overlay('settings');
    }
    if (e.target.id === 'quality') {
      quality = e.target.value;
      scene.resize(quality);
      draw(0, true);
    }
  });
  board.addEventListener('pointerdown', (e) => {
    if (mode !== 'arena' || popup) return;
    board.setPointerCapture(e.pointerId);
    demo.down(e.clientX, e.clientY);
  });
  board.addEventListener('pointermove', (e) => demo.move(e.clientX, e.clientY));
  for (const ev of ['pointercancel', 'lostpointercapture', 'pointerup'])
    board.addEventListener(ev, demo.stop);
  window.addEventListener('keydown', (e) => {
    if (mode !== 'arena' || popup || e.repeat) return;
    demo.key[e.code] = true;
    const cmd = {
      Space: 'power',
      KeyE: 'split',
      KeyT: 'event',
      KeyV: 'evolve',
      KeyR: 'finish',
      Escape: 'pause',
    }[e.code];
    if (cmd && e.target.tagName !== 'SELECT') {
      e.preventDefault();
      action(cmd);
    }
  });
  window.addEventListener('keyup', (e) => delete demo.key[e.code]);
  window.addEventListener('blur', demo.stop);
  window.addEventListener('resize', () => {
    scene.resize();
    draw(0, true);
  });
  if (query.has('debug'))
    window.germGang = {
      scene,
      demo,
      action,
      draw,
      reset,
      get state() {
        return frame;
      },
      get mode() {
        return mode;
      },
      get popup() {
        return popup;
      },
    };
  requestAnimationFrame(loop);
}
boot().catch((error) => {
  console.error(error);
  el('loading').textContent = D.sorry;
});
