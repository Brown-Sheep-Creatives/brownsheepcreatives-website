/*
 * Builds the Discord server assets from the brand art:
 *   brand/discord/emoji/*.png    128×128 custom emoji (transparent)
 *   brand/discord/todo/*.png     256×256 thumbnails for the Server Guide's new-member to-dos
 *
 * Each asset is laid out in HTML with the site's own pixel fonts and drawn by Chrome, then saved
 * as a PNG. Needs Google Chrome installed (same as the prerender).
 *
 * Usage:  node scripts/make-discord-assets.mjs
 */
import { mkdir, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import { join, resolve } from 'node:path'
import { chromium } from 'playwright-core'

const OUT = 'brand/discord'
const url = (p) => pathToFileURL(resolve(p)).href

const BADGE = url('brand/export/ram-badge.png') // 861×781, transparent
const PIXEL = url('brand/export/ram-pixel-64.png') // 64×64 pixel art
const MASCOT = url('src/assets/images/mascot.webp') // 932×1400 full-body ram with flag
const NEBULA = url('src/assets/images/nebula-sandbox-3d.webp')

const font = (family, file, weight = 400) =>
  `@font-face{font-family:'${family}';src:url('${url(`src/assets/fonts/${file}`)}') format('woff2');font-weight:${weight}}`

// Brand colours (src/styles/global.css)
const C = { ink: '#17181a', steel: '#2c2e30', orange: '#ff5500', lime: '#bfff00', pink: '#ff007f', paper: '#f4efe5' }

// Chunky outlined pixel text that stays readable at Discord's small emoji size.
const label = (text, { color = C.lime, size = 34, bottom = 2, right, left, top, rotate = 0 } = {}) => {
  const pos = [
    top != null ? `top:${top}px` : `bottom:${bottom}px`,
    left != null ? `left:${left}px` : right != null ? `right:${right}px` : 'left:0;right:0;text-align:center',
  ].join(';')
  return `<div class="label" style="${pos};color:${color};font-size:${size}px;transform:rotate(${rotate}deg)">${text}</div>`
}

// Tiny pixel-art drawings as SVG: each string row is a line of pixels, '#' filled.
const pixelArt = (rows, color, { size, x, y, outline = C.ink }) => {
  const w = rows[0].length
  const h = rows.length
  const cells = rows.flatMap((r, j) => [...r].map((ch, i) => (ch === '#' ? `<rect x="${i}" y="${j}" width="1" height="1"/>` : ''))).join('')
  // Draw the shape 4 times offset in dark for an outline, then once in colour.
  const shadow = [
    [-0.35, 0],
    [0.35, 0],
    [0, -0.35],
    [0, 0.35],
  ]
    .map(([dx, dy]) => `<g transform="translate(${dx} ${dy})" fill="${outline}">${cells}</g>`)
    .join('')
  return `<svg class="art" style="left:${x}px;top:${y}px;width:${size}px;height:${(size * h) / w}px" viewBox="-0.5 -0.5 ${w + 1} ${h + 1}" shape-rendering="crispEdges">${shadow}<g fill="${color}">${cells}</g></svg>`
}

const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...']
const QUESTION = ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..']
const SPARK = ['...#...', '...#...', '..###..', '#######', '..###..', '...#...', '...#...']
const FIRE = ['...#....', '..##..#.', '..###.#.', '.######.', '.#######', '########', '########', '.######.']
const BUG = ['..#...#..', '...#.#...', '..#####..', '.###.###.', '#.##.##.#', '.###.###.', '#.##.##.#', '.###.###.', '..#...#..']

const badge = (size = 104, x = 12, y = 4) => `<img class="img" src="${BADGE}" style="left:${x}px;top:${y}px;width:${size}px">`

const emoji = {
  bsc_ram: `<img class="img" src="${BADGE}" style="left:0;top:6px;width:128px">`,
  bsc_pixel: `<img class="img pixel" src="${PIXEL}" style="left:0;top:0;width:128px">`,
  bsc_flag: `<div class="crop" style="background-image:url('${MASCOT}');background-size:174%;background-position:66% 2%"></div>`,
  bsc_gg: badge(100, 14, 0) + label('GG', { size: 44, bottom: -2 }),
  bsc_hype: badge(100, 14, 0) + pixelArt(FIRE, C.orange, { size: 40, x: 84, y: 2 }) + label('HYPE', { color: C.pink, size: 30, bottom: 0 }),
  bsc_love: badge(104, 0, 12) + pixelArt(HEART, C.pink, { size: 50, x: 76, y: 2 }),
  bsc_think: badge(104, 0, 16) + pixelArt(QUESTION, C.lime, { size: 34, x: 88, y: 0 }),
  bsc_lol: badge(100, 14, 0) + label('LOL', { color: C.lime, size: 38, bottom: -2 }),
  bsc_wip: badge(100, 14, 0) + label('WIP', { color: C.orange, size: 38, bottom: -2 }),
  bsc_shipit: badge(96, 16, 0) + label('SHIP<br>IT!', { color: C.lime, size: 26, bottom: -2 }),
  bsc_bug: badge(104, 0, 16) + pixelArt(BUG, C.lime, { size: 44, x: 82, y: 0 }),
  bsc_wow: badge(104, 0, 16) + pixelArt(SPARK, C.lime, { size: 36, x: 88, y: 0 }) + pixelArt(SPARK, C.pink, { size: 22, x: 4, y: 2 }),
}

// Server Guide to-do thumbnails: a coloured tile with the pixel ram and a word.
const tile = (bg, fg, word, extra = '') => `
  <div class="tile" style="background:${bg}">
    ${extra}
    <img class="img pixel" src="${PIXEL}" style="left:48px;top:22px;width:160px">
    <div class="tileword" style="color:${fg}">${word}</div>
  </div>`

const todo = {
  'todo-rules': tile(C.lime, C.ink, 'RULES'),
  'todo-say-hi': tile(C.pink, C.paper, 'SAY HI!'),
  'todo-news': tile(C.orange, C.ink, 'NEWS'),
  'todo-nebula': `
  <div class="tile" style="background:url('${NEBULA}') center/cover">
    <div class="tint"></div>
    <img class="img pixel" src="${PIXEL}" style="left:48px;top:22px;width:160px">
    <div class="tileword" style="color:${C.lime}">NEBULA</div>
  </div>`,
}

const css = `
${font('Silkscreen', 'silkscreen-700-latin.woff2', 700)}
html,body{margin:0;background:transparent}
.box{position:relative;overflow:hidden}
.img,.art,.label{position:absolute}
.pixel{image-rendering:pixelated}
.label{font-family:Silkscreen;font-weight:700;line-height:.9;white-space:nowrap;
  -webkit-text-stroke:7px ${C.ink};paint-order:stroke fill;letter-spacing:1px}
.crop{position:absolute;inset:0;background-repeat:no-repeat}
.tile{position:absolute;inset:0;border-radius:36px;overflow:hidden}
.tint{position:absolute;inset:0;background:linear-gradient(transparent 30%,rgba(10,12,16,.85))}
.tileword{position:absolute;left:0;right:0;bottom:22px;text-align:center;font-family:Silkscreen;font-weight:700;
  font-size:38px;line-height:1;-webkit-text-stroke:0;letter-spacing:1px}
`

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage()

async function render(dir, items, size) {
  await mkdir(`${OUT}/${dir}`, { recursive: true })
  const html = Object.entries(items)
    .map(([name, body]) => `<div class="box" id="${name}" style="width:${size}px;height:${size}px">${body}</div>`)
    .join('')
  // Loaded from a file (not setContent) so the page may read the local images and fonts.
  const tmp = join(tmpdir(), `bsc-discord-${dir}.html`)
  await writeFile(tmp, `<!doctype html><style>${css}</style>${html}`)
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' })
  await rm(tmp)
  await page.evaluate(() => document.fonts.ready)
  for (const name of Object.keys(items)) {
    const file = `${OUT}/${dir}/${name}.png`
    await page.locator(`#${name}`).screenshot({ path: file, omitBackground: true })
    const kb = (await stat(file)).size / 1024
    console.log(`${file}  ${kb.toFixed(0)} KB${kb > 256 ? '  (over Discord’s 256 KB limit!)' : ''}`)
  }
}

await render('emoji', emoji, 128)
await render('todo', todo, 256)
await browser.close()
