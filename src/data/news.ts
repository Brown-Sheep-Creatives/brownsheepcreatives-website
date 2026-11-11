import bunker1 from '../assets/images/bunker-1.jpg'
import bunker2 from '../assets/images/bunker-2.jpg'
import catalogAsphaltRush from '../assets/images/catalog-asphalt-rush.jpg'
import catalogConcreteNightmares from '../assets/images/catalog-concrete-nightmares.jpg'
import catalogPlutosDoom from '../assets/images/catalog-plutos-doom.jpg'
import projectBlackSheep from '../assets/images/project-black-sheep.jpg'

/*
 * News & devlogs (DUMMY DATA — replace before launch, or load from a CMS).
 * Body is a list of blocks so a CMS rich-text field can map onto it later.
 */

export type NewsCategory = 'announcement' | 'devlog' | 'update' | 'studio'

export type NewsBlock = { type: 'p'; text: string } | { type: 'h2'; text: string } | { type: 'quote'; text: string }

export type NewsPost = {
  slug: string
  title: string
  excerpt: string
  category: NewsCategory
  date: string // ISO yyyy-mm-dd
  author: string
  image: string
  /** Related game slug, if any. */
  game?: string
  body: NewsBlock[]
}

export const newsCategoryLabels: Record<NewsCategory, string> = {
  announcement: 'Announcement',
  devlog: 'Devlog',
  update: 'Patch notes',
  studio: 'Studio',
}

export const newsPosts: NewsPost[] = [
  {
    slug: 'project-black-sheep-revealed',
    title: 'Project Black Sheep is real, and it is coming Q4 2026',
    excerpt: 'Our biggest riot yet steps out of the shadows. Here is what we can tell you (and what we absolutely cannot).',
    category: 'announcement',
    date: '2026-10-18',
    author: 'SHEEP_01 // BUCK',
    image: projectBlackSheep,
    body: [
      { type: 'p', text: 'For two years we have been building something in the basement we were not allowed to talk about. Today the tape comes off: Project Black Sheep is our first open-city action game, and it lands Q4 2026.' },
      { type: 'h2', text: 'What we can say' },
      { type: 'p', text: 'It is set in a city that rewrites itself every night. You are a member of a crew that refuses to be erased. Everything you paint stays painted — for everyone.' },
      { type: 'quote', text: 'We wanted a city that remembers you. Not your score — your mark.' },
      { type: 'h2', text: 'What comes next' },
      { type: 'p', text: 'A first gameplay trailer drops later this year. Join the mailing pack and the Discord to get early access to closed playtests.' },
    ],
  },
  {
    slug: 'asphalt-rush-update-2-0',
    title: 'Asphalt Rush 2.0: four-player tow-ropes and a night district',
    excerpt: 'The biggest free update so far adds a whole new district, tow-rope co-op and 12 new tracks on the soundtrack.',
    category: 'update',
    date: '2026-09-30',
    author: 'SHEEP_05 // SABOTAGE',
    image: catalogAsphaltRush,
    game: 'asphalt-rush',
    body: [
      { type: 'p', text: 'Update 2.0 is live on every platform. It is free, it is loud, and it adds the most requested feature in the Discord: tow-ropes.' },
      { type: 'h2', text: 'Highlights' },
      { type: 'p', text: 'New Neon Night district with 18 routes. Tow-rope co-op for up to four players. Twelve new electro tracks. Photo mode with stickers.' },
      { type: 'h2', text: 'Fixes' },
      { type: 'p', text: 'Fixed a bug where wall-riding a billboard could launch you into orbit. Mostly fixed. Some of you liked it.' },
    ],
  },
  {
    slug: 'devlog-making-silence-scary',
    title: 'Devlog #7: making silence scary in Concrete Nightmares',
    excerpt: 'Our sound team on why the scariest thing in the game is the moment the music stops.',
    category: 'devlog',
    date: '2026-09-12',
    author: 'SHEEP_03 // DISCO',
    image: catalogConcreteNightmares,
    game: 'concrete-nightmares',
    body: [
      { type: 'p', text: 'Horror games love a jump scare. We wanted the opposite: a game where you start to dread quiet.' },
      { type: 'h2', text: 'Building dread' },
      { type: 'p', text: 'Every room has a hidden ambience layer that slowly drops out of phase with the music. Players do not notice it consciously — they just start to feel wrong.' },
      { type: 'quote', text: 'The scariest sound is the one you expected and did not hear.' },
      { type: 'p', text: 'Early access players will hear the full system in the June update.' },
    ],
  },
  {
    slug: 'plutos-doom-first-look',
    title: 'First look: Plutos Doom turns gunfights into a DJ set',
    excerpt: 'Rhythm-fueled shooting, a 30-floor megacorp tower and a soundtrack you remix by playing.',
    category: 'announcement',
    date: '2026-08-21',
    author: 'SHEEP_02 // ROXY',
    image: catalogPlutosDoom,
    game: 'plutos-doom',
    body: [
      { type: 'p', text: 'Plutos Doom is our love letter to synth music and shooters that do not apologise. Shoot on the beat and your damage multiplies.' },
      { type: 'p', text: 'Wishlist it now on Steam — it helps more than you know.' },
    ],
  },
  {
    slug: 'we-are-hiring-2026',
    title: 'We are hiring: three outlaws wanted',
    excerpt: 'Engine coder, stencil designer, synth trash sounder. No neckties. Remote-friendly.',
    category: 'studio',
    date: '2026-07-04',
    author: 'SHEEP_04 // SPIKE',
    image: bunker2,
    body: [
      { type: 'p', text: 'The pack is growing. We are looking for three people who care more about the feel of a jump than the shape of a spreadsheet.' },
      { type: 'p', text: 'All roles are listed on The Pack page. Remote-friendly, flexible hours, unlimited arcade tokens.' },
    ],
  },
  {
    slug: 'inside-the-bunker',
    title: 'Inside the bunker: how six people ship three games',
    excerpt: 'Small team, loud ideas. A look at how we work, what we refuse to do, and why we stay independent.',
    category: 'studio',
    date: '2026-06-15',
    author: 'SHEEP_01 // BUCK',
    image: bunker1,
    body: [
      { type: 'p', text: 'People ask how a team this small ships this much. The honest answer: we say no to almost everything.' },
      { type: 'h2', text: 'Our rules' },
      { type: 'p', text: 'No crunch. No microtransactions. No meetings that could have been a Discord message. Every Friday is playtest day.' },
    ],
  },
]

/** Newest first. */
export const sortedNews = [...newsPosts].sort((a, b) => b.date.localeCompare(a.date))

export function getPost(slug: string | undefined) {
  return newsPosts.find((post) => post.slug === slug)
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()
}
