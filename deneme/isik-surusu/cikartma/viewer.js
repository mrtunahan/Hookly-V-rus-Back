import { openKit } from './kit.js'
const el = (id) => document.getElementById(id)
const element = (tag, props = {}) => Object.assign(document.createElement(tag), props)
const report = (e) => {
  el('error').textContent = e.message
}
const canvas = document.querySelector('canvas')
const kit = await openKit().catch((e) => {
  report(e)
  throw e
})
const { catalog, design } = kit
const title = (id) => {
  const [group, key] = id.split('-')
  if (group === 'karakter') return 'Karakter · ' + design.heroes.find((h) => h.pic === key).name
  if (group === 'harita' || group === 'oyun')
    return (group === 'oyun' ? 'Oyun · ' : 'Harita · ') + design.maps.find((m) => m.id === key).name
  if (group === 'evrim') return 'Evrim · ' + key
  if (group === 'rehber') return 'Nasıl oynanır · ' + key
  return { 'ana-menu': 'Ana menü', zafer: 'Zafer', yenilgi: 'Yenilgi' }[id]
}
const picker = el('scene')
catalog.screens.forEach((id, i) => picker.add(new Option(i + 1 + '  ' + title(id), id)))
let version = 0
let active, values, hidden
function render() {
  if (active)
    active.draw(canvas, {
      values,
      visible: (row, index) => !hidden.has(index) && (el('labels').checked || row.type !== 'text'),
    })
}
function item(row, index) {
  const line = element('div', { className: 'layer' })
  const label = element('label')
  const toggle = element('input', { type: 'checkbox', checked: true })
  toggle.onchange = () => {
    if (toggle.checked) hidden.delete(index)
    else hidden.add(index)
    render()
  }
  label.append(toggle)
  line.append(label)
  const name = element('span')
  if (row.asset) {
    const src = kit.resource(row.asset)
    const link = element('a', {
      textContent: 'WebP ↓',
      href: src,
      download: row.asset.replaceAll('/', '-') + '.webp',
    })
    label.append(element('img', { src, alt: '' }))
    name.textContent = row.asset
    name.append(element('small', { textContent: row.box ? row.box.join(' · ') : 'Doku' }))
    line.append(link)
  } else {
    name.textContent = row.bind
    name.append(element('small', { textContent: row.size + ' px · ' + row.weight + ' · ' + row.color }))
    const input = element('input', { type: 'text', value: row.text })
    input.setAttribute('aria-label', row.bind)
    input.dataset.key = row.bind
    input.oninput = () => {
      values[row.bind] = input.value
      for (const box of el('layers').querySelectorAll('input[type=text]'))
        if (box.dataset.key === row.bind && box !== input) box.value = input.value
      render()
    }
    line.append(input)
  }
  label.append(name)
  return line
}
async function select() {
  const id = picker.value
  const request = ++version
  const scene = await kit.scene(id)
  if (request !== version) return
  active = scene
  values = {}
  hidden = new Set()
  el('labels').checked = true
  el('recipe').href = 'ekran/' + id + '.json'
  el('layers').replaceChildren(...scene.rows.map(item))
  el('layers').scrollTop = 0
  el('bounds').replaceChildren(
    ...scene.targets.map(({ action, rect: [x, y, w, h] }) => {
      const box = element('div', { title: action })
      Object.assign(box.style, {
        left: x / 3.6 + '%',
        top: y / 7.8 + '%',
        width: w / 3.6 + '%',
        height: h / 7.8 + '%',
      })
      return box
    }),
  )
  history.replaceState(null, '', '#' + id)
  canvas.dataset.scene = id
  render()
}
picker.onchange = el('reset').onclick = () => select().catch(report)
el('labels').onchange = render
el('hits').onchange = () => {
  el('bounds').hidden = !el('hits').checked
}
for (const [id, dir] of [
  ['next', 1],
  ['prev', -1],
]) {
  el(id).onclick = () => {
    picker.selectedIndex = (picker.selectedIndex + dir + picker.length) % picker.length
    picker.onchange()
  }
}
const ids = Object.keys(catalog.assets).sort()
const category = el('category')
category.add(new Option('Tüm gruplar', ''))
for (const name of new Set(ids.map((id) => id.split('/')[0]))) category.add(new Option(name, name + '/'))
function gallery() {
  const query = el('search')
    .value.toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ı', 'i')
  const matches = ids.filter((id) => id.startsWith(category.value) && id.includes(query))
  el('count').textContent = matches.length + ' parça'
  el('results').replaceChildren(
    ...matches.map((id) => {
      const { width, height } = catalog.assets[id]
      const href = kit.resource(id)
      const a = element('a', { href, download: id.replaceAll('/', '-') + '.webp' })
      const tile = element('div')
      tile.append(element('img', { src: href, alt: '', loading: 'lazy' }))
      a.append(tile, id, element('small', { textContent: width + ' × ' + height + ' · WebP ↓' }))
      return a
    }),
  )
}
el('search').oninput = category.onchange = gallery
function switchTo(list) {
  el('explorer').hidden = list
  el('catalog').hidden = !list
  el('art').setAttribute('aria-pressed', String(list))
  el('screens').setAttribute('aria-pressed', String(!list))
  if (list) gallery()
}
el('screens').onclick = () => switchTo(false)
el('art').onclick = () => switchTo(true)
if (catalog.screens.includes(location.hash.slice(1))) picker.value = location.hash.slice(1)
await select().catch(report)
