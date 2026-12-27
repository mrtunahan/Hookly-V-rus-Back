// Germ Gang: patterns that lie on everything you paint. One drawing for all places: the dishes of the shop and the season (svg), the ground of the round (cizim.js, a picture that repeats) and the land at the end of a round (sonuc.js).
// Names and prices are in veri.js (DESENLER); 0 means no pattern, 1 is the first one.
'use strict';
const Desen = (() => {
const spin = (n, f) => Array.from({ length:n }, (_, i) => f(i * 6.28319 / n, i)), at = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
// what the patterns of the months are made of: a crystal of snow, a drop, a flower, a sun, a leaf, a sprout, a slice of melon, a rod-shaped germ, a small lamp
const SNOW = spin(6, a => `M0 0L${at(9, a)}M${at(5.6, a)}L${at(8.4, a + .42)}M${at(5.6, a)}L${at(8.4, a - .42)}`).join(''), DROP = 'M0-7.500C3-3 5-.5 5 2.600A5 5 0 0 1-5 2.600C-5-.5-3-3 0-7.500z', LEAF = 'M0 9C-7.500 4-6.500-5 0-10 6.500-5 7.500 4 0 9z', HEART = 'M0 5.500C-5 2-6.500-.5-6.500-2.700-6.500-4.900-4.900-6-3.300-6-1.900-6-.6-5.200 0-4 .6-5.200 1.900-6 3.300-6 4.900-6 6.500-4.900 6.500-2.700 6.500-.5 5 2 0 5.500z';
const STAR = 'M0-7.500l2 4.900 5.300.4-4 3.500 1.300 5.200L0 3.700l-4.600 2.800 1.300-5.200-4-3.500 5.300-.4z', ball = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
// one tile of each, repeated without end. parts: a path, how thick its line is (0: filled), and where it stands: x, y, size, turn
const TILE = [null,
  { w:26, h:26, turn:18, parts:[[ball(7, 7, 4.6), 0], [ball(20, 20, 4.6), 0]] },
  { w:44, h:40, turn:-10, parts:[[STAR, 0, 12, 11, 1, 0], [STAR, 0, 34, 29, .7, 20], [ball(32, 8, 1.9), 0], [ball(12, 31, 1.9), 0]] },
  { w:42, h:42, turn:0, parts:[[ball(12, 13, 7.5), 2.8], [ball(32, 31, 5), 2.8], [ball(31, 9, 2.6), 0], [ball(10, 34, 2), 0], ['M8 11a5 5 0 0 1 3-2.600', 2]] },
  { w:40, h:22, turn:-24, parts:[['M-1 6H0q10-6 20 0t20 0h1M-1 17H0q10 5 20 0t20 0h1', 5]] },
  { w:24, h:41.57, turn:0, parts:[['M12-1V6.930L0 13.860V27.710L12 34.640V42.600M12 6.930L24 13.860V27.710L12 34.640', 3.6]] },
  { w:44, h:44, turn:12, parts:[[SNOW, 2.4, 12, 12, 1, 0], [SNOW, 2.8, 34, 33, .72, 14], [ball(33, 9, 1.8), 0], [ball(10, 34, 1.8), 0]] },
  { w:56, h:34, turn:-14, parts:[['M-1 17H14l3-5 4 5h5l4-13 6 25 4-12h17', 3], [HEART, 0, 8, 5, .62, 0], [HEART, 0, 50, 28, .5, 0]] },
  { w:34, h:38, turn:10, parts:[['M9 17V9M9 10C9 5 5 3 1.500 3.500 1.500 8 5 10.500 9 10M9 8C9 4 12.500 1 16.500 1.500 16.500 6 13 8.500 9 8', 2.4], ['M26 36V28M26 29C26 24 22 22 18.500 22.500 18.500 27 22 29.500 26 29M26 27C26 23 29.500 20 33.500 20.500 33.500 25 30 27.500 26 27', 2.4]] },
  { w:36, h:40, turn:-16, parts:[[DROP, 0, 9, 11, 1, 0], [DROP, 0, 27, 31, .8, 0], [ball(27, 9, 1.8), 0], [ball(9, 30, 1.8), 0]] },
  { w:44, h:44, turn:8, parts:[...spin(6, a => [ball(0, 0, 3.7), 0, 12 + 6.6 * Math.cos(a), 12 + 6.6 * Math.sin(a), 1, 0]), ...spin(6, a => [ball(0, 0, 2.6), 0, 34 + 4.6 * Math.cos(a), 33 + 4.6 * Math.sin(a), 1, 0]), [ball(33, 10, 1.8), 0], [ball(11, 34, 1.8), 0]] },
  { w:46, h:46, turn:0, parts:[[ball(13, 13, 4.8), 0], [spin(8, a => `M${at(7.6, a)}L${at(11, a)}`).join(''), 2.6, 13, 13], [ball(36, 35, 3.4), 0], [spin(8, a => `M${at(5.6, a)}L${at(8.2, a)}`).join(''), 2.2, 36, 35, 1, 20]] },
  { w:44, h:36, turn:-12, parts:[['M-9-4H9A9 9 0 0 1-9-4z', 0, 12, 10, 1, 24], ['M-11.500-4A11.500 11.500 0 0 0 11.500-4', 2.2, 12, 10, 1, 24], ['M-9-4H9A9 9 0 0 1-9-4z', 0, 33, 27, .8, -30], ['M-11.500-4A11.500 11.500 0 0 0 11.500-4', 2.2, 33, 27, .8, -30], [ball(33, 7, 1.8), 0], [ball(11, 30, 1.8), 0]] },
  { w:28, h:24, turn:0, parts:[-12, 0, 12, 24].map(y => ['M-7 1L7 11 21 1 35 11', 3.6, 0, y]) },
  { w:40, h:44, turn:0, parts:[[LEAF, 0, 11, 12, .95, 28], ['M0 7V14', 2.4, 11, 12, .95, 28], [LEAF, 0, 30, 33, .72, -36], ['M0 7V14', 2.4, 30, 33, .72, -36], [ball(31, 10, 1.7), 0], [ball(9, 35, 1.7), 0]] },
  { w:46, h:40, turn:0, parts:[['M-5 0H5', 8, 12, 10, 1, 34], ['M-4 0H4', 6.4, 34, 29, 1, -28], [ball(34, 8, 2.4), 0], [ball(11, 31, 2.4), 0]] },
  { w:52, h:30, turn:-8, parts:[['M-1 4.500Q0 5 2 6 13 11 26 6T52 5L53 4.500', 2.4], ...[[8, 13], [21, 12.500], [34, 9.500], [46, 8.500]].map(([x, y], i) => [ball(0, 0, i % 2 ? 3.2 : 4), 0, x, y, 1, 0]), [ball(14, 25, 1.6), 0], [ball(40, 25, 1.6), 0]] }];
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
