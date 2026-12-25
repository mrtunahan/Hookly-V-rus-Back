// Editable drawing source for the approved illustrations. Only used on demand.
// It shares the separated WebPs and the type system with the layer inspector.
let heroes, maps, evos, characters, powers, areas
const ink = '#003c43',
  deep = '#002c35',
  red = '#f43633',
  gold = '#ffd43d',
  milk = '#fff5df',
  white = '#fffdf1',
  cyan = '#00beba',
  teal = '#036066',
  PI = Math.PI,
  TAU = PI * 2
export async function illustrator() {
  const design = await (await fetch(new URL('./tasarim.json', import.meta.url))).json()
  characters = design.heroes.map((h) => h.pic)
  areas = design.maps.map((m) => m.id)
  powers = design.evolutions.map((e) => e.id)
  heroes = design.heroes.map((h) => [
    h.name,
    h.power,
    h.effect,
    h.trait,
    h.base,
    h.highlight,
    h.shade,
    h.symbol,
  ])
  maps = design.maps.map((m) => [m.name, m.mechanic, m.rule, m.monument, m.symbol, m.tint])
  evos = design.evolutions.map((e) => [e.name, e.description, e.max, characters.indexOf(e.tint)])
  await init()
  const renderers = new Map([
    ['ana-menu', menu],
    ['zafer', () => result(0)],
    ['yenilgi', () => result(1)],
    ['oyun-deniz', () => hud(0)],
    ['oyun-cayir', () => hud(1)],
  ])
  characters.forEach((name, i) => renderers.set('karakter-' + name, () => charScreen(i)))
  areas.forEach((name, i) => renderers.set('harita-' + name, () => mapScreen(i)))
  for (let i = 0; i < 4; i++) renderers.set('evrim-' + (i + 1), () => evolution(i))
  for (let i = 0; i < 2; i++) renderers.set('rehber-' + (i + 1), () => how(i))
  return {
    draw(id) {
      if (!renderers.has(id)) throw Error(id)
      issues.length = 0
      setup()
      renderers.get(id)()
      grain()
      if (issues.length) console.warn(issues)
      return stage
    },
    card(id) {
      const index = powers.indexOf(id)
      if (index < 0) throw Error(id)
      return oneCard(index)
    },
  }
}
const H = 780,
  W = 360,
  sprites = {},
  backgrounds = {},
  issues = []
let c, stage, R
function rng(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
function canvas(w, h) {
  let d = document.createElement('canvas')
  d.width = w
  d.height = h
  return d
}
function setup(w = W, h = H, scale = 3) {
  stage = canvas(w * scale, h * scale)
  c = stage.getContext('2d')
  c.scale(scale, scale)
  c.imageSmoothingQuality = 'high'
  c.lineJoin = 'round'
  c.lineCap = 'round'
  R = rng(980)
}
async function init() {
  for (const w of [500, 550, 600, 650, 700])
    await document.fonts.load(w + ' 26px "Germ Sticker"', 'ŞşığÇİöüHello123')
  await document.fonts.ready
  const load = async (name, asCanvas = false) => {
    let img = new Image()
    img.src = new URL('./parca/' + name + '.webp', import.meta.url)
    await img.decode()
    if (!asCanvas) return img
    let crop = canvas(img.width, img.height)
    crop.getContext('2d').drawImage(img, 0, 0)
    return crop
  }
  const group = (name, keys, convert = true) =>
    Promise.all(keys.map((key) => load(name + '/' + key, convert)))
  ;[
    sprites.leaders,
    sprites.perks,
    sprites.extras,
    backgrounds.reef,
    backgrounds.meadow,
    backgrounds.land,
  ] = await Promise.all([
    group('lider', characters),
    group('evrim', powers),
    group('marka', ['logo', 'zafer', 'yenilgi']),
    load('arena/deniz'),
    load('arena/cayir'),
    group('panorama', areas, false),
  ])
  const g = canvas(260, 260),
    q = g.getContext('2d'),
    pix = q.createImageData(260, 260),
    rand = rng(22)
  for (let i = 0; i < pix.data.length; i += 4) {
    const u = rand()
    pix.data[i] = pix.data[i + 1] = pix.data[i + 2] = u < 0.5 ? 14 : 247
    pix.data[i + 3] = Math.round(Math.abs(u - 0.5) * 31)
  }
  q.putImageData(pix, 0, 0)
  backgrounds.texture = g
}
function scope(fn) {
  c.save()
  fn()
  c.restore()
}
function at(x, y, a, fn) {
  scope(() => {
    c.translate(x, y)
    c.rotate(a)
    fn()
  })
}
function grad(x, y, x1, y1, ...colors) {
  let g = c.createLinearGradient(x, y, x1, y1)
  colors.forEach((color, j) => g.addColorStop(j / (colors.length - 1), color))
  return g
}
function radial(x, y, r, ...colors) {
  let g = c.createRadialGradient(x, y, 0, x, y, r)
  colors.forEach((color, j) => g.addColorStop(j / (colors.length - 1), color))
  return g
}
function paint(p, fill, outline, lw = 1) {
  if (fill) {
    c.fillStyle = fill
    c.fill(p)
  }
  if (outline) {
    c.lineWidth = lw
    c.strokeStyle = outline
    c.stroke(p)
  }
  return p
}
function path(d, f, o, w) {
  return paint(new Path2D(d), f, o, w)
}
function rect(x, y, w, h, r, f, o, l) {
  const p = new Path2D()
  p.roundRect(x, y, w, h, r)
  return paint(p, f, o, l)
}
function oval(x, y, w, h, f, o, l) {
  const p = new Path2D()
  p.ellipse(x, y, w, h, 0, 0, TAU)
  return paint(p, f, o, l)
}
function dot(x, y, r, f, o, l) {
  return oval(x, y, r, r, f, o, l)
}
function stroke(x, y, ex, ey, col, w) {
  let p = new Path2D()
  p.moveTo(x, y)
  p.lineTo(ex, ey)
  paint(p, null, col, w)
}
function clip(p, fn) {
  scope(() => {
    c.clip(p)
    fn()
  })
}
function alpha(a, fn) {
  scope(() => {
    c.globalAlpha *= a
    fn()
  })
}
function grain(x = 0, y = 0, w = 360, h = 780, a = 0.68) {
  alpha(a, () => {
    c.fillStyle = c.createPattern(backgrounds.texture, 'repeat')
    c.fillRect(x, y, w, h)
  })
}
function font(size, weight = 700) {
  c.font = weight + ' ' + size + 'px "Germ Sticker"'
}
function text(s, x, y, size, col = ink, align = 'center', max = 355, wt = 700, outline = null, lw = 0) {
  s = String(s)
  font(size, wt)
  const d = c.measureText(s)
  if (d.width > max * 1.055) issues.push([s, d.width.toFixed(2), max])
  c.textAlign = align
  c.textBaseline = 'alphabetic'
  const base = y + (d.fontBoundingBoxAscent - d.fontBoundingBoxDescent) * 0.5 - 0.6
  if (outline) {
    c.lineWidth = lw
    c.strokeStyle = outline
    c.strokeText(s, x, base, max)
  }
  c.fillStyle = col
  c.fillText(s, x, base, max)
}
function para(s, x, y, w, size = 15, col = ink, align = 'center', maxLines = 2, wt = 550, ln = 1.14) {
  let z = size,
    lines
  for (;;) {
    font(z, wt)
    lines = ['']
    for (let word of s.split(' ')) {
      let last = lines.length - 1
      let test = (lines[last] + ' ' + word).trim()
      if (c.measureText(test).width > w) lines.push(word)
      else lines[last] = test
    }
    if (lines.length <= maxLines || z < 12) break
    z -= 0.2
  }
  if (z < 13) issues.push([s, 'small', z.toFixed(1)])
  lines.forEach((l, j) => text(l, x, y + (j - (lines.length - 1) / 2) * z * ln, z, col, align, w, wt))
}
function title(s, x, y, z, max = 320, color = ink, outline = milk) {
  text(s, x, y + 3.5, z, '#bc8d59', 'center', max, 700, '#ae7d4f', 6)
  text(s, x, y, z, color, 'center', max, 700, outline, 6)
}
function contain(img, x, y, w, h = w, offset = 0, angle = 0) {
  let scale = Math.min(w / img.width, h / img.height),
    dw = img.width * scale,
    dh = img.height * scale
  at(x, y, angle, () => {
    if (offset) {
      c.shadowColor = '#002e3966'
      c.shadowOffsetY = offset * 3
      c.shadowBlur = offset * 1.6
    }
    c.drawImage(img, -dw / 2, -dh / 2, dw, dh)
  })
}
function hero(k, x, y, w, h = w, offset = 1, angle = 0) {
  contain(sprites.leaders[k], x, y, w, h, offset, angle)
}
function perk(k, x, y, w, h = w, offset = 1, angle = 0) {
  contain(sprites.perks[k], x, y, w, h, offset, angle)
}
function scenery(id, x, y, w, h, focus = 0.52) {
  const strip = backgrounds.land[id],
    sw = strip.width,
    sh = strip.height
  let f = Math.max(w / sw, h / sh),
    dw = w / f,
    dh = h / f
  c.drawImage(strip, (sw - dw) * focus, (sh - dh) * 0.5, dw, dh, x, y, w, h)
}
function half(x, y, r, col, d = 6) {
  for (let i = -r; i <= r; i += d)
    for (let j = -r; j <= r; j += d) {
      let X = i + ((Math.round(j / d) % 2) * d) / 2,
        q = Math.hypot(X, j) / r
      if (q < 0.94) dot(x + X, y + j, 1.95 * (1 - q * q), col)
    }
}
function star(x, y, r, f = gold, o = null, l = 1, k = 4, s = 0.39, theta = 0) {
  let p = new Path2D()
  for (let i = 0; i < k * 2; i++) {
    const a = (i * PI) / k - PI / 2 + theta,
      r0 = i % 2 ? r * s : r
    p.lineTo(x + r0 * Math.cos(a), y + r0 * Math.sin(a))
  }
  p.closePath()
  paint(p, f, o, l)
}
function marks(x, y, side, color = ink, scale = 1) {
  at(x, y, 0, () => {
    c.scale(side * scale, scale)
    for (let k = -1; k <= 1; k++)
      at(0, k * 6, k * 0.5, () => path('M 0 0 Q 13 -4.6 13 0 Q 13 4.3 0 0', color))
  })
}
function icon(k, x, y, size, color = milk) {
  at(x, y, 0, () => {
    c.scale(size / 24, size / 24)
    const L = (d, l = 2.7) => path(d, null, color, l),
      F = (d) => path(d, color)
    switch (k) {
      case 'left':
        L('M4 -8L-4 0l8 8', 4)
        break
      case 'right':
        L('M-4 -8L4 0l-8 8', 4)
        break
      case 'back':
        L('M-1 -8L-10 0l9 8M-9 0H10', 3.5)
        break
      case 'close':
        L('M-7 -7L7 7M-7 7L7 -7', 4)
        break
      case 'check':
        L('M-8 0l5 5L8 -6', 4)
        break
      case 'gear':
        for (let i = 0; i < 8; i++) at(0, 0, (i * TAU) / 8, () => rect(-2.1, -11.4, 4.2, 5, 1.1, color))
        dot(0, 0, 6.6, null, color, 4)
        break
      case 'sound':
        F('M-10 -4H-6L0 -10Q2 -11 2 -9V9Q2 11 0 10L-6 4H-10Q-12 4 -12 2V-2Q-12 -4 -10 -4')
        L('M5 -4Q9 0 5 4M8 -8Q16 0 8 8', 2.2)
        break
      case 'home':
        F('M-11 -1L-1 -10Q0 -11 1 -10L11 -1Q13 1 9 1V8Q9 10 7 10H3V3H-3V10H-7Q-9 10 -9 8V1Q-13 1 -11 -1Z')
        break
      case 'redo':
        L('M8 -4A9 9 0 1 0 9 3', 3.4)
        F('M10 -11L10 -1L0 -2Z')
        break
      case 'play':
        F('M-7 -9Q-7 -12 -4 -10L10 -2Q13 0 10 2L-4 10Q-7 12 -7 9Z')
        break
      case 'bolt':
        F('M-1 -11H8L2 -2H9L-5 12L-2 2H-9Z')
        break
      case 'wave':
        for (let j = -1; j <= 1; j++) at(0, j * 6, 0, () => L('M-10 0Q-7 -4 0 0Q6 4 10 0', 2.9))
        break
      case 'sun':
        dot(0, 0, 6, color)
        for (let j = 0; j < 8; j++) at(0, 0, (j * TAU) / 8, () => L('M0 -8.4V-10.5', 2.4))
        break
      case 'wind':
        L('M-8 -4H1Q7 -4 5 -9Q3 -12 1 -9M-11 1H6Q12 1 10 -4M-7 6H0Q6 6 4 10Q3 12 1 10', 2.1)
        break
      case 'crystal':
        L('M-9 -2L-4 -9H4L9 -2L0 10ZM-8 -2H8M0 -9L-3 -2L0 10L3 -2Z', 2.2)
        break
      case 'ghost':
        L('M-9 9V-1A9 9 0 0 1 9 -1V9L4 6L0 9L-4 6Z', 2.2)
        dot(-3, -1, 1.6, color)
        dot(3, -1, 1.6, color)
        break
      case 'bulb':
        L('M-4 5C-4 1 -8 1 -8 -3A8 8 0 1 1 8 -3C8 1 4 1 4 5ZM-3 9H3', 2.8)
        break
      case 'magnet':
        L('M-7 -8V2A7 7 0 0 0 7 2V-8', 4.5)
        break
      case 'orbit':
        at(0, 0, -0.45, () => {
          oval(0, 0, 11, 5, null, color, 2.2)
          dot(0, 0, 3.4, color)
          dot(8, -4, 2.3, color)
        })
        break
      case 'split':
        L('M0 10V3Q0 -1 -7 -7M0 3Q0 -1 7 -7', 3.7)
        F('M-11 -11L-1 -9L-10 -1ZM11 -11L1 -9L10 -1Z')
        break
      case 'time':
        dot(0, 1, 8.6, null, color, 2.7)
        L('M0 -4V1L4 3M-3 -11H3', 2.3)
        break
      case 'cup':
        F('M-7 -10H7Q7 2 1.5 4V7H5V10H-5V7H-1.5V4Q-7 2 -7 -10')
        L('M-6 -7H-10Q-10 0 -4 0M6 -7H10Q10 0 4 0', 2.2)
        break
      case 'pin':
        F('M-7 -3A7 7 0 1 1 7 -3Q6 3 0 10Q-6 3 -7 -3')
        dot(0, -3, 3, ink)
        break
      case 'info':
        dot(0, 0, 10, null, color, 2.2)
        text('?', 0, -1, 18, color)
        break
      case 'plus':
        L('M-7 0H7M0 -7V7', 3.5)
        break
      case 'drop':
        F('M0 -11Q8 -2 8 3A8 8 0 0 1 -8 3Q-8 -2 0 -11')
        break
      case 'infinite':
        L('M0 0C10 -17 16 12 4 4L-4 -4C-16 -12 -10 17 0 0Z', 3)
        break
      case 'monument':
        F('M-5 -7L0 -11L5 -7L7 6H-7ZM-9 7H9V10H-9Z')
        star(0, -1, 3, ink)
        break
      case 'tap':
        L('M-4 8L-10 0Q-10 -4 -7 -2L-4 1V-9Q-2 -13 0 -9V-3Q5 -3 8 0Q10 6 6 9L-2 10Z', 2.1)
        break
    }
  })
}
function roundButton(x, y, kind, d = 40, col = ink) {
  dot(x, y + 2.1, d / 2 + 1, '#002e3c70')
  dot(x, y, d / 2, col, milk, 2.6)
  dot(x, y, d / 2 - 3, null, col === ink ? '#ffffff18' : '#ffffff38', 1.2)
  icon(kind, x, y, d * 0.52)
}
function doodle(x, y, r, col, idx = 0) {
  at(x, y, idx ? -0.7 : 0.55, () => {
    let w = r * 0.7
    if (!idx) {
      oval(0, 0, r, w, null, col, 1.4)
      for (let j = 0; j < 10; j++) {
        let a = (j * TAU) / 10
        stroke(r * Math.cos(a), w * Math.sin(a), (r + 3) * Math.cos(a), (w + 3) * Math.sin(a), col, 1.5)
      }
      dot(-r / 3, 1, 1.4, col)
      dot(r / 3, -1, 1, col)
    } else {
      for (let t = -1; t < 2; t += 2)
        path('M-13 ' + -5 * t + ' C-3 ' + -5 * t + ' 2 ' + 5 * t + ' 13 ' + 5 * t, null, col, 1.8)
      for (let i = -12; i < 13; i += 4) stroke(i, -0.4 * i, i, 0.4 * i, col, 1.3)
    }
  })
}
function base() {
  rect(0, 0, W, H, 0, grad(0, 0, 340, 780, '#00333b', '#026168', '#003b40'))
  for (let i = 0; i < 110; i++) doodle(R() * 360, R() * 780, 5 + R() * 7, '#19acaf77', i % 2)
  let p = path(
    'M14 75 Q13 40 43 34 C93 26 102 40 169 32 Q248 21 315 36 Q354 43 349 92 C345 168 359 242 349 341 C340 412 360 544 349 632 Q355 717 335 737 C306 763 244 740 178 751 C115 758 86 737 44 745 Q7 740 12 702 C20 587 0 528 12 446 Q17 343 10 292 Q4 219 12 182 Q17 117 14 75Z',
    milk,
    deep,
    3,
  )
  clip(p, () => {
    half(26, 33, 63, '#00a9ab99', 5)
    half(347, 124, 44, '#f64b397f', 5)
    half(40, 737, 62, '#00a9ab91', 5)
    half(345, 705, 55, '#ef4c3979', 5)
  })
}
function header(label, subtitle = null, which = 'close', z = 30) {
  roundButton(321, 63, which, 39, red)
  title(label, 158, 64, z, 246)
  if (subtitle) text(subtitle, 180, 103, 15, ink, 'center', 306, 650)
}
function cta(label, y = 694, w = 258, h = 64, ico = null, z = 31) {
  let x = 180 - w / 2,
    Y = y - h / 2
  marks(x - 7, y, -1, ink, 0.86)
  marks(x + w + 7, y, 1, ink, 0.86)
  rect(x - 2, Y + 2, w + 4, h + 4, h / 2 + 2, '#bfa36e')
  rect(x, Y, w, h, h / 2, '#ad1925', ink, 3.6)
  rect(
    x + 2.2,
    Y + 2.1,
    w - 4.4,
    h - 10,
    (h - 10) / 2,
    grad(x, Y, x, Y + h, '#ff6451', '#f92d27', '#e3222a'),
  )
  rect(x + 5, Y + 4, w - 10, h - 14, (h - 14) / 2, null, '#ffab8570', 1.2)
  at(x + 16, Y + 15, -0.78, () => oval(0, 0, 8, 2.8, '#fff6d9'))
  at(x + w - 15, Y + h - 21, -0.78, () => oval(0, 0, 5.8, 2.3, '#ff9980'))
  font(z)
  const gap = ico ? z * 1.1 : 0,
    tw = Math.min(w - 46 - gap, c.measureText(label).width)
  if (ico) icon(ico, 180 - (tw + gap) / 2 + z * 0.39, y - 3, z * 0.87)
  text(label, 180 + gap / 2, y - 0.5, z, '#a71c1d', 'center', w - 46 - gap, 700, '#a71c1d', 1)
  text(label, 180 + gap / 2, y - 3, z, milk, 'center', w - 46 - gap, 700, milk, 0.65)
}
function secondary(s, y, k) {
  font(16, 650)
  const w = c.measureText(s).width
  icon(k, 180 - w / 2 - 5, y, 17, ink)
  text(s, 192, y, 16, ink, 'center', 250, 650)
  stroke(192 - w / 2, y + 11, 192 + w / 2, y + 11, ink, 1.3)
}
function tick(x, y, r = 11) {
  dot(x, y, r, '#109335', milk, 2)
  icon('check', x, y, r * 1.35)
}
function small(s, y) {
  let width = 0
  font(14, 650)
  width = c.measureText(s).width
  text(s, 180, y, 14, ink, 'center', 270, 650)
  icon('wave', 180 - width / 2 - 20, y, 18, '#009ea3')
  icon('wave', 180 + width / 2 + 20, y, 18, '#009ea3')
}
function mapStrip(i, y, h = 76, yes = false, go = false, x = 23, w = 314) {
  if (yes) rect(x - 4, y - 4, w + 8, h + 8, 23, '#ffcf14', ink, 1)
  let p = rect(x, y, w, h, 20, ink)
  clip(p, () => {
    scenery(i, x + 59, y, w - 59, h, 0.68)
    rect(x + 55, y, 126, h, 0, grad(x + 59, 0, x + 178, 0, ink, ink, '#003c43ee', '#003c4377', '#003c4300'))
    half(x + 105, y + h / 2, 39, '#003c4388', 4)
  })
  paint(p, null, ink, 1.7)
  const lines = maps[i][0].split(' ')
  lines.forEach((s, j) => text(s, x + 15, y + h / 2 + (j - 0.5) * 21, 21, milk, 'left', 137))
  if (go) roundButton(x + w - 25, y + h / 2, 'right', 34)
  else if (yes) tick(x + w - 26, y + h / 2, 16)
}
function menu() {
  base()
  const a = rect(14, 175, 332, 338, 41, ink)
  clip(a, () => {
    c.drawImage(backgrounds.reef, 40, 12, 772, 820, 14, 175, 332, 348)
    rect(14, 175, 332, 338, 0, grad(0, 175, 0, 512, '#00255a2b', '#34f9fc09', '#00509550'))
    for (let i = 0; i < 27; i++) {
      let x = 18 + R() * 322,
        y = 204 + R() * 295,
        r = 1 + R() * 5
      dot(x, y, r, '#a9fbff4a', '#d1ffff99', 0.9)
      dot(x - r * 0.39, y - r * 0.46, r * 0.29, white)
    }
    for (let j = 0; j < 3; j++) {
      let x = 124 + j * 29,
        y = 455 - j * 9
      hero(0, x, y, 17 + j * 3, 18 + j * 3, 0, j * 0.18)
    }
  })
  paint(a, null, ink, 2)
  hero(2, 62, 402, 98, 98, 3, -0.18)
  hero(3, 293, 404, 108, 114, 3, 0.17)
  hero(0, 178, 310, 201, 212, 5, -0.075)
  for (let xy of [
    [55, 240, 8],
    [300, 274, 8],
    [216, 423, 10],
    [261, 204, 5],
    [104, 454, 6],
  ])
    star(...xy, '#fff6a0', '#ffbd26', 1)
  roundButton(38, 305, 'left', 39)
  roundButton(322, 305, 'right', 39)
  contain(sprites.extras[0], 180, 109, 255, 142, 2)
  roundButton(37, 62, 'sound', 38)
  roundButton(323, 62, 'gear', 38)
  at(180, 481, -0.036, () => {
    rect(-63, -21, 126, 44, 21, milk, ink, 2)
    text('Fişek', -12, 0, 26, ink)
    icon('bolt', 39, 0, 23, red)
  })
  mapStrip(1, 531, 75, true, true)
  small('Uyanış Turu   •   8 sürü   •   3 dk', 632)
  cta('OYNA', 683, 234, 61, null, 35)
  secondary('Nasıl oynanır?', 731, 'info')
}
function burst(x, y, w, h, co, hi, k = 0) {
  let p = rect(x, y, w, h, 35, co)
  clip(p, () => {
    const a = x + w * 0.5,
      b = y + h * 0.52
    rect(x, y, w, h, 0, radial(a, b, h * 0.76, hi, co))
    for (let n = 0; n < 22; n++) {
      at(a, b, (n * TAU) / 22 + k, () => path('M0 0L250 -17L250 18Z', '#fff3c32b'))
    }
    half(x + 17, y + 26, 95, '#003a4a38', 5)
    half(x + w - 14, y + h - 22, 95, '#003a4a38', 5)
    half(x + 20, y + h - 5, 64, '#fffba77d', 5)
    half(x + w - 3, y + 3, 65, '#ffffbba1', 5)
  })
  paint(p, null, ink, 2.4)
}
function charScreen(i) {
  base()
  const [name, power, effect, buff, co, hi, lo, sym] = heroes[i]
  header('Karakter seç')
  burst(22, 106, 316, 228, co, hi, i * 0.2)
  for (let [x, y, r] of [
    [66, 150, 10],
    [305, 176, 7],
    [300, 266, 13],
    [75, 287, 7],
  ])
    star(x, y, r, milk, '#fff4af', 1)
  oval(180, 303, 73, 10, '#13113937')
  hero(i, 180, 208, 208, 207, 5, i % 2 ? 0.045 : -0.05)
  roundButton(39, 218, 'left', 39)
  roundButton(321, 218, 'right', 39)
  at(180, 330, -0.04, () => {
    title(name, 0, 0, 38, 212)
    font(38)
    const w = c.measureText(name).width
    marks(-w / 2 - 9, 0, -1, lo, 0.76)
    marks(w / 2 + 9, 0, 1, lo, 0.76)
  })
  for (let j = 0; j < 6; j++) {
    let x = 49.5 + 52.2 * j,
      y = 392 - (i === j ? 3 : 0)
    rect(x - 22, y - 22, 44, 44, 13, i === j ? gold : ink, i === j ? ink : '#e0c894', i === j ? 2.2 : 1)
    hero(j, x, y, i === j ? 46 : 39, 44, 1)
    if (j === i) tick(x + 16, y + 17, 8.4)
  }
  rect(23, 432, 314, 200, 25, ink)
  clip(rect(23, 432, 314, 200, 25), () => {
    half(337, 434, 65, '#ffffff23')
    half(24, 630, 53, '#ffffff1b')
  })
  dot(55, 468, 19, co, milk, 1.8)
  icon(sym, 55, 468, 23, lo === '#b85a08' ? ink : milk)
  text('ÖZEL GÜÇ', 85, 452, 12, hi, 'left', 204, 650)
  text(power, 85, 474, 22.8, milk, 'left', 238)
  para(effect, 39, 511, 282, 16, milk, 'left', 2, 500)
  stroke(40, 537, 320, 537, '#3a6b6c', 1.4)
  icon('infinite', 50, 560, 22, hi)
  text('Sürekli özellik', 70, 560, 17, hi, 'left')
  para(buff, 39, 598, 280, 16, milk, 'left', 2, 500)
  cta('SEÇ', 691, 236, 63, 'check', 30)
}
function mapScreen(i) {
  base()
  header('Harita seç')
  small('Uyanış Turu   •   8 sürü   •   3 dk', 104)
  for (let j = 0; j < 5; j++) mapStrip(j, 129 + j * 84, 72, i === j)
  icon(maps[i][4], 52, 580, 28, teal)
  text(maps[i][1], 79, 579, 20, ink, 'left', 235)
  para(maps[i][2], 180, 620, 292, 16, ink, 'center', 2, 550)
  cta('OYNA', 693, 244, 64, null, 34)
}

// Swarms, paint, lights and heads-up display.
const rivals = ['#8bcf26', '#515ade']
function sprout(i, x, y, r = 6, a = 0, rig = false) {
  const col = heroes[i]?.[4] || rivals[i - 6],
    hi = heroes[i]?.[5] || '#efef92',
    lo = heroes[i]?.[6] || ink
  at(x, y, a, () => {
    c.scale(r / 10, r / 10)
    if (rig) {
      for (let k = 0; k < 7; k++)
        at(0, 0, (k * TAU) / 7, () => {
          stroke(0, -8, 0, -11, ink, 3)
          dot(0, -11, 2.9, col, ink, 1.1)
        })
    } else {
      for (let dx of [-5, 5]) {
        stroke(dx, -5, dx * 1.5, -10, lo, 2.7)
        dot(dx * 1.5, -10, 2.6, col, lo, 0.9)
      }
    }
    dot(0, 0, 9.6, grad(0, -9, 0, 10, hi, col, col), rig ? ink : lo, 1.4)
    for (let t of [-3.4, 3.4]) oval(t, -0.6, 1.45, 2.55, deep)
    if (rig) {
      path('M-2 3Q0 6 2 3', null, deep, 1.2)
      dot(-5.4, 2, 1.3, '#ffbea0')
      dot(5.4, 2, 1.3, '#ffbea0')
    }
    oval(-3, -6.5, 2.1, 1.1, '#fff8dcad')
  })
}
function glint(x, y, s = 1) {
  dot(x, y, 12 * s, radial(x, y, 12 * s, '#fffbd9', '#ffe3807a', '#fff68d00'))
  star(x, y, 5 * s, '#fffcdc', '#ffd43d', 0.7, 4, 0.52, 0.16)
  dot(x, y, 1.8 * s, white)
}
function spline(points, u) {
  let n = points.length - 1,
    t = Math.max(0, Math.min(1, u)) * n,
    j = Math.min(n - 1, Math.floor(t))
  t -= j
  return [0, 1].map((k) => {
    let a = points[Math.max(0, j - 1)][k],
      b = points[j][k],
      d = points[j + 1][k],
      e = points[Math.min(j + 2, n)][k]
    return b + 0.5 * t * (d - a + t * (2 * a - 5 * b + 4 * d - e + t * (3 * b - 3 * d + e - a)))
  })
}
function trail(i, line, w = 46, n = 9, cluster = false) {
  const [, , , , co, hi, lo] = heroes[i],
    s = R
  const chain = [],
    blob = new Path2D(),
    edge = new Path2D()
  for (let j = 0; j <= 62; j++) {
    const [x, y] = spline(line, j / 62),
      r = w * (0.43 + 0.075 * Math.sin(j * 0.26) + 0.095 * R())
    chain.push([x, y, r])
    blob.moveTo(x + r, y)
    blob.arc(x, y, r, 0, TAU)
    if (j % 3 === 0)
      for (let k = 0; k < 2; k++) {
        let a = R() * TAU,
          dr = r * (R() * 0.6 + 0.75),
          sz = R() * 0.14 * w + 1,
          xx = x + dr * Math.cos(a),
          yy = y + dr * Math.sin(a)
        blob.moveTo(xx + sz, yy)
        blob.arc(xx, yy, sz, 0, TAU)
      }
  }
  alpha(0.74, () => paint(blob, co))
  clip(blob, () => {
    for (let j = 0; j < chain.length; j += 3) {
      let [x, y, r] = chain[j]
      dot(x, y, r * 1.38, radial(x, y, r * 1.38, co + 'c0', co + '80', co + '00'))
      for (let k = 0; k < 8; k++)
        dot(
          x + (R() - 0.5) * r * 2,
          y + (R() - 0.5) * r * 2,
          0.5 + R() * 2.1,
          R() < 0.5 ? '#ffffff3d' : '#65012114',
        )
    }
  })
  const [endX, endY] = line.at(-1)
  if (cluster) {
    dot(endX, endY, 51, co + '77', '#ffffd799', 1)
    dot(endX, endY, 46, null, '#ffdf77', 1.6)
  }
  let count = cluster ? 23 : n
  for (let j = 1; j <= count; j++) {
    let [x, y] = spline(line, 1 - (0.068 + ((j - 1) * 0.85) / count))
    let v = w * 0.56
    if (cluster) {
      let a = j * 2.4,
        dr = Math.sqrt(j / count) * 24 + 15
      x = endX + dr * Math.cos(a)
      y = endY + dr * Math.sin(a)
    } else {
      x += v * (s() - 0.5)
      y += v * (s() - 0.5)
    }
    let rad = 4 + s() * 2.1
    oval(x, y + rad * 0.56, rad * 1.1, rad * 0.7, '#00343c55')
    sprout(i, x, y, rad, 0.52 * (R() - 0.5))
  }
}
function stamp(i, x, y, d, n, flag, angle) {
  oval(x, y + d * 0.32, d * 0.37, d * 0.13, '#00283d5c')
  if (flag) {
    const yy = y - d * 0.59 - 14
    rect(x - 22, yy - 9, 44, 19, 9, ink, milk, 1.3)
    text(flag, x, yy, 12, milk)
    path('M' + (x - 4) + ' ' + (yy + 9) + 'l4 5l4 -5Z', milk)
  }
  hero(i, x, y, d, d, 2, angle)
  const u = y + d * 0.49
  rect(x - 14, u - 8, 28, 16, 8, ink, milk, 1.3)
  text(n, x, u - 0.5, 12, milk)
}
function arena(i) {
  const isM = i === 1
  c.drawImage(backgrounds[isM ? 'meadow' : 'reef'], 0, 0, W, H)
  rect(0, 0, W, H, 0, grad(0, 0, 0, 780, '#00233165', '#0028500c', '#00224405', '#002f350c', '#00203275'))
  if (!isM) {
    scope(() => {
      c.setLineDash([12, 6, 2, 5])
      path('M-18 565 C100 707 406 562 307 329C228 149 24 196 -39 352', null, '#d1fffca6', 2)
    })
    for (let [x, y, a] of [
      [155, 588, -0.32],
      [320, 389, -1.75],
      [46, 246, -0.47],
    ])
      at(x, y, a, () => {
        icon('right', 0, 0, 12, '#dcffffcd')
        icon('right', 8, 0, 12, '#dcffffcd')
      })
  }
  let pts = isM
    ? [
        [340, 352],
        [304, 349],
        [248, 360],
        [208, 346],
        [140, 365],
        [84, 358],
        [36, 380],
        [297, 428],
        [224, 440],
        [182, 415],
        [268, 338],
        [154, 476],
        [243, 195],
        [184, 182],
        [48, 495],
        [133, 185],
        [259, 586],
        [279, 566],
        [297, 546],
      ]
    : [
        [102, 276],
        [135, 271],
        [156, 245],
        [170, 316],
        [204, 305],
        [219, 282],
        [257, 279],
        [298, 264],
        [325, 239],
        [207, 361],
        [184, 448],
        [111, 457],
        [229, 522],
        [227, 545],
        [260, 551],
        [318, 572],
        [182, 635],
        [126, 645],
        [52, 634],
        [105, 344],
        [35, 396],
      ]
  if (!isM) {
    trail(
      2,
      [
        [-43, 172],
        [51, 155],
        [111, 189],
        [84, 245],
        [41, 281],
        [57, 337],
        [87, 360],
      ],
      39,
      13,
    )
    trail(
      3,
      [
        [400, 678],
        [298, 640],
        [284, 573],
        [308, 518],
        [304, 469],
        [262, 451],
      ],
      42,
      12,
    )
    trail(
      4,
      [
        [391, 107],
        [331, 137],
        [238, 150],
        [216, 189],
        [190, 214],
      ],
      38,
      10,
    )
    trail(
      0,
      [
        [-13, 613],
        [86, 591],
        [158, 553],
        [129, 520],
        [51, 506],
        [45, 458],
        [131, 418],
        [184, 390],
      ],
      56,
      24,
    )
  } else {
    trail(
      1,
      [
        [382, 138],
        [282, 188],
        [214, 249],
        [282, 298],
        [322, 275],
        [318, 229],
      ],
      43,
      13,
    )
    trail(
      5,
      [
        [-44, 623],
        [32, 602],
        [127, 631],
        [192, 587],
        [265, 580],
        [300, 524],
        [276, 485],
      ],
      47,
      18,
    )
    trail(
      0,
      [
        [-22, 451],
        [77, 482],
        [171, 544],
        [192, 489],
        [119, 413],
        [90, 357],
        [116, 316],
      ],
      54,
      15,
      true,
    )
  }
  for (let [x, y] of pts) {
    if (isM && y < 410)
      alpha(0.56, () => stroke(x + 8, y - 37, x, y, grad(x, y - 37, x, y, '#fff88800', '#fff594'), 2.7))
    glint(x, y, 0.74 + R() * 0.54)
  }
  if (isM) {
    stamp(1, 318, 229, 40, 17, null, 0.12)
    stamp(5, 276, 485, 46, 31, null, -0.09)
    stamp(0, 116, 316, 54, 42, 'Sen', -0.06)
    at(195, 292, -0.06, () => {
      rect(-34, -13, 68, 26, 13, ink, gold, 1.7)
      icon('bolt', -20, 0, 15, gold)
      text('1,5×', 7, -1, 15, gold)
    })
  } else {
    stamp(4, 190, 214, 37, 13, null, 0.14)
    stamp(2, 87, 360, 40, 18, null, -0.06)
    stamp(3, 262, 451, 44, 32, null, -0.17)
    stamp(0, 184, 390, 57, 42, 'Sen', 0.1)
  }
}
function control(x, y, r, k, label, col, lo) {
  oval(x, y + r - 4, r + 5, 10, '#00303a55')
  dot(x, y, r + 2, ink, milk, 2.6)
  dot(x, y, r - 1, lo)
  dot(x, y - 2, r - 3, grad(x, y - r, x, y + r, col, lo))
  dot(x, y - 2, r - 4.4, null, '#ffffff65', 1.5)
  at(x - r * 0.48, y - r * 0.66, -0.65, () => oval(0, 0, r * 0.24, r * 0.059, '#ffffffd9'))
  if (k === 'bolt') {
    at(x, y - 4, 0.1, () => {
      icon(k, 0, 2, r * 1.17, '#a62c13')
      icon(k, 0, 0, r * 1.15, '#fff18c')
    })
  } else icon(k, x, y - 4, r * 1.08, milk)
  rect(x - 24, y + r - 16, 48, 20, 10, ink, milk, 1.4)
  text(label, x, y + r - 7, 14, milk)
}
function hud(i, choosing = false) {
  arena(i)
  const m = i === 1
  rect(14, 45, 104, 47, 20, ink, milk, 2.2)
  hero(0, 36, 66, 44, 44, 1)
  text(m ? '%21' : '%16', 85, 61, 19, white)
  text(m ? '1. sıra' : '2. sıra', 85, 80, 12.6, gold)
  rect(127, 45, 106, 47, 21, ink, milk, 2.2)
  icon('time', 147, 68, 20, gold)
  text(m ? '0:38' : '1:46', 191, 67, 25, milk)
  let x = 302,
    y = 83,
    r = 41
  let p = dot(x, y, r, ink, milk, 2.3)
  clip(p, () => {
    dot(x, y, r - 4, '#19617a')
    for (let b = 0; b < 8; b++) {
      let a = (b * TAU) / 8 + 0.29,
        r0 = [12, 23, 21, 16, 27, 18, 27, 21][b],
        j = x + r0 * Math.cos(a),
        v = y + r0 * Math.sin(a)
      let co = heroes[b]?.[4] || rivals[b - 6]
      at(j, v, a + 0.28, () => {
        let d = b % 2 ? 8 : 9
        oval(0, 0, d, 8 + R() * 2, co)
        oval(6, 3, d + 3, 5, co)
        dot(9, -5, 6, co)
        dot(11, 9, 2.5, co)
        path('M0 3Q-7 -12 -17 -8', null, co, 4)
      })
      dot(j, v, 2.15, white)
    }
    dot(x, y, 6, red, milk, 2.1)
    star(x, y, 3, milk)
  })
  let width = 214
  rect(15, 103, width, 25, 12.5, ink, milk, 1.5)
  rect(40, 111, 116, 9, 5, '#386b72')
  rect(40, 111, choosing ? 116 : m ? 96 : 81, 9, 5, grad(40, 111, 40, 120, '#fff589', '#ffbf22'))
  star(28, 115, 8.7, gold, '#fff6ba', 1.4, 4, 0.53)
  text(choosing ? (m ? '200 / 200' : '84 / 84') : m ? '162 / 200' : '60 / 84', 192, 115, 13.5, milk)
  if (!m) {
    dot(73, 675, 45, '#00394844', '#ffffe8ac', 2)
    dot(73, 675, 31, '#00394852')
    for (let a = 0; a < TAU; a += PI * 0.5) at(73, 675, a, () => icon('right', 36, 0, 9, '#fffde6ab'))
    dot(89, 658, 21, '#fff7ddc9', white, 2)
    dot(89, 658, 16, null, '#0c798861', 1.2)
  } else {
    rect(21, 677, 105, 31, 15, ink, milk, 1.5)
    icon('bolt', 37, 692, 16, gold)
    text('1,5× güç', 83, 691, 15, gold)
  }
  control(202, 688, 30, 'split', 'Böl', '#21d9e4', '#006780')
  control(298, 661, 41, 'bolt', 'Güç', '#ff714e', '#d51524')
}

// Evolutions, learning screens and standings.
function card(i, x, y) {
  const [name, desc, num, tint] = evos[i],
    [, , , , co, hi, lo] = heroes[tint]
  at(x, y, 0, () => {
    rect(-1, 3, 300, 125, 23, '#ab8662')
    rect(-2, -2, 302, 128, 25, milk, ink, 1.8)
    const bound = rect(1, 1, 296, 121, 22, ink)
    clip(bound, () => {
      half(295, 8, 67, '#ffffff12', 5)
      let p = path('M-1 -4H89Q119 58 91 128H-1Z', grad(2, 3, 85, 100, hi, co))
      clip(p, () => {
        for (let t = 0; t < 14; t++)
          at(48, 62, (t * TAU) / 14, () => path('M0 0L130 -10L130 10Z', '#fffede3b'))
        half(6, 116, 49, '#004c5d55', 4)
        half(94, 5, 46, '#fff7ccaa', 4)
      })
      paint(p, null, milk, 2)
      star(14, 19, 5, white)
      star(85, 106, 5.4, white)
      star(96, 33, 3.4, white)
    })
    perk(i, 51, 62, 89, 92, 2, -0.064)
    text(name, 117, 30, 21.5, milk, 'left', 170)
    para(desc, 117, 71, 169, 15.5, white, 'left', 3, 500, 1.11)
    for (let j = 0; j < num; j++) rect(117 + j * 17, 104, 13, 4.2, 2, hi)
  })
}
function oneCard(i) {
  setup(318, 144, 4)
  card(i, 10, 8)
  const p = rect(8, 6, 302, 128, 25)
  clip(p, () => grain(6, 4, 308, 132))
  return stage
}
function evolution(i) {
  hud(i % 2, true)
  rect(0, 0, 360, 780, 0, '#00272ed6')
  let p = path(
    'M16 218Q19 166 69 170L310 162Q350 163 344 227Q338 347 347 490L343 658Q342 709 300 707Q207 699 123 708Q17 727 16 671Q11 593 17 523Q24 417 14 304Z',
    milk,
    deep,
    3,
  )
  clip(p, () => {
    half(37, 203, 64, '#f641395c', 5)
    half(326, 195, 62, '#05aaa765', 5)
    half(38, 686, 66, '#2abdbb6c', 5)
    half(327, 701, 72, '#fb553461', 5)
  })
  star(180, 133, 88, '#ffcf26', milk, 2.2, 13, 0.66, 0.06)
  hero(0, 182, 126, 119, 117, 2, 0.06)
  for (let [x, y, r] of [
    [93, 131, 10],
    [260, 101, 9],
    [72, 163, 6],
    [276, 146, 6],
  ])
    star(x, y, r, gold, milk, 1.5)
  title('Evrim seç', 180, 195, 37, 260)
  text('Üç karttan birine dokun.', 180, 234, 16, ink, 'center', 275, 600)
  for (let t = 0; t < 3; t++) card(i * 3 + t, 31, 262 + t * 142)
}
function lessonDiagram(i, x, y) {
  at(x, y, 0, () => {
    let shape = rect(-54, -46, 108, 92, 17, ink)
    clip(shape, () => {
      if (i === 0 || i === 1 || i === 2 || i === 3) {
        rect(-54, -46, 108, 92, 0, grad(0, -46, 0, 46, '#00849d', '#20c4cc'))
        half(-47, -40, 42, '#ffffff45', 5)
        half(52, 39, 47, '#ffffff45', 5)
        if (i === 0) {
          path('M-57 29Q-13 25 15 -7', null, '#ff8168', 22)
          for (let k = 0; k < 4; k++) sprout(0, -41 + 12 * k, 26 - k * 5, 5.8, 0.11 * k)
          hero(0, 13, -7, 43, 43, 1, 0.14)
          at(34, -29, -0.72, () => {
            icon('right', -4, 0, 14, gold)
            icon('right', 5, 0, 14, milk)
          })
          icon('tap', 22, 23, 25, white)
        }
        if (i === 1) {
          dot(0, 0, 35, '#005c7e96', gold, 1.8)
          dot(0, 0, 27, null, '#ffffae82', 1)
          for (let k = 0; k < 10; k++) {
            let a = (k * TAU) / 10
            sprout(0, 27 * Math.cos(a), 26 * Math.sin(a), 6)
          }
          hero(0, 0, 0, 41, 41, 1, -0.09)
          star(-40, -26, 5, gold)
          star(36, 29, 5, gold)
        }
        if (i === 2) {
          for (let k of [-1, 1])
            at(0, 0, k * 0.61, () => {
              stroke(0, 7, 0, -29, milk, 2)
              sprout(0, 0, -1, 5.5)
              sprout(0, 0, -15, 6)
              sprout(0, 0, -29, 8)
              at(0, -39, -PI / 2, () => icon('right', 0, 0, 10, gold))
            })
          hero(0, 0, 22, 43, 43, 1)
        }
        if (i === 3) {
          path('M-64 27L5 -29L18 -6Z', '#ffdb38')
          path('M-61 45L1 -17L8 5Z', '#ff5b26')
          hero(0, 3, -6, 55, 55, 2, 0.36)
          dot(29, 21, 17, red, milk, 1.4)
          icon('bolt', 29, 20, 24, gold)
        }
      } else if (i === 4) {
        c.drawImage(backgrounds.meadow, 254, 749, 400, 360, -54, -46, 108, 92)
        path('M-64 29Q-4 31 17 -11', null, '#fb402ddf', 40)
        for (let j = 0; j < 4; j++) sprout(0, -45 + j * 14, 26 - j * 5, 6)
        hero(0, 18, -11, 51, 51, 1, 0.16)
        glint(-14, -21, 1.1)
        glint(-33, -9, 0.9)
      } else if (i === 5) {
        rect(-54, -46, 108, 92, 0, grad(0, -46, 0, 46, '#004c65', '#0197a2'))
        for (let k of [-1, 1, 0])
          at(k * 24, Math.abs(k) * 4, 0.35 * k, () => {
            rect(-19, -26, 38, 53, 7, heroes[k + 2][4], milk, 1.8)
            perk(k + 1, 0, 0, 35, 34, 1)
          })
        star(-40, -30, 7, gold)
        star(40, 30, 6, gold)
      } else {
        c.drawImage(backgrounds.meadow, 47, 380, 434, 363, -54, -46, 108, 92)
        dot(0, 10, 27, '#ffd33340', gold, 1.3)
        hero(0, 23, 20, 36, 36, 2, -0.24)
        glint(-7, 4, 1.35)
        glint(-28, 11, 0.76)
      }
    })
    paint(shape, null, ink, 1.7)
  })
}
function how(i) {
  base()
  header('Nasıl oynanır?', null, 'close', 28)
  const first = [
    ['Sürükle', 'Sürün uzar ve hızlanır. Parmağınla yön ver.'],
    ['Bırak', 'Sürün toplanır ve 1,5 kat güçlenir. Zayıf sürülerden ışık kap.'],
    ['Böl', 'Böl düğmesine dokun, sürünün yarısını ileri fırlat.'],
    ['Güç', 'Karakterinin özel yeteneği için Güç düğmesine dokun.'],
  ]
  const second = [
    ['Alanı boya', 'Geçtiğin yeri kendi rengine boya. 3 dakikada en geniş alanı boyayan kazanır.'],
    ['Evrim geçir', 'Işık topladıkça üç karttan birini seç. Toplam 12 farklı evrim var.'],
    ['Anıtı uyandır', 'Anıtın yanında toplan. Uyanınca çevresini boyar ve sana ışık verir.'],
  ]
  let list = i ? second : first
  rect(86, 97, 188, 32, 16, ink)
  text(i ? 'Dünyayı uyandır' : 'Sürünü yönet', 180, 112, 17, milk)
  if (i) {
    para('8 sürü yarışır. 7 rakibi bilgisayar yönetir.', 180, 170, 284, 16, ink, 'center', 2, 550)
  }
  list.forEach(([a, b], j) => {
    let y = (i ? 270 : 202) + (i ? 137 : 118) * j
    lessonDiagram(j + (i ? 4 : 0), 81, y)
    text(a, 149, y - (i ? 44 : 33), 20, ink, 'left', 177)
    para(b, 149, y + 13, 180, i ? 15 : 15, ink, 'left', i ? 5 : 4, 520)
    if (j < list.length - 1)
      scope(() => {
        c.setLineDash([2.3, 4])
        stroke(31, y + (i ? 68 : 58), 329, y + (i ? 68 : 58), '#a4bbb0', 1.6)
      })
  })
  for (let j = 0; j < 2; j++)
    rect(
      161 + j * 18 + (i === 0 && j === 1 ? 10 : 0),
      632,
      j === i ? 19 : 9,
      9,
      5,
      j === i ? red : '#91afa4',
    )
  cta(i ? 'OYNA' : 'Devam', 693, 240, 63, i ? 'play' : 'right', 30)
}
function result(i) {
  base()
  let won = i === 0
  let p = rect(17, 37, 326, 200, 35, ink)
  clip(p, () => {
    c.drawImage(backgrounds.reef, 0, 0, 852, 490, 17, 37, 326, 200)
    rect(17, 37, 326, 200, 0, grad(0, 39, 0, 237, '#004acd21', '#00518300', '#00183755'))
    if (won) {
      const palette = [gold, red, '#ffffd9', '#a8ed49', '#ff6fbb']
      for (let j = 0; j < 46; j++)
        at(28 + R() * 300, 42 + R() * 177, TAU * R(), () => rect(-1, -4, 4, 8, 1, palette[j % 5]))
    } else {
      for (let j = 0; j < 24; j++)
        dot(27 + 301 * R(), 42 + R() * 168, 1 + R() * 4, '#c2fcff33', '#f5fff6a4', 0.9)
    }
  })
  paint(p, null, ink, 1.6)
  if (won) star(183, 148, 112, gold, null, 0, 13, 0.72, 0.07)
  contain(sprites.extras[won ? 1 : 2], 180, 132, 195, 163, 3)
  for (let [x, y, r] of [
    [65, 102, 8],
    [294, 117, 9],
    [93, 152, 7],
    [282, 69, 5],
  ])
    star(x, y, r, won ? gold : '#99f6ff', milk, 1.1)
  title(won ? '1. oldun!' : '8. oldun!', 180, 227, 41, 282, won ? '#db2926' : ink)
  text('Mercan Derinliği', 180, 270, 21, ink)
  const a = won ? 2 : 1,
    b = won ? 5 : 3
  icon('monument', 92, 298, 18, teal)
  text(a + ' anıt', 130, 298, 16, ink, 'center', 75, 600)
  dot(177, 298, 2.5, red)
  icon('bolt', 200, 298, 18, teal)
  text(b + ' evrim', 245, 298, 16, ink, 'center', 74, 600)
  const other = [6, 1, 3, 7, 4, 2, 5]
  const arr = won ? [0, ...other] : [...other, 0]
  const perc = [24, 19, 15, 13, 10, 8, 6, 5]
  rect(22, 320, 316, 302, 24, ink)
  for (let j = 0; j < 8; j++) {
    const k = arr[j],
      is = k === 0,
      y = 343 + j * 36.6
    const name = is ? 'Sen' : heroes[k]?.[0] || ['Çimen', 'Gece'][k - 6],
      co = heroes[k]?.[4] || rivals[k - 6],
      hi = heroes[k]?.[5] || ['#c8fa53', '#9a9eff'][k - 6]
    const col = is ? ink : milk
    if (is) rect(27, y - 16, 306, 32, 16, gold, white, 1)
    else if (j > 0 && arr[j - 1] !== 0) stroke(36, y - 18, 322, y - 18, '#ffffff24', 0.9)
    if (k < 6) hero(k, 48, y, 32, 32, 0)
    else sprout(k, 48, y, 10.4, 0, true)
    text(name, 70, y, 16.5, col, 'left', 68)
    rect(143, y - 7, 127, 14, 7, milk, '#00293677', 0.7)
    const len = (perc[j] / 24) * 125
    rect(144, y - 6, len, 12, 6, grad(0, y - 6, 0, y + 6, hi, co, co))
    stroke(149, y - 3, 143 + len - 5, y - 3, '#ffffff5c', 1.5)
    text('%' + perc[j], 319, y, 16, col, 'right', 45)
  }
  cta('Tekrar oyna', 670, 251, 57, 'redo', 25)
  secondary('Ana menü', 725, 'home')
}
