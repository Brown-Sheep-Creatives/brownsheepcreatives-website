import { authors } from './team'
import nebulaAssetBrowser from '../assets/images/nebula-asset-browser.webp'
import nebulaEditor from '../assets/images/nebula-editor.webp'
import nebulaSandbox from '../assets/images/nebula-sandbox-3d.webp'
import helloCover from '../assets/images/news-hello-cover.webp'

/*
 * News & devlogs (real posts only; newest is picked automatically). Add a post by adding an entry to newsPosts.
 * Body is a list of blocks so a CMS rich-text field can map onto it later.
 */

export type NewsCategory = 'announcement' | 'devlog' | 'update' | 'studio'

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  /** A picture in the post. width/height are the image's pixel size (stops the text jumping while it loads). */
  | { type: 'image'; src: string; alt: string; width: number; height: number; caption?: string }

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
  /** Box at the end of the post pointing to another page of the site (e.g. the Nebula page). */
  related?: { label: string; title: string; to: string; button: string }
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
    slug: 'hello-were-brown-sheep-creatives',
    title: 'Hello, we’re Brown Sheep Creatives',
    excerpt: 'A brand-new indie studio, two co-founders and three things we’re building. This is where the story starts.',
    category: 'studio',
    date: '2026-12-13',
    author: authors.founder2,
    image: helloCover,
    related: { label: 'The three pillars', title: 'What we do', to: '/what-we-do', button: 'See what we do' },
    body: [
      {
        type: 'p',
        text: 'Hi. We’re Brown Sheep Creatives, a brand-new independent game studio. There’s no game on the shelf yet, no trailer and no launch date. This is the first page of the story, and we’d like you to read along from the start.',
      },
      { type: 'h2', text: 'Who we are' },
      {
        type: 'p',
        text: 'Right now the studio is two people: Sayandeep Patra, our CEO, and Agnik Karan, our COO. We’re the co-founders, and at this size everyone does a bit of everything.',
      },
      { type: 'h2', text: 'What we’re building' },
      { type: 'p', text: 'We’re building three things, and they fit together.' },
      {
        type: 'p',
        text: 'Premium games: complete offline experiences. Buy once, own it, play it forever, with no store inside the game and nothing held back for later.',
      },
      {
        type: 'p',
        text: 'Live-service games: online worlds that keep growing after launch, with new seasons, events and features shaped together with the people who play them.',
      },
      {
        type: 'p',
        text: 'Our own platform and tools, starting with Nebula: a game engine we’re writing from scratch in C++. It already has a visual editor, 3D and 2D rendering, physics and scripting, and it’s what our games will run on.',
      },
      { type: 'quote', text: 'Some games should just be finished. Others should never stop. We want to make both.' },
      { type: 'h2', text: 'How we’ll do it' },
      {
        type: 'p',
        text: 'In the open. We’d rather show the work while it’s rough than polish it in secret. This devlog is where that happens: what we’re building, what goes wrong, and what we learn along the way.',
      },
      {
        type: 'p',
        text: 'The first devlog is already up. Meet Nebula explains what our engine can do today and why we decided to build our own.',
      },
      { type: 'h2', text: 'Come along' },
      {
        type: 'p',
        text: 'Join our Discord to see work in progress first, follow the devlog with the RSS feed on the News page, or just check back here. Thanks for being here this early. It means more than you think.',
      },
    ],
  },
  {
    slug: 'meet-nebula',
    title: 'Meet Nebula: why we’re building our own engine',
    excerpt:
      'A game engine written from scratch in C++. Here is what Nebula is, what it can already do, and why we chose the hard way.',
    category: 'devlog',
    date: '2026-12-13',
    author: authors.founder2,
    image: nebulaEditor,
    related: { label: 'Our engine', title: 'Nebula', to: '/nebula', button: 'Meet Nebula' },
    body: [
      {
        type: 'p',
        text: 'Most small studios pick an engine off the shelf and start making games. We decided to write our own. It’s called Nebula, and it’s what our games will be built on.',
      },
      { type: 'h2', text: 'What Nebula is' },
      {
        type: 'p',
        text: 'Nebula is a game engine and a visual editor, written from scratch in C++. It draws with OpenGL 4.1, runs the game world on an entity component system (EnTT), builds its editor with Dear ImGui, and uses SDL2 for windows, input and audio.',
      },
      {
        type: 'p',
        text: 'Scenes save as plain JSON files: the object hierarchy, every component and every script setting. That means we can read them, compare versions and fix them by hand when something breaks.',
      },
      {
        type: 'image',
        src: nebulaSandbox,
        alt: 'The 3D Sandbox scene in Nebula: a cube, torus, sphere and pyramid lit by a sun and two coloured point lights.',
        width: 1600,
        height: 614,
        caption: 'The 3D Sandbox scene: one sun, two point lights and Blinn-Phong materials.',
      },
      { type: 'h2', text: 'What it can do today' },
      {
        type: 'p',
        text: 'It’s early, but it’s already a real editor. The scene hierarchy, inspector, asset browser and console sit docked in one window. Click any object in the 3D view to select it, then move, rotate and scale it with a gizmo. Behaviour scripts attach to objects, and their settings can be tweaked live in the inspector.',
      },
      {
        type: 'p',
        text: 'On the rendering side there’s a 3D renderer with Blinn-Phong materials, directional and point lights and atmospheric fog, and a 2D side with batched sprites, bitmap fonts, frame animation and particles. Physics, audio, an event bus and a multithreaded job system run underneath.',
      },
      {
        type: 'image',
        src: nebulaAssetBrowser,
        alt: 'The Nebula asset browser showing meshes and materials from the Aether Station scene as thumbnails.',
        width: 1047,
        height: 200,
        caption: 'The asset browser, with meshes and materials from our Aether Station test scene.',
      },
      { type: 'h2', text: 'Why build our own?' },
      {
        type: 'p',
        text: 'Off-the-shelf engines are amazing, and they’re built for everyone. We want an engine built for the games we want to make, where nothing sits between an idea and the screen that we can’t open up and change.',
      },
      {
        type: 'p',
        text: 'It’s slower at the start. We know. In return we understand every system, we fix our own bugs, and we get to build tools around the way we actually work.',
      },
      { type: 'quote', text: 'If something in Nebula gets in our way, we can change it. That’s the whole point.' },
      { type: 'h2', text: 'What’s next' },
      {
        type: 'p',
        text: 'Nebula is still in development. We test it in three sandbox scenes: Aether Station, a 3D Sandbox full of lights and shapes, and an empty scene for starting fresh. As it grows, we’ll write here about the problems we hit and how we solved them.',
      },
      {
        type: 'p',
        text: 'The Nebula page has the full feature list and more screenshots. Work in progress shows up on our Discord first.',
      },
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
