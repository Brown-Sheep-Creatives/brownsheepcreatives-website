/*
 * Builds the logo set from brand/source/logo-original.jpg (ram on a flat dark background):
 *   brand/export/logo-full.png         whole logo, transparent background
 *   brand/export/ram-badge.png         just the ram sticker, transparent
 *   brand/export/bsc-wordmark-white.png / -black.png   the lettering only
 *   brand/export/ram-pixel-{32,48,64}.png   pixel-art icon (+ @512 crisp upscales)
 *
 * Usage:  npm run brand
 */
import sharp from 'sharp'

const SRC = 'brand/source/logo-original.jpg'
const OUT = 'brand/export'
const BG = [10, 14, 23] // the flat navy behind the artwork
const BG_TOLERANCE = 30 // colour distance still counted as background
const TEXT_TOP = 930 // rows from here down are the lettering

const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const rgb = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]]
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
const WHITE_DIST = dist([255, 255, 255], BG)

// 1) Find the background. The artwork's black line art is the same colour as the background, so a
//    plain colour fill leaks inside. Instead: take the bright pixels (the white sticker outline and the
//    suit), grow them a few pixels to close small gaps, and flood-fill from the edges around that wall.
const GROW = 12
const bright = new Uint8Array(W * TEXT_TOP)
for (let i = 0; i < W * TEXT_TOP; i++) if (dist(rgb(i), BG) > 90) bright[i] = 1
const wall = new Uint8Array(W * TEXT_TOP)
for (let y = 0; y < TEXT_TOP; y++)
  for (let x = 0; x < W; x++) {
    if (!bright[y * W + x]) continue
    for (let dy = -GROW; dy <= GROW; dy++)
      for (let dx = -GROW; dx <= GROW; dx++) {
        const nx = x + dx
        const ny = y + dy
        if (nx >= 0 && nx < W && ny >= 0 && ny < TEXT_TOP && dx * dx + dy * dy <= GROW * GROW) wall[ny * W + nx] = 1
      }
  }
const outside = new Uint8Array(W * H)
const stack = []
for (let x = 0; x < W; x++) stack.push(x, (TEXT_TOP - 1) * W + x)
for (let y = 0; y < TEXT_TOP; y++) stack.push(y * W, y * W + W - 1)
while (stack.length) {
  const i = stack.pop()
  if (outside[i] || wall[i]) continue
  outside[i] = 1
  const x = i % W
  const y = (i / W) | 0
  if (x > 0) stack.push(i - 1)
  if (x < W - 1) stack.push(i + 1)
  if (y > 0) stack.push(i - W)
  if (y < TEXT_TOP - 1) stack.push(i + W)
}
// Background = outside the wall, plus the dark ring inside the grown wall that touches it.
const isBg = new Uint8Array(W * H)
for (let i = 0; i < W * TEXT_TOP; i++) if (outside[i]) isBg[i] = 1
for (let pass = 0; pass < GROW + 1; pass++) {
  const next = isBg.slice()
  for (let i = 0; i < W * TEXT_TOP; i++) {
    if (isBg[i] || dist(rgb(i), BG) > BG_TOLERANCE) continue
    const x = i % W
    const y = (i / W) | 0
    if ((x > 0 && isBg[i - 1]) || (x < W - 1 && isBg[i + 1]) || (y > 0 && isBg[i - W]) || (y < TEXT_TOP - 1 && isBg[i + W]))
      next[i] = 1
  }
  isBg.set(next)
}

// 2) RGBA output. Edge pixels next to the background get soft alpha so there's no dark fringe.
const out = Buffer.alloc(W * H * 4)
const nearBg = (i) => {
  const x = i % W
  const y = (i / W) | 0
  for (let dy = -2; dy <= 2; dy++)
    for (let dx = -2; dx <= 2; dx++) {
      const nx = x + dx
      const ny = y + dy
      if (nx >= 0 && nx < W && ny >= 0 && ny < TEXT_TOP && isBg[ny * W + nx]) return true
    }
  return false
}
for (let i = 0; i < W * H; i++) {
  const [r, g, b] = rgb(i)
  const y = (i / W) | 0
  let a = 255
  let c = [r, g, b]
  if (y >= TEXT_TOP) {
    // Lettering: white text on the dark background, alpha from brightness
    a = Math.round(Math.min(1, Math.max(0, dist(c, BG) / WHITE_DIST)) * 255)
    c = [255, 255, 255]
  } else if (isBg[i]) {
    a = 0
  } else if (nearBg(i)) {
    const t = Math.min(1, dist(c, BG) / WHITE_DIST)
    a = Math.round(t * 255)
    // un-mix the background so the edge colour stays clean
    if (t > 0) c = c.map((v, k) => Math.round(Math.min(255, Math.max(0, (v - BG[k] * (1 - t)) / t))))
  }
  out.set([...c, a], i * 4)
}
const full = sharp(out, { raw: { width: W, height: H, channels: 4 } })
const fullPng = await full.png().toBuffer()
await sharp(fullPng).trim({ threshold: 1 }).png().toFile(`${OUT}/logo-full.png`)

// 3) Ram badge = artwork rows only, trimmed.
const badge = await sharp(fullPng)
  .extract({ left: 0, top: 0, width: W, height: TEXT_TOP })
  .png()
  .toBuffer()
  .then((b) => sharp(b).trim({ threshold: 1 }).png().toBuffer())
await sharp(badge).toFile(`${OUT}/ram-badge.png`)

// 4) Lettering in white and black.
const text = await sharp(fullPng)
  .extract({ left: 0, top: TEXT_TOP, width: W, height: H - TEXT_TOP })
  .png()
  .toBuffer()
  .then((b) => sharp(b).trim({ threshold: 1 }).png().toBuffer())
await sharp(text).toFile(`${OUT}/bsc-wordmark-white.png`)
await sharp(text).negate({ alpha: false }).png().toFile(`${OUT}/bsc-wordmark-black.png`)

// 5) Pixel-art icon: helmet + horns only (the suit is noise at small sizes), shrunk to a pixel grid,
//    punchier colours, a limited palette, hard alpha and a 1px dark outline so it pops on any background.
const HEAD_HEIGHT = 640 // badge rows that hold the helmet and horns
const badgeMeta = await sharp(badge).metadata()
const head = await sharp(badge).extract({ left: 0, top: 0, width: badgeMeta.width, height: HEAD_HEIGHT }).png().toBuffer()
const pad = badgeMeta.width - HEAD_HEIGHT
const square = await sharp(head)
  .extend({ top: Math.floor(pad / 2), bottom: Math.ceil(pad / 2), background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer()
for (const [size, colours] of [
  [32, 16],
  [48, 20],
  [64, 16],
]) {
  const px = await sharp(square)
    .resize(size, size, { kernel: 'lanczos3' })
    .modulate({ saturation: 1.2 })
    .linear(1.15, -12)
    .raw()
    .toBuffer()
  for (let i = 3; i < px.length; i += 4) px[i] = px[i] > 120 ? 255 : 0
  const outlined = Buffer.from(px)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4
      if (px[i + 3]) continue
      const touches = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].some(([dx, dy]) => {
        const nx = x + dx
        const ny = y + dy
        return nx >= 0 && ny >= 0 && nx < size && ny < size && px[(ny * size + nx) * 4 + 3]
      })
      if (touches) outlined.set([10, 10, 14, 255], i)
    }
  const pixel = await sharp(outlined, { raw: { width: size, height: size, channels: 4 } })
    .png({ palette: true, colours, dither: 0 })
    .toBuffer()
  await sharp(pixel).toFile(`${OUT}/ram-pixel-${size}.png`)
  await sharp(pixel).resize(512, 512, { kernel: 'nearest' }).png().toFile(`${OUT}/ram-pixel-${size}@512.png`)
}

console.log('Brand files written to', OUT)
