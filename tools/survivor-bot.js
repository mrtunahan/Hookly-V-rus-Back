// Auto-play balance check: plays full runs on the built page (www/) with each captain slot and prints how they ended.
// node tools/build.js && node tools/survivor-bot.js [captain slots, e.g. 0,2,4]   (map: add #all and pick it in the menu by hand, or edit MAP below)
const { chromium } = require('playwright');
const S = require('path').join(__dirname, '../tests/out/');
(async () => {
  const site = await require('../tests/serve.js')(require('path').resolve(__dirname, '../www'));
  const b = await chromium.launch();
  for (const cap of (process.argv[2]||'0,1,2,3,4').split(',').map(Number)) {
  const p = await b.newPage({ viewport:{ width:390, height:844 }, deviceScaleFactor:1, hasTouch:true, isMobile:true });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('sekme-fishers', JSON.stringify({ own:['ali', 'kolomb', 'marti', 'karasakal', 'kanca'], sel:'ali' })); localStorage.setItem('sekme-lang', '"tr"'); });
  await p.goto(site.url + 'index.html#debug'); await p.waitForTimeout(1200);
  await p.evaluate(c => { document.querySelectorAll('.capc')[c].click(); }, cap); await p.waitForTimeout(300);
  await p.evaluate(()=>document.getElementById('playBtn').click());
  await p.evaluate(() => { __surv.speed(4); let a=0; setInterval(()=>{ const s=__surv.state(); if(!s) return; if(document.querySelector('#lvup.on')) { const cs=[...document.querySelectorAll('#cards .card')]; const i=cs.findIndex(c=>/YENİ/.test(c.textContent)&&!/Kalın|Hafif|Mıknatıs|Güçlü|Çevik|Şifalı/.test(c.textContent)); __surv.pick(i>=0?i:0); }
    const h=s.hero; let fx=0,fy=0; for(const e of s.en){const dx=h.x-e.x,dy=h.y-e.y,d=dx*dx+dy*dy+1; if(d<200*200){fx+=dx/d*(e.boss?6:1);fy+=dy/d*(e.boss?6:1);}}
    let close=s.en.some(e=>Math.hypot(e.x-h.x,e.y-h.y)<110+(e.boss?150:0)); if(!close){let g=null,bd=1e9; for(const q of [...s.gem,...s.chests]){const d=Math.hypot(q.x-h.x,q.y-h.y); if(d<bd){bd=d;g=q;}} if(g){fx=g.x-h.x;fy=g.y-h.y;}}
    {const n0=Math.hypot(fx,fy)||1; fx/=n0; fy/=n0;} const W=s.world; let ax=0,ay=0; for(const q of [...W.pools.map(p=>({x:p.x,y:p.y,r:p.r+50,k:3})),...W.strikes.map(p=>({x:p.x,y:p.y,r:p.r+40,k:4})),...W.obs.map(p=>({x:p.x,y:p.y,r:p.r+30,k:1.2}))]){const dx=h.x-q.x,dy=h.y-q.y,d=Math.hypot(dx,dy)||1; if(d<q.r){ax+=dx/d*q.k*(1-d/q.r)*3;ay+=dy/d*q.k*(1-d/q.r)*3;}} const eg=1300-80; if(h.x>eg)ax-=2; if(h.x<-eg)ax+=2; if(h.y>eg)ay-=2; if(h.y<-eg)ay+=2; fx+=ax; fy+=ay;
    const n=Math.hypot(fx,fy)||1; __surv.joy.on=true; __surv.joy.ox=195; __surv.joy.oy=600; __surv.joy.x=195+fx/n*50; __surv.joy.y=600+fy/n*50; },30); });
  let r; for (let i=0;i<150;i++){ await p.waitForTimeout(1000); r = await p.evaluate(()=>{const s=__surv.state(); return s && {t:s.t|0,lv:s.lv,k:s.kills,hp:s.hero.hp|0,over:s.over,boss:s.boss?Math.round(s.boss.hp):null,w:s.weps,ps:s.pass,title:document.getElementById('overTitle').textContent, on:document.getElementById('over').classList.contains('on')}}); if (r.on) break; if(i===30) await p.screenshot({path:S+'f'+cap+'-'+i+'.png'}); }
  console.log('cap',cap, JSON.stringify(r), errs);
  await p.close(); }
  await b.close(); site.close();
})();
