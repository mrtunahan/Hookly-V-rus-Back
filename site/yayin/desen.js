// Germ Gang: patterns that lie on everything you paint. One drawing for all places: the dishes of the shop and the season (svg), the ground of the round (cizim.js, a picture that repeats) and the land at the end of a round (sonuc.js).
// Names and prices are in veri.js (DESENLER); 0 means no pattern, 1 is the first one.
'use strict';
const Desen = (() => {
const STAR = 'M0-7.500l2 4.900 5.300.4-4 3.500 1.300 5.200L0 3.700l-4.600 2.800 1.300-5.200-4-3.500 5.300-.4z', ball = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
// one tile of each, repeated without end. parts: a path, how thick its line is (0: filled), and where it stands: x, y, size, turn
const TILE = [null,
  { w:26, h:26, turn:18, parts:[[ball(7, 7, 4.6), 0], [ball(20, 20, 4.6), 0]] },
  { w:44, h:40, turn:-10, parts:[[STAR, 0, 12, 11, 1, 0], [STAR, 0, 34, 29, .7, 20], [ball(32, 8, 1.9), 0], [ball(12, 31, 1.9), 0]] },
  { w:42, h:42, turn:0, parts:[[ball(12, 13, 7.5), 2.8], [ball(32, 31, 5), 2.8], [ball(31, 9, 2.6), 0], [ball(10, 34, 2), 0], ['M8 11a5 5 0 0 1 3-2.600', 2]] },
  { w:40, h:22, turn:-24, parts:[['M-1 6H0q10-6 20 0t20 0h1M-1 17H0q10 5 20 0t20 0h1', 5]] },
  { w:24, h:41.57, turn:0, parts:[['M12-1V6.930L0 13.860V27.710L12 34.640V42.600M12 6.930L24 13.860V27.710L12 34.640', 3.6]] }];
let no = 0;
// the tile as an svg pattern. col: the colour of the drawing
const pattern = (i, id, col, k = 1) => { const t = TILE[i]; return `<pattern id="${id}" width="${t.w}" height="${t.h}" patternUnits="userSpaceOnUse" patternTransform="rotate(${t.turn}) scale(${k})">${t.parts.map(([d, line, x = 0, y = 0, s = 1, a = 0]) => `<path d="${d}" transform="translate(${x} ${y}) rotate(${a}) scale(${s})" fill="${line ? 'none' : col}"${line ? ` stroke="${col}" stroke-width="${line}" stroke-linecap="round"` : ''}/>`).join('')}</pattern>`; };
// a drop of paint with the pattern on it, for a dish. look: a row of TONE
const swatch = (i, look) => { const c = TONE[look], id = 'ds' + ++no; return `<svg class="desen" viewBox="-34 -34 68 68" aria-hidden="true"><defs>${pattern(i, id, c[3])}</defs><path d="M-40-40H40V40H-40z" fill="${c[2]}"/><path d="M-40-40H40V40H-40z" fill="url(#${id})" opacity=".95"/></svg>`; };
// one tile, white on nothing, stretched to a square picture; its neighbours are drawn too, so that no seam shows
function tile(i, size){ const t = TILE[i], c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = size; g.scale(size / t.w, size / t.h); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = 'round';
  for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) for (const [d, line, x = 0, y = 0, s = 1, q = 0] of t.parts){ g.save(); g.translate(a * t.w + x, b * t.h + y); g.rotate(q * Math.PI / 180); g.scale(s, s); const p = new Path2D(d); if (line){ g.lineWidth = line; g.stroke(p); } else g.fill(p); g.restore(); } return c; }
// how the round turns and scales a place on the ground into the tile: cosine, sine, one over width and height. k: units of the world for one unit of the drawing
const lay = (i, k) => { const t = TILE[i], a = t.turn * Math.PI / 180; return [Math.cos(a), Math.sin(a), 1 / (t.w * k), 1 / (t.h * k)]; };
return { pattern, swatch, tile, lay, id:() => 'dk' + ++no }; })();
