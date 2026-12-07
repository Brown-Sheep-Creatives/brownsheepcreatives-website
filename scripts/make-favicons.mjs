/*
 * Builds every site icon from public/favicon.svg:
 *   favicon.ico            16/32/48px, for old browsers and Windows shortcuts
 *   apple-touch-icon.png   180px, iPhone/iPad home screen (no border: iOS rounds the corners itself)
 *   icon-192.png, icon-512.png   Android home screen / installed app
 *   icon-maskable-512.png  Android adaptive icon (the "B" sits inside the safe zone)
 *
 * Usage:  npm run favicons   (after editing public/favicon.svg)
 */
import { readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const ORANGE = '#ff5500'
const source = await readFile('public/favicon.svg', 'utf8')

// Reuse the "B" from the favicon so every icon matches it.
const bPath = source.match(/<path id="b"[^>]*\/>/)?.[0]
if (!bPath) throw new Error('public/favicon.svg needs a <path id="b" …/> for the letter.')

/** Full-bleed orange square with the B scaled to `scale` of the icon (1 = same as the favicon). */
function appIcon(scale) {
  const offset = 32 - 32 * scale
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <rect width="64" height="64" fill="${ORANGE}"/>
    <g transform="translate(${offset} ${offset}) scale(${scale})">${bPath}</g>
  </svg>`
}

async function png(svg, size) {
  // Render the vector at high density, then downscale, for crisp edges at every size.
  return sharp(Buffer.from(svg), { density: Math.ceil((72 * size * 4) / 64) })
    .resize(size, size)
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

const icoImages = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(source, size) })))
await writeFile('public/favicon.ico', ico(icoImages))

await writeFile('public/apple-touch-icon.png', await png(appIcon(1), 180))
await writeFile('public/icon-192.png', await png(appIcon(1), 192))
await writeFile('public/icon-512.png', await png(appIcon(1), 512))
await writeFile('public/icon-maskable-512.png', await png(appIcon(0.8), 512))

console.log('Wrote favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png in public/')
