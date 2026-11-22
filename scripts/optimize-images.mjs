/*
 * Converts every .jpg / .jpeg / .png in src/assets/images to a smaller .webp
 * (max 1600px wide, quality 80) and deletes the original.
 *
 * Usage:  npm run images
 * Then update the imports in the code from ".jpg" to ".webp".
 */
import { readdir, stat, unlink } from 'node:fs/promises'
import { extname, join } from 'node:path'
import sharp from 'sharp'

const DIR = 'src/assets/images'
const MAX_WIDTH = 1600
const QUALITY = 80

const files = (await readdir(DIR)).filter((file) => /\.(jpe?g|png)$/i.test(file))
if (files.length === 0) {
  console.log('No .jpg/.png images to convert.')
}

let before = 0
let after = 0
for (const file of files) {
  const input = join(DIR, file)
  const output = join(DIR, file.slice(0, -extname(file).length) + '.webp')
  await sharp(input).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(output)
  const [a, b] = [(await stat(input)).size, (await stat(output)).size]
  before += a
  after += b
  await unlink(input)
  console.log(`${file.padEnd(36)} ${(a / 1024).toFixed(0).padStart(5)} KB → ${(b / 1024).toFixed(0).padStart(4)} KB`)
}
if (files.length) {
  console.log(`\nTotal: ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`)
}
