/*
 * Builds the social share preview (public/og-image.jpg, 1200×630) shown when the site
 * is linked on Discord, X, WhatsApp, LinkedIn, etc.
 *
 * Usage:  npm run og-image
 * Edit the text or background below and run it again.
 */
import sharp from 'sharp'

const WIDTH = 1200
const HEIGHT = 630
const BACKGROUND = 'src/assets/images/hero.webp'
const OUTPUT = 'public/og-image.jpg'

const TAG = 'INDEPENDENT GAME STUDIO'
const TITLE_LINES = ['WE MAKE', 'REBELLIOUS GAMES']
const SUBTITLE = 'Offline classics. Living worlds. Our own tech.'

// Colours from src/styles/global.css
const INK = '#17181a'
const LIME = '#bfff00'
const ORANGE = '#ff5500'
const PINK = '#ff007f'

const FONT = "'Arial Black', 'Arial', sans-serif"

const overlay = `
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="${INK}" stop-opacity="0.97"/>
      <stop offset="0.55" stop-color="${INK}" stop-opacity="0.85"/>
      <stop offset="1" stop-color="${INK}" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#shade)"/>

  <!-- Logo badge + studio name -->
  <rect x="72" y="64" width="64" height="64" fill="${ORANGE}" stroke="#000" stroke-width="4"/>
  <text x="104" y="114" text-anchor="middle" font-family="${FONT}" font-size="44" font-weight="900" fill="#000">B</text>
  <text x="156" y="108" font-family="${FONT}" font-size="30" font-weight="900" fill="#fff">BROWN SHEEP CREATIVES</text>

  <!-- Tag -->
  <rect x="78" y="198" width="${TAG.length * 15 + 40}" height="48" fill="#000"/>
  <rect x="72" y="192" width="${TAG.length * 15 + 40}" height="48" fill="${PINK}" stroke="#000" stroke-width="3"/>
  <text x="92" y="225" font-family="${FONT}" font-size="22" font-weight="900" fill="#fff">${TAG}</text>

  <!-- Headline -->
  ${TITLE_LINES.map(
    (line, i) =>
      `<text x="72" y="${340 + i * 88}" font-family="${FONT}" font-size="84" font-weight="900" fill="${i === 1 ? LIME : '#fff'}">${line}</text>`,
  ).join('\n  ')}

  <!-- Subtitle with lime rule -->
  <rect x="72" y="${480}" width="80" height="4" fill="${LIME}"/>
  <text x="172" y="${492}" font-family="${FONT}" font-size="26" font-weight="700" fill="#d5d8da">${SUBTITLE}</text>

  <!-- Bottom stripe -->
  <rect y="${HEIGHT - 14}" width="${WIDTH / 3}" height="14" fill="${ORANGE}"/>
  <rect x="${WIDTH / 3}" y="${HEIGHT - 14}" width="${WIDTH / 3}" height="14" fill="${LIME}"/>
  <rect x="${(WIDTH / 3) * 2}" y="${HEIGHT - 14}" width="${WIDTH / 3}" height="14" fill="${PINK}"/>
</svg>`

await sharp(BACKGROUND)
  .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'right' })
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 86 })
  .toFile(OUTPUT)

console.log(`Wrote ${OUTPUT}`)
