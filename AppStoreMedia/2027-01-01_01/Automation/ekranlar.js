// The screens of the store: what is played, which moment is caught, and the headline above it. after: seconds into the round, when: what has to be true then (W the world, t the own side, m the own swarm).
'use strict';
module.exports = { ROUNDS:{
  sonuc:{ seed:26, spirit:0, map:0, after:107.9, when:'W.order()[0] === 0 && m.n > 200' },
  islem:{ seed:26, spirit:0, map:0, after:157.7, when:'W.clusters.some(e => e.o && e.n > 8 && Math.hypot(e.x - m.x, e.y - m.y) < radiusOf(m.n) + radiusOf(e.n) + 10)' },
  guc:{ seed:3, spirit:5, map:1, after:82, when:'t.ring && t.ring - W.time < .45', 402:{ after:103.3 } },
  evrim:{ seed:1, spirit:2, map:5, after:102, cards:true, 402:{ after:84 } },
  karanlik:{ seed:3, spirit:3, map:2, mod:'kara', after:82.6, 402:{ seed:2, after:172.5 } } } };
// A number is the width of a phone: a wider screen shows more of the world and some rounds go another way on it, so that phone has its own moment
// The App Preview: one round of the first germ on the first world, won by its player. Each piece starts at that second of the round and runs for so many pictures (30 a second); nothing is staged, the time between two pieces is cut out. cap: the line under it, from picture to picture
module.exports.PREVIEW = { w:443, h:960, d:2, y:700, round:{ seed:21, spirit:0, map:0 }, pieces:[
  { name:'1-sonuc', from:149.7, n:80, cap:['Dünyayı kendi rengine boya', 4, 76] },
  { name:'2-buyu', from:8.8, n:120, cap:['Işıkları topla, sürünü büyüt', 2, 44] },
  { name:'3-yut', from:129.4, n:78, cap:['Rakip sürüyü yut', 4, 74] },
  { name:'4-guc', from:159, n:78, cap:['Süper gücünü kullan', 4, 74] },
  { name:'5-bitis', from:178.7, n:244, cap:['En geniş renk kazanır', 46, 116] } ] };
// Pages of the app, the sample that lives in the recording browser only, and what is touched to get there
module.exports.PAGES = { atolye:{ sample:{ madde:[46, 31, 38, 22, 17] }, touch:['[data-s="atolye"]'], press:'#sayfa button.go', steps:66 } };
