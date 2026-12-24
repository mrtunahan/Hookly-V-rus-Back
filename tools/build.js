// Builds the page into www/ (what the Android and iOS apps ship) and play/ (the web version) from src/.
// Everything under src/ is copied as is, except notes and review pictures (*.md, folders named *-review).
'use strict';
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), src = path.join(root, 'src');
const skip = n => n.endsWith('.md') || n.endsWith('-review') || n.startsWith('.');
function copy(from, to){
  fs.mkdirSync(to, { recursive:true });
  for (const f of fs.readdirSync(from)){ if (skip(f)) continue; const a = path.join(from, f), b = path.join(to, f);
    if (fs.statSync(a).isDirectory()) copy(a, b); else fs.copyFileSync(a, b); }
}
function build(dir){
  fs.rmSync(dir, { recursive:true, force:true }); copy(src, dir);
  console.log('wrote', path.relative(root, dir) + '/', fs.readdirSync(path.join(dir, 'maps')).length, 'map pictures');
}
const out = process.argv[2] ? path.resolve(root, process.argv[2]) : null;
if (out) build(out); else { build(path.join(root, 'www')); build(path.join(root, 'play')); }
