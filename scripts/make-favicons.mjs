/*
 * Builds every site icon from the astronaut-ram logo (run `npm run brand` first):
 *   favicon.svg            the 32×32 pixel ram as crisp SVG squares (modern browsers' tab icon)
 *   favicon.ico            16/32/48px, for old browsers and Windows shortcuts
 *   apple-touch-icon.png   180px, iPhone/iPad home screen
 *   icon-192.png, icon-512.png   Android home screen / installed app
 *   icon-maskable-512.png  Android adaptive icon (ram inside the safe zone)
 *
 * Small sizes use the pixel-art ram (readable in a browser tab); big home-screen
 * icons use the full illustrated ram badge on the site's dark ink colour.
 *
 * Usage:  npm run favicons
 */
import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const INK = '#17181a'
const PIXEL_32 = 'brand/export/ram-pixel-32.png'
const PIXEL_48 = 'brand/export/ram-pixel-48.png'
const PIXEL_64 = 'brand/export/ram-pixel-64.png'
const BADGE = 'brand/export/ram-badge.png'

/** Pixel art → SVG of squares (one rect per horizontal run of the same colour). */
async function pixelSvg(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  const hex = (i) => '#' + [0, 1, 2].map((k) => data[i + k].toString(16).padStart(2, '0')).join('')
  const rects = []
  for (let y = 0; y < height; y++) {
    let x = 0
    while (x < width) {
      const i = (y * width + x) * 4
      if (data[i + 3] < 128) {
        x++
        continue
      }
      const colour = hex(i)
      let run = 1
      while (x + run < width) {
        const j = (y * width + x + run) * 4
        if (data[j + 3] < 128 || hex(j) !== colour) break
        run++
      }
      rects.push(`<rect x="${x}" y="${y}" width="${run}" height="1" fill="${colour}"/>`)
      x += run
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">${rects.join('')}</svg>\n`
}

/** The ram badge centred on an ink square, taking up `fill` of the width. */
async function appIcon(size, fill) {
  const art = await sharp(BADGE)
    .resize(Math.round(size * fill), Math.round(size * fill), { fit: 'inside' })
    .png()
    .toBuffer()
  return sharp({ create: { width: size, height: size, channels: 4, background: INK } })
    .composite([{ input: art, gravity: 'center' }])
    .png()
    .toBuffer()
}

/** An .ico file is a small header plus PNG images; modern Windows and browsers read PNG entries. */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, data }, i) => {
    const entry = 6 + 16 * i
    header.writeUInt8(size >= 256 ? 0 : size, entry) // width
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1) // height
    header.writeUInt8(0, entry + 2) // palette
    header.writeUInt8(0, entry + 3) // reserved
    header.writeUInt16LE(1, entry + 4) // colour planes
    header.writeUInt16LE(32, entry + 6) // bits per pixel
    header.writeUInt32LE(data.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...images.map((image) => image.data)])
}

await writeFile('public/favicon.svg', await pixelSvg(PIXEL_32))

await writeFile(
  'public/favicon.ico',
  ico([
    { size: 16, data: await sharp(PIXEL_64).resize(16, 16, { kernel: 'lanczos3' }).png().toBuffer() },
    { size: 32, data: await sharp(PIXEL_32).png().toBuffer() },
    { size: 48, data: await sharp(PIXEL_48).png().toBuffer() },
  ]),
)

await writeFile('public/apple-touch-icon.png', await appIcon(180, 0.84))
await writeFile('public/icon-192.png', await appIcon(192, 0.86))
await writeFile('public/icon-512.png', await appIcon(512, 0.86))
await writeFile('public/icon-maskable-512.png', await appIcon(512, 0.62))

console.log('Wrote favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png in public/')
