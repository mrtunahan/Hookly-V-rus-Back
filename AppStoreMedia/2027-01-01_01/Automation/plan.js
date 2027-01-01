// What is made, for which slot. Every other script reads it here.
'use strict';
const fs = require('fs'), { execFileSync, spawnSync } = require('child_process');
const has = n => !spawnSync(n, ['-version'], { stdio:'ignore' }).error, magick = has('magick') ? ['magick'] : has('convert') ? ['convert'] : null;
const im = (...a) => { if (!magick) throw Error('ImageMagick yok'); if (a[0] === 'montage') return execFileSync(magick[0] === 'magick' ? 'magick' : 'montage', magick[0] === 'magick' ? a : a.slice(1), { encoding:'utf8' }); return execFileSync(magick[0], a, { encoding:'utf8', maxBuffer:1 << 28 }); };
// the sRGB mark of the PNG standard, right behind the head of the file
const mark = f => { const b = fs.readFileSync(f), c = Buffer.from([0, 0, 0, 1, 115, 82, 71, 66, 0, 0, 0, 0, 0]); c.writeUInt32BE(crc(c.subarray(4, 9)), 9); if (!b.subarray(0, 80).includes('sRGB')) fs.writeFileSync(f, Buffer.concat([b.subarray(0, 33), c, b.subarray(33)])); };
const crc = b => { let c = -1; for (const x of b){ c ^= x; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xEDB88320 : 0); } return ~c >>> 0; };
module.exports = { LANG:'tr',
  // the two Dynamic Island iPhones, each recorded at its own size
  GROUPS:[{ name:'iPhone-Dynamic-Island-buyuk', w:440, h:956, d:3 }, { name:'iPhone-Dynamic-Island-orta', w:402, h:874, d:3 }],
  POSTERS:[
    { screen:'sonuc', title:'Dünyayı kendi rengine boya', ground:'#ffd75e', drip:'#ffbd2b', ink:'#4a0d28' },
    { screen:'islem', title:'Rakip sürüleri yut, büyü', ground:'#a5f0d8', drip:'#4fd8ad', ink:'#4a0d28' },
    { screen:'guc', title:'Her mikrobun süper gücü var', ground:'#a9e2ff', drip:'#5cc6fb', ink:'#2b1360' },
    { screen:'evrim', title:'Her turda yeni evrimler seç', ground:'#ffc19b', drip:'#ff9560', ink:'#4a0d28' },
    { screen:'karanlik', title:'Karanlıkta fenerinle yolunu bul', ground:'#5b35b0', drip:'#3b1b85', ink:'#fffaf0', edge:'#fffaf0' },
    { screen:'atolye', title:'Atölyede yeni mikroplar üret', ground:'#ffc2dd', drip:'#ff8cbd', ink:'#4a0d28' } ],
  STILLS:{ header:[3840, 1646], 'search-results':[3840, 2560], universal:[5244, 2950] }, FILMS:{ header:[3840, 1646, '28M'], 'search-results':[1920, 1280, '14M'] },
  HEAD:'Header-and-Search-Results', SHOTS:'App-Previews-and-Screenshots', PREVIEW_RAW:'iPhone-Dynamic-Island-onizleme',
  // sRGB, eight bits, three channels and nothing else in the file
  tool:{ im, magick, opaque:(a, b) => { im(a, '-background', '#000', '-alpha', 'remove', '-alpha', 'off', '-colorspace', 'sRGB', '-type', 'TrueColor', '-depth', '8', '-strip', '-define', 'png:color-type=2', 'PNG24:' + b); mark(b); } } };
