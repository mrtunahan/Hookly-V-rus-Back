// Germ Gang: patterns that lie on everything you paint. One drawing for all places: the dishes of the shop and the season (svg), the ground of the round (cizim.js, a picture that repeats) and the land at the end of a round (sonuc.js). Each has a small figure too, which the swarm leaves behind (IZ).
// Names and prices are in veri.js (DESENLER); 0 means no pattern, 1 is the first one.
'use strict';
const Desen = (() => {
const spin = (n, f) => Array.from({ length:n }, (_, i) => f(i * 6.28319 / n, i)), at = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
// what the patterns of the months are made of: a crystal of snow, a drop, a flower, a sun, a leaf, a sprout, a slice of melon, a rod-shaped germ, a small lamp
const SNOW = spin(6, a => `M0 0L${at(9, a)}M${at(5.6, a)}L${at(8.4, a + .42)}M${at(5.6, a)}L${at(8.4, a - .42)}`).join(''), DROP = 'M0-7.500C3-3 5-.5 5 2.600A5 5 0 0 1-5 2.600C-5-.5-3-3 0-7.500z', LEAF = 'M0 9C-7.500 4-6.500-5 0-10 6.500-5 7.500 4 0 9z', HEART = 'M0 5.500C-5 2-6.500-.5-6.500-2.700-6.500-4.900-4.900-6-3.300-6-1.900-6-.6-5.200 0-4 .6-5.200 1.900-6 3.300-6 4.900-6 6.500-4.900 6.500-2.700 6.500-.5 5 2 0 5.500z';
const STAR = 'M0-7.500l2 4.900 5.300.4-4 3.500 1.300 5.200L0 3.700l-4.600 2.800 1.300-5.200-4-3.500 5.300-.4z', ball = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
// one tile of each, repeated without end. parts: a path, how thick its line is (0: filled), and where it stands: x, y, size, turn; the last one says what it is: 0 the drawing, 1 cut out of it, 2 light on it, for the dishes only (the ground has a light of its own)
const DOTS = [[13, 14, 8.6], [40, 37, 6], [38, 9, 3.4], [12, 40, 3.8], [26, 27, 2.2]], EYE = 'M0-.9C.55-.9.75-.45.75 0S.55.9 0 .9-.75.45-.75 0-.55-.9 0-.9z', germ = (x, y, k, t) => [[ball(0, 0, k), 0, x, y], [spin(9, a => `M0 0L${at(k * 1.42, a + t)}`).join(''), k * .2, x, y], ...spin(9, a => [ball(0, 0, k * .24), 0, x + k * 1.42 * Math.cos(a + t), y + k * 1.42 * Math.sin(a + t)]), [EYE, 0, x - k * .34, y - k * .08, k * .22, 0, 1], [EYE, 0, x + k * .34, y - k * .08, k * .22, 0, 1], [`M${-k * .3} ${k * .32}Q0 ${k * .64} ${k * .3} ${k * .32}`, k * .16, x, y, 1, 0, 1]];
const TILE = [null,
  { w:54, h:54, turn:18, parts:DOTS.flatMap(([x, y, k]) => [[ball(0, 0, k), 0, x, y], ...(k > 3.5 ? [['M-.62-.2A.65.65 0 0 1-.1-.64', .26, x, y, k, -10, 2]] : [])]) },
  { w:44, h:40, turn:-10, parts:[[STAR, 0, 12, 11, 1, 0], [STAR, 0, 34, 29, .7, 20], [ball(32, 8, 1.9), 0], [ball(12, 31, 1.9), 0]] },
  { w:42, h:42, turn:0, parts:[[ball(12, 13, 7.5), 2.8], [ball(32, 31, 5), 2.8], [ball(31, 9, 2.6), 0], [ball(10, 34, 2), 0], ['M8 11a5 5 0 0 1 3-2.600', 2]] },
  { w:40, h:22, turn:-24, parts:[['M-1 6H0q10-6 20 0t20 0h1M-1 17H0q10 5 20 0t20 0h1', 5]] },
  { w:24, h:41.57, turn:0, parts:[['M12-1V6.930L0 13.860V27.710L12 34.640V42.600M12 6.930L24 13.860V27.710L12 34.640', 3.6]] },
  { w:44, h:44, turn:12, parts:[[SNOW, 1.5, 12, 12, 1.12, 0], [SNOW, 1.8, 34, 33, .84, 14], [ball(33, 9, 1.8), 0], [ball(10, 34, 1.8), 0]] },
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
const LIVE = [[12, 12, 8.6], [39, 38, 8.6], [38, 11, 5.4], [12, 39, 5.4]]; TILE[101] = { w:52, h:52, turn:18, parts:LIVE.flatMap(([x, y, k]) => [[ball(0, 0, k * .74), 0, x, y], [ball(0, 0, k), k * .13, x, y]]) }; TILE[102] = { w:62, h:62, turn:10, parts:[...germ(16, 16, 8.4, .2), ...germ(46, 45, 6, .55)] }; // the other two kinds of the first pattern (BENEK)
// what the swarm leaves behind: the same kind of parts in a box from -12 to 12. gap: how far apart, big: from and to which size, wide: how far to the sides (of the swarm's radius), last: seconds, turn: how much each is turned (9: along the way), grow: rings on water, that only widen and have no dark line
const IZ = [null,
  { gap:26, big:[24, 52], wide:.75, last:[1.8, 2.8], turn:0, parts:[[ball(0, 0, 9.4), 0], ['M-6-1.500A6.200 6.200 0 0 1-1.500-6', 2.4, 0, 0, 1, 0, 2]] },
  { gap:34, big:[30, 58], wide:.7, last:[1.6, 2.6], turn:.8, parts:[[STAR, 0, 0, .6, 1.3]] },
  { gap:32, big:[26, 56], wide:.75, last:[1.8, 2.8], turn:0, parts:[[ball(0, 0, 8), 3], ['M-4.600-.5A4.700 4.700 0 0 1-.5-4.600', 1.8, 0, 0, 1, 0, 2]] },
  { gap:40, big:[58, 70], wide:.5, last:[1.8, 2.4], turn:9, parts:[['M-9 2.500q4.500-8 9-2.500t9-2.500', 5]] },
  { gap:52, big:[50, 60], wide:.5, last:[2, 2.6], turn:.3, parts:[['M0-8.800L7.600-4.400V4.400L0 8.800-7.600 4.400V-4.400z', 3.4]] },
  { gap:46, big:[46, 72], wide:.7, last:[1.8, 2.8], turn:.6, parts:[[SNOW, 1.7, 0, 0, 1.12]] },
  { gap:40, big:[32, 58], wide:.65, last:[1.7, 2.6], turn:.35, parts:[[HEART, 0, 0, .6, 1.4]] },
  { gap:44, big:[46, 62], wide:.6, last:[2, 2.8], turn:.25, parts:[['M.5 9.500V.5M.5 1.500C.5-5-4-7.500-8.600-7-8.600-1-4.500 1.800.5 1.500M.5-1C.5-6 4.200-9.600 8.800-9 8.800-3.500 5-.4.5-1', 2.8], ['M.5 1.500C.5-5-4-7.500-8.600-7-8.600-1-4.500 1.800.5 1.500zM.5-1C.5-6 4.200-9.600 8.800-9 8.800-3.500 5-.4.5-1z', 0]] },
  { gap:32, big:[30, 54], wide:.75, last:[1.6, 2.4], turn:.2, parts:[[DROP, 0, 0, .4, 1.25]] },
  { gap:46, big:[42, 64], wide:.65, last:[2, 2.8], turn:3, parts:[...spin(6, a => [ball(0, 0, 3.7), 0, 6 * Math.cos(a), 6 * Math.sin(a)]), [ball(0, 0, 3.2), 0], [ball(0, 0, 2.5), 0, 0, 0, 1, 0, 1]] },
  { gap:46, big:[42, 62], wide:.65, last:[1.8, 2.6], turn:3, parts:[[ball(0, 0, 4.8), 0], [spin(8, a => `M${at(7.4, a)}L${at(9.8, a)}`).join(''), 2.7]] },
  { gap:46, big:[48, 64], wide:.6, last:[1.9, 2.7], turn:.6, parts:[['M-8.200-4.500H8.200A8.200 8.200 0 0 1-8.200-4.500z', 0], ['M-10.200-4.500A10.200 10.200 0 0 0 10.200-4.500', 2], ...[-3.600, 0, 3.600].map((x, i) => [EYE, 0, x, i % 2 ? 0 : -2, 1.1, 0, 1])] },
  { gap:42, big:[56, 68], wide:.5, last:[1.8, 2.4], turn:9, parts:[['M-8.600 3L-3-3.500 3 3.500 8.600-3', 3.8]] },
  { gap:38, big:[36, 58], wide:.7, last:[1.9, 2.8], turn:3, parts:[[LEAF, 0, 0, 0, 1], ['M0-5V5M0 0L2.700-2.600M0 2.500L-2.700-.1', 1.2, 0, 0, 1, 0, 1]] },
  { gap:44, big:[46, 62], wide:.6, last:[1.9, 2.7], turn:.7, parts:[['M-5 0H5', 10], [EYE, 0, -2.600, -.6, 1.4, 0, 1], [EYE, 0, 2.600, -.6, 1.4, 0, 1], ['M-1.400 2Q0 3.300 1.400 2', 1, 0, 0, 1, 0, 1]] },
  { gap:42, big:[36, 58], wide:.65, last:[1.7, 2.5], turn:.3, parts:[[ball(0, 1.6, 6.4), 0], ['M-2.200-7.600H2.200', 3], ['M-3.800 1A4 4 0 0 1-.4-2.200', 1.9, 0, 0, 1, 0, 2]] }];
IZ[101] = { gap:58, big:[70, 92], wide:0, last:[1.4, 1.7], turn:0, grow:1, parts:[[ball(0, 0, 9.6), 1], [ball(0, 0, 6.4), .7]] }; IZ[102] = { gap:46, big:[54, 66], wide:.55, last:[2.2, 2.9], turn:.4, parts:germ(0, 0, 6.6, .35) };
let no = 0;
// the tile as an svg pattern. look: a row of TONE
const line_ = ([d, line, x = 0, y = 0, k = 1, a = 0], col, more = 0) => `<path d="${d}" transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="${line ? 'none' : col}"${line || more ? ` stroke="${col}" stroke-width="${line + more / k}" stroke-linecap="round" stroke-linejoin="round"` : ''}/>`, role = p => p[6] | 0;
const pattern = (i, id, look, k = 1) => { const t = TILE[i], c = TONE[look], col = [c[3], c[2], '#fff']; return `<pattern id="${id}" width="${t.w}" height="${t.h}" patternUnits="userSpaceOnUse" patternTransform="rotate(${t.turn}) scale(${k})">${t.parts.map(p => line_(p, col[role(p)])).join('')}</pattern>`; };
// a drop of paint with the pattern on it, for a dish
const swatch = (i, look) => { const id = 'ds' + ++no; return `<svg class="desen" viewBox="-34 -34 68 68" aria-hidden="true"><defs>${pattern(i, id, look, Math.min(1, 40 / TILE[i].w))}</defs><path d="M-40-40H40V40H-40z" fill="${TONE[look][2]}"/><path d="M-40-40H40V40H-40z" fill="url(#${id})" opacity=".95"/></svg>`; };
// the figure the swarm leaves behind, as svg around 0,0: a dark line around it, then the light drawing
const figure = (i, look) => { const { parts, grow } = IZ[i], c = TONE[look], col = [c[3], c[0], '#fff']; return (grow ? '' : parts.filter(p => !role(p)).map(p => line_(p, c[0], 3.2)).join('')) + parts.map(p => line_(p, grow ? c[1] : col[role(p)])).join(''); };
function draw(g, [d, line, x = 0, y = 0, k = 1, a = 0], more = 0){ g.save(); g.translate(x, y); g.rotate(a * Math.PI / 180); g.scale(k, k); const p = new Path2D(d); if (line || more){ g.lineWidth = line + more / k; g.stroke(p); } if (!line) g.fill(p); g.restore(); }
const board = (w, h) => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = w; c.height = h; g.lineCap = g.lineJoin = 'round'; return [c, g]; }, ink = (g, col) => { g.fillStyle = g.strokeStyle = col; };
// the same figure as a picture for the round, with a soft shadow. The light comes from the upper left
function trail(i, look){ const { parts, grow } = IZ[i], c = TONE[look], [q, g] = board(160, 160); g.setTransform(5.7, 0, 0, 5.7, 80, 78); if (grow){ ink(g, '#fff'); for (const p of parts) draw(g, p); return q; } const all = parts.filter(p => !role(p)); g.save(); g.translate(.5, .9); g.globalAlpha = .3; ink(g, c[0]); const [m, h] = board(160, 160); h.setTransform(5.7, 0, 0, 5.7, 80, 78); ink(h, c[0]); for (const p of all) draw(h, p, 3); g.setTransform(1, 0, 0, 1, 3, 6); g.drawImage(m, 0, 0); g.restore(); g.drawImage(m, -80 / 5.7, -78 / 5.7, 160 / 5.7, 160 / 5.7);
  const [n, f] = board(160, 160), l = f.createLinearGradient(-7, -9, 6, 10); l.addColorStop(0, '#fff'); l.addColorStop(.38, c[3]); l.addColorStop(1, c[2]); f.setTransform(5.7, 0, 0, 5.7, 80, 78); ink(f, c[3]); for (const p of all) draw(f, p); f.globalCompositeOperation = 'source-atop'; f.fillStyle = l; f.fillRect(-14, -14, 28, 28); for (const p of parts) if (role(p)){ ink(f, role(p) === 1 ? c[0] : '#fff'); draw(f, p); } g.drawImage(n, -80 / 5.7, -78 / 5.7, 160 / 5.7, 160 / 5.7); return q; }
// one tile, white on nothing, stretched to a square picture; its neighbours are drawn too, so that no seam shows. hills: for the dots that live in the round, higher towards their middle, so that the ground can cut them off at any size
function tile(i, size, hills){ const t = TILE[i], [c, g] = board(size, size); g.scale(size / t.w, size / t.h); if (hills && how(i)[0] === 2){ for (const [x, y, k] of LIVE){ const l = g.createRadialGradient(x, y, 0, x, y, k * 1.35); l.addColorStop(0, '#fff'); l.addColorStop(1, '#fff0'); g.fillStyle = l; g.fillRect(0, 0, t.w, t.h); } return c; } ink(g, '#fff'); for (const cut of [0, 1]){ g.globalCompositeOperation = cut ? 'destination-out' : 'source-over'; for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) for (const p of t.parts) if (role(p) === cut){ g.save(); g.translate(a * t.w, b * t.h); draw(g, p); g.restore(); } } return c; }
// how the round turns and scales a place on the ground into the tile: cosine, sine, one over width and height. k: units of the world for one unit of the drawing
const lay = (i, k) => { const t = TILE[i], a = t.turn * Math.PI / 180; return [Math.cos(a), Math.sin(a), 1 / (t.w * k), 1 / (t.h * k)]; };
// how the ground wears it (cizim.js): 1 raised drops, 2 dots that live, 3 clear figures with a dark line around them; and how strongly
const HOW = { 1:[1, 1], 101:[2, 1], 4:[3, .5], 13:[3, .55], 5:[3, .65], 7:[3, .62] }, how = i => HOW[i] || [3, .8];
return { pattern, swatch, figure, trail, tile, lay, how, trace:i => IZ[i], id:() => 'dk' + ++no }; })();
