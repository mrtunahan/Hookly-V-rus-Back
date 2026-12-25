// Run from a repository checkout. Optional argv[2] = extracted 1080x2340 PNG reference directory.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const root = path.resolve(__dirname, '../../..')
const kit = path.join(root, 'deneme/isik-surusu/cikartma')
const { screens, assets } = require(path.join(kit, 'katalog.json'))
const targets = require(path.join(kit, 'hedefler.json'))
const ref = process.argv[2]
const images =
  ref &&
  fs
    .readdirSync(ref, { recursive: true })
    .filter((k) => /^0[1-7]-/.test(k) && k.endsWith('.png'))
    .sort()

function validate() {
  assert.equal(screens.length, 22)
  if (ref) assert.equal(images.length, screens.length)
  for (const asset of Object.values(assets)) assert(fs.existsSync(path.join(kit, asset.file)), asset.file)
  for (const id of screens) {
    assert(fs.existsSync(path.join(__dirname, 'referans', id + '.webp')))
    const rows = require(path.join(kit, 'ekran', id + '.json'))
    assert(rows.some((r) => r.type === 'text'))
    for (const row of rows) {
      if (row.type === 'text') {
        assert(row.bind && row.text && row.size > 0)
        continue
      }
      const asset = assets[row.asset]
      assert(asset, id + ' ' + row.asset)
      if (row.type === 'image') {
        const [x, y, w, h] = row.box
        assert(w === asset.width && h === asset.height, row.asset)
        assert(x >= 0 && y >= 0 && x + w <= 1080 && y + h <= 2340)
      } else assert.equal(row.type, 'pattern')
    }
    assert(targets[id].length)
    for (const {
      rect: [x, y, w, h],
    } of targets[id]) {
      assert(w >= 40 && h >= 40 && x >= 0 && y >= 0 && x + w <= 360 && y + h <= 780)
    }
  }
}

async function run() {
  validate()
  const server = await require(path.join(root, 'tests/serve.js'))(kit)
  let browser
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined })
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    if (ref)
      await page.route('**/original/*.png', (route) => {
        const index = parseInt(route.request().url().split('/').pop(), 10)
        return route.fulfill({ path: path.join(ref, images[index]), contentType: 'image/png' })
      })
    await page.goto(server.url)
    const wait = (id) =>
      page.waitForFunction((id) => document.querySelector('canvas').dataset.scene === id, id)
    await wait(screens[0])
    await page.evaluate(async () => {
      window.illustrator = await (await import('./kaynak.js')).illustrator()
    })
    for (const [i, id] of screens.entries()) {
      await page.selectOption('#scene', id)
      await wait(id)
      await page.evaluate((key) => {
        window.source = window.illustrator.draw(key)
      }, id)
      if (!ref) continue
      const delta = await page.evaluate(async (i) => {
        const png = new Image()
        png.src = 'original/' + i + '.png'
        await png.decode()
        const { width, height } = png
        const canvas = document.querySelector('canvas')
        if (width !== canvas.width || height !== canvas.height) throw Error('Reference size')
        const buffer = document.createElement('canvas')
        buffer.width = width
        buffer.height = height
        const ctx = buffer.getContext('2d')
        ctx.drawImage(png, 0, 0)
        const a = ctx.getImageData(0, 0, width, height).data
        const diff = (surface) => {
          const b = surface.getContext('2d').getImageData(0, 0, width, height).data
          let sum = 0,
            peak = 0,
            bad = 0
          for (let p = 0; p < a.length; p += 4) {
            let max = 0
            for (let ch = 0; ch < 4; ch++) {
              const d = Math.abs(a[p + ch] - b[p + ch])
              sum += d
              max = Math.max(max, d)
            }
            if (max > 8) bad++
            peak = Math.max(peak, max)
          }
          return { meanRGB: sum / (width * height * 3), max: peak, over8: bad }
        }
        return { source: diff(window.source), layers: diff(canvas) }
      }, i)
      console.log(id, JSON.stringify(delta))
      // Full-resolution draw and layer composition. Transparent edges round when split.
      if (delta.source.meanRGB > 0.2 || delta.source.over8 > 1500) errors.push(id + ' source drift')
      if (delta.layers.meanRGB > 1 || delta.layers.max > 8) errors.push(id + ' layer drift')
    }
    const bindings = await page.evaluate(async () => {
      const ui = await (await import('./kit.js')).openKit()
      const choice = await ui.choice(['son', 'kanat', 'taze'])
      const canvas = document.createElement('canvas')
      choice.draw(canvas)
      for (const item of ui.design.evolutions) {
        const card = window.illustrator.card(item.id)
        if (card.width !== 1272 || card.height !== 576) throw Error(item.id)
      }
      const hud = await ui.scene('oyun-deniz', (row) => row.scope === 'hud')
      hud.draw(canvas, { values: { 'hud.clock': '2:07' } })
      if (hud.rows.some((row) => row.id.startsWith('sahne/'))) throw Error('HUD')
      if (canvas.getContext('2d').getImageData(540, 1170, 1, 1).data[3]) throw Error('HUD alpha')
      return choice.rows
        .filter((r) => r.type === 'text' && r.id.startsWith('kart/') && r.size === 21.5)
        .map((r) => [r.text, r.transform[5]])
    })
    assert.deepEqual(bindings, [
      ['Son ışık', 262],
      ['Hafif kanat', 404],
      ['Taze güç', 546],
    ])
    await page.selectOption('#scene', 'oyun-deniz')
    await wait('oyun-deniz')
    await page.fill('input[data-key="hud.clock"]', '0:08')
    await page.uncheck('#labels')
    await page.check('#hits')
    await page.click('#reset')
    await page.waitForFunction(() => document.querySelector('#labels').checked)
    assert.equal(await page.inputValue('input[data-key="hud.clock"]'), '1:46')
    for (const [width, height] of [
      [320, 568],
      [360, 780],
      [390, 844],
      [844, 390],
      [1280, 820],
    ]) {
      await page.setViewportSize({ width, height })
      for (const selector of ['#art', '#screens']) {
        await page.click(selector)
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          selector + ' ' + width,
        )
      }
    }
    await page.click('#art')
    await page.fill('#search', 'Şıpır')
    assert((await page.locator('#results a').count()) > 0)
    assert.deepEqual(errors, [])
    console.log(screens.length + ' screens checked, ' + Object.keys(assets).length + ' assets')
  } finally {
    await browser?.close()
    server.close()
  }
}
run().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
