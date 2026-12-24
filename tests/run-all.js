// Runs every tests/*.test.js one after another and fails if any of them fails or reports page errors.
const { spawnSync } = require('child_process'); const fs = require('fs'), path = require('path');
const only = process.argv.slice(2);
const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js') && (!only.length || only.some(o => f.includes(o)))).sort();
let failed = 0;
for (const f of files){
  const t0 = Date.now(), r = spawnSync(process.execPath, [path.join(__dirname, f)], { encoding:'utf8', timeout:15 * 60 * 1000 });
  const out = (r.stdout || '') + (r.stderr || '');
  const bad = r.status !== 0 || /errors(?:\s+\d+\s+\|)?\s+\[(?!\])/.test(out) || /\bissues [1-9]/.test(out) || /\bFAIL\b/.test(out) || /Error:/.test(r.stderr || '');
  console.log(`${bad ? '✗' : '✓'} ${f} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  if (bad){ failed++; console.log(out.split('\n').filter(l => /FAIL|errors|issues|Error|real findings|missing| (clipped|outside|small|noname|contrast|tiny): |hscroll/.test(l)).slice(0, 25).map(l => '    ' + l).join('\n')); }
}
console.log(failed ? `\n${failed} test başarısız` : `\n${files.length} testin hepsi geçti`); process.exit(failed ? 1 : 0);
