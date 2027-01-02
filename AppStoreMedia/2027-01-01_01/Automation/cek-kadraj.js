// Header and search results. node cek-kadraj.js <folder> gorsel|film <name> [draft seconds,...]
'use strict';
const fs = require('fs'), path = require('path'), { spawn } = require('child_process'), S = require('./sahne.js'), koreo = require('./koreo.js'), K = require('./kadraj.js');
async function open(k){ const s = await S.stage(S.build(), { w:k.w, h:k.h, d:k.d, seed:11 }), p = s.p; await S.newcomer(p); await p.evaluate(() => { const r = Home.rules; Home.rules = () => ({ ...r(), duo:true }); __saat.hold(); __saat.seed(7); __isik.play(); });
  await p.evaluate(`(${koreo})(${JSON.stringify({ ...K.SCENE, men:K.MEN[k.men], cam:k.cam })})`); return s; }
const quick = (p, n) => p.evaluate(n => { window.__kor = true; for (let i = 0; i < n; i++) __saat.step(1000 / 30); window.__kor = false; }, n), step = p => p.evaluate(() => __saat.step(1000 / 30));
(async () => { const [out, kind, name, draft] = process.argv.slice(2), k = { ...K[kind === 'film' ? 'film' : 'still'][name] }; if (draft) k.d = 1; const s = await open(k), p = s.p, shot = await S.camera(p);
  if (kind === 'gorsel' || draft){ let n = 0; for (const t of draft ? draft.split(',') : [k.at]){ const m = Math.round(t * 30) - n; await quick(p, m - 12); for (let i = 0; i < 12; i++) await step(p); n += m; fs.writeFileSync(path.join(out, name + (draft ? '_' + t : '') + '.png'), await shot()); } }
  else { await quick(p, Math.round(k.from * 30) - 12); for (let i = 0; i < 12; i++) await step(p); const f = S.writer(path.join(out, name + '-ham.mp4')), N = K.LOOP * K.FPS + K.MIX; for (let i = 0; i < N; i++){ await step(p); await f.put(await shot()); if (i % 20 === 0) console.log(name, i, '/', N); } await f.end(); }
  if (s.errors.length) throw Error(s.errors.join('\n')); await s.close(); })().catch(e => { console.error(e); process.exit(1); });
