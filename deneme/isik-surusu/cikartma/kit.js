// Isolated reference compositor. It never loads the game's scripts or owns game state.
const url = (path) => new URL(path, import.meta.url)

async function json(path) {
  const response = await fetch(url(path))
  if (!response.ok) throw Error(path + ' ' + response.status)
  return response.json()
}

function label(ctx, row, value) {
  const { x, y, align, size, weight, max, color, outline, stroke, transform } = row
  ctx.save()
  if (transform) ctx.transform(...transform)
  ctx.font = weight + ' ' + size + 'px "Germ Sticker"'
  ctx.textAlign = align
  ctx.textBaseline = 'alphabetic'
  const m = ctx.measureText(value)
  const baseline = y + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 - 0.6
  if (outline) {
    ctx.lineWidth = stroke
    ctx.strokeStyle = outline
    ctx.strokeText(value, x, baseline, max)
  }
  ctx.fillStyle = color
  ctx.fillText(value, x, baseline, max)
  ctx.restore()
}

export async function openKit() {
  const [catalog, design, targets] = await Promise.all([
    json('katalog.json'),
    json('tasarim.json'),
    json('hedefler.json'),
  ])
  // Only load the images needed for the requested state.
  const fonts = Promise.all(
    [500, 550, 600, 650, 700].map((weight) =>
      document.fonts.load(weight + ' 26px "Germ Sticker"', 'ŞşığÇİöüHello123'),
    ),
  )

  function resource(id) {
    const item = catalog.assets[id]
    if (!item) throw Error('Bilinmeyen parça ' + id)
    return url(item.file)
  }

  async function load(id) {
    const image = new Image()
    image.src = resource(id)
    await image.decode()
    // Rasterize the alpha channel once before blending adjacent translucent layers.
    const bitmap = document.createElement('canvas')
    bitmap.width = image.naturalWidth
    bitmap.height = image.naturalHeight
    bitmap.getContext('2d').drawImage(image, 0, 0)
    return bitmap
  }

  async function scene(id, filter = () => true) {
    if (!catalog.screens.includes(id)) throw Error('Bilinmeyen ekran ' + id)
    const rows = (await json('ekran/' + id + '.json')).filter(filter)
    return prepare(id, rows)
  }

  // EVOS ids come from the current offer, not from the four illustrative combinations.
  async function choice(ids) {
    if (ids.length !== 3 || new Set(ids).size !== 3) throw Error('Üç farklı evrim seç')
    const indexes = ids.map((key) => design.evolutions.findIndex((e) => e.id === key))
    if (indexes.includes(-1)) throw Error('Bilinmeyen evrim')
    const templates = new Map()
    for (const index of indexes) {
      const group = 1 + Math.floor(index / 3)
      if (!templates.has(group)) templates.set(group, json('ekran/evrim-' + group + '.json'))
    }
    const first = await templates.values().next().value
    const rows = first.filter((row) => row.scope === 'choice' && !row.id.startsWith('kart/'))
    for (const [slot, index] of indexes.entries()) {
      const group = 1 + Math.floor(index / 3)
      const layout = await templates.get(group)
      let originalSlot = -1
      const offset = (slot - (index % 3)) * 142
      for (const row of layout) {
        if (row.id.startsWith('kart/zemin-')) originalSlot++
        if (originalSlot !== index % 3 || !row.id.startsWith('kart/')) continue
        if (row.box) row.box[1] += offset * design.scale
        if (row.transform) row.transform[5] += offset
        rows.push(row)
      }
    }
    return prepare('evrim-1', rows)
  }

  async function prepare(id, rows) {
    const used = new Set(rows.map((r) => r.asset).filter(Boolean))
    const images = new Map()
    await Promise.all([fonts, ...Array.from(used, async (key) => images.set(key, await load(key)))])
    const width = design.space[0] * design.scale
    const height = design.space[1] * design.scale

    // Call draw only on a change. Set the CSS size separately, respecting safe-area insets.
    function draw(canvas, { values = {}, visible = () => true } = {}) {
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.save()
      ctx.resetTransform()
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = ctx.lineJoin = 'round'
      ctx.imageSmoothingQuality = 'high'
      rows.forEach((row, index) => {
        if (!visible(row, index)) return
        const img = images.get(row.asset)
        if (row.type === 'image') {
          ctx.drawImage(img, ...row.box)
          return
        }
        ctx.save()
        ctx.scale(design.scale, design.scale)
        if (row.type === 'pattern') {
          ctx.globalAlpha = row.opacity
          ctx.fillStyle = ctx.createPattern(img, 'repeat')
          ctx.fillRect(0, 0, ...design.space)
        } else if (row.type === 'text') {
          label(ctx, row, String(values[row.bind] ?? row.text))
        }
        ctx.restore()
      })
      ctx.restore()
    }
    return { id, rows, draw, targets: targets[id] }
  }
  return { catalog, design, targets, resource, scene, choice }
}
