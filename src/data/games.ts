import catalogAsphaltRush from '../assets/images/catalog-asphalt-rush.webp'
import catalogConcreteNightmares from '../assets/images/catalog-concrete-nightmares.webp'
import catalogDeathBySpraypaint from '../assets/images/catalog-death-by-spraypaint.webp'
import catalogGlitchProtocol from '../assets/images/catalog-glitch-protocol.webp'
import catalogNeonVandals from '../assets/images/catalog-neon-vandals.webp'
import catalogPlutosDoom from '../assets/images/catalog-plutos-doom.webp'
import asphaltRush from '../assets/images/game-asphalt-rush.webp'
import concreteNightmares from '../assets/images/game-concrete-nightmares.webp'
import deathBySpraypaint from '../assets/images/game-death-by-spraypaint.webp'
import sheepRevolution from '../assets/images/game-sheep-revolution.webp'
import bunker1 from '../assets/images/bunker-1.webp'
import bunker2 from '../assets/images/bunker-2.webp'
import bunker3 from '../assets/images/bunker-3.webp'
import projectBlackSheep from '../assets/images/project-black-sheep.webp'
import { site } from '../config/site'
import type { PillarId } from './pillars'

/*
 * Game content (DUMMY DATA — replace before launch).
 * Kept in one place so it can later come from a CMS or storefront API
 * (Steam, itch.io, etc.) without touching the page components.
 */

export type GameCategory = 'action' | 'psych' | 'velocity' | 'coop'
export type GameStatus = 'out-now' | 'early-access' | 'coming-soon'
/** Premium = offline, buy-once, no updates. Live = online, keeps getting updates and seasons. */
export type GameModel = Extract<PillarId, 'premium' | 'live'>
export type Platform = 'PC' | 'PS5' | 'Xbox Series X|S' | 'Switch'

export type Game = {
  slug: string
  title: string
  genre: string
  tagline: string
  tags: string[]
  /** Key art used on the home page cards. */
  image: string
  /** Wide art used in the games catalog and game page hero. */
  catalogImage: string
  description: string
  categories: GameCategory[]
  model: GameModel
  featured?: boolean
  status: GameStatus
  releaseDate: string
  platforms: Platform[]
  ageRating: string
  players: string
  languages: string
  /** YouTube embed URL; leave empty to show the "trailer dropping soon" slate. */
  trailerUrl?: string
  features: { title: string; body: string }[]
  gallery: string[]
  stores: { label: string; href: string }[]
  pressQuotes: { quote: string; source: string; score?: string }[]
}

export const statusLabels: Record<GameStatus, string> = {
  'out-now': 'Out now',
  'early-access': 'Early access',
  'coming-soon': 'Coming soon',
}

const steam = { label: 'Wishlist on Steam', href: site.steamUrl }

export const games: Game[] = [
  {
    slug: 'death-by-spraypaint',
    model: 'premium',
    title: 'Death by Spraypaint',
    genre: 'Street Survival',
    tagline: 'Tag the city. Outrun the cleanup. Die trying.',
    tags: ['Action', 'Graffiti Art', 'Rogue-lite'],
    image: deathBySpraypaint,
    catalogImage: catalogDeathBySpraypaint,
    description: 'Tag walls, outrun patrols, and survive the city before the cleanup squad closes in.',
    categories: ['action'],
    featured: true,
    status: 'out-now',
    releaseDate: 'March 14, 2026',
    platforms: ['PC', 'PS5', 'Switch'],
    ageRating: 'PEGI 16',
    players: '1 player',
    languages: 'EN, FR, DE, ES, JP, PT-BR',
    features: [
      { title: 'Paint is your weapon', body: 'Every tag changes the map: blind cameras, mark escape routes, and turn districts into your territory.' },
      { title: 'A city that fights back', body: 'Patrol AI learns your routes. Each run reshuffles the streets, the squads, and the safe houses.' },
      { title: 'Crews and rep', body: 'Recruit writers with unique styles and climb from toy to king of the line.' },
    ],
    gallery: [catalogDeathBySpraypaint, deathBySpraypaint, bunker3, bunker2],
    stores: [steam, { label: 'PlayStation Store', href: '#' }, { label: 'Nintendo eShop', href: '#' }],
    pressQuotes: [
      { quote: "Digital trespassing. Horrible, noisy, and highly addictive.", source: 'Core Retro Reviews', score: '9.5 / 10' },
      { quote: 'The most stylish rogue-lite of the year, and it knows it.', source: 'Punk Zine Weekly', score: 'Riot pick' },
    ],
  },
  {
    slug: 'concrete-nightmares',
    model: 'premium',
    title: 'Concrete Nightmares',
    genre: 'Psychological Thriller',
    tagline: 'The city is watching. So is something else.',
    tags: ['Horror', 'Retro Glitch', 'Narrative'],
    image: concreteNightmares,
    catalogImage: catalogConcreteNightmares,
    description: 'Navigate a distorted urban maze of glitching surveillance, broken signals, and psychological dread.',
    categories: ['psych'],
    featured: true,
    status: 'early-access',
    releaseDate: 'Early access — June 2026',
    platforms: ['PC'],
    ageRating: 'PEGI 18',
    players: '1 player',
    languages: 'EN, FR, DE, JP',
    features: [
      { title: 'Signal decay', body: 'The longer you stay underground, the more the world glitches — and the more it lies to you.' },
      { title: 'No combat, no safety', body: 'Hide, misdirect, and rewire the surveillance grid to slip past things that should not exist.' },
      { title: 'Branching descent', body: 'Twelve endings shaped by what you choose to remember.' },
    ],
    gallery: [catalogConcreteNightmares, concreteNightmares, bunker1, projectBlackSheep],
    stores: [steam],
    pressQuotes: [
      { quote: 'Genuinely unsettling. I played it with the lights on and still regretted it.', source: 'Static Signal', score: '9 / 10' },
      { quote: 'A masterclass in making silence scary.', source: 'Night Shift Gaming' },
    ],
  },
  {
    slug: 'asphalt-rush',
    model: 'live',
    title: 'Asphalt Rush',
    genre: 'Street Racer Platformer',
    tagline: 'Four wheels, two friends, zero brakes.',
    tags: ['High Speed', 'Co-op', 'Electro Soundtrack'],
    image: asphaltRush,
    catalogImage: catalogAsphaltRush,
    description: 'High-speed platforming, neon jumps, and co-op chaos through a gritty urban racing underworld.',
    categories: ['velocity', 'coop'],
    featured: true,
    status: 'out-now',
    releaseDate: 'November 2, 2025',
    platforms: ['PC', 'PS5', 'Xbox Series X|S', 'Switch'],
    ageRating: 'PEGI 12',
    players: '1–4 players (online & local co-op)',
    languages: 'EN, FR, DE, ES, IT, JP, KO, PT-BR, ZH',
    features: [
      { title: 'Wall-ride everything', body: 'Billboards, rooftops, subway tunnels — if it is a surface, it is a track.' },
      { title: 'Four-player chaos', body: 'Drop-in co-op with shared boosts, tow-ropes, and very questionable teamwork.' },
      { title: '140 BPM soundtrack', body: 'Forty original electro tracks that sync to your speed.' },
    ],
    gallery: [catalogAsphaltRush, asphaltRush, catalogNeonVandals, bunker2],
    stores: [
      steam,
      { label: 'PlayStation Store', href: '#' },
      { label: 'Xbox Store', href: '#' },
      { label: 'Nintendo eShop', href: '#' },
    ],
    pressQuotes: [
      { quote: 'Pure adrenaline with a soundtrack that should be illegal.', source: 'Velocity Mag', score: '9 / 10' },
      { quote: 'The best couch co-op since couches were invented.', source: 'Couch Riot' },
    ],
  },
  {
    slug: 'glitch-protocol',
    model: 'premium',
    title: 'Glitch Protocol',
    genre: 'Matrix Heist Puzzle',
    tagline: 'Break in. Break the code. Break out.',
    tags: ['Puzzle', 'Heist'],
    image: catalogGlitchProtocol,
    catalogImage: catalogGlitchProtocol,
    description: 'Infiltrate the corporate mainframe, solve distorted logic puzzles, and escape before the system crashes.',
    categories: ['psych'],
    status: 'out-now',
    releaseDate: 'August 20, 2025',
    platforms: ['PC', 'Switch'],
    ageRating: 'PEGI 7',
    players: '1 player',
    languages: 'EN, FR, DE, ES, JP',
    features: [
      { title: 'Hack the rules', body: 'Rewrite puzzle logic itself — swap gravity, loop time, or delete the walls.' },
      { title: 'Heist planning', body: 'Scout, plan, and execute multi-stage break-ins against the megacorp.' },
      { title: '120+ handmade levels', body: 'Plus a level editor so the pack can make more.' },
    ],
    gallery: [catalogGlitchProtocol, bunker1, catalogPlutosDoom],
    stores: [steam, { label: 'Nintendo eShop', href: '#' }],
    pressQuotes: [{ quote: 'Clever enough to make you feel like a genius, mean enough to keep you humble.', source: 'Logic Bomb' }],
  },
  {
    slug: 'neon-vandals',
    model: 'live',
    title: 'Neon Vandals',
    genre: 'Co-op Skate Riot',
    tagline: 'Grind the rails. Paint the city. Bring friends.',
    tags: ['Skate', 'Co-op'],
    image: catalogNeonVandals,
    catalogImage: catalogNeonVandals,
    description: 'Co-op skate chaos with neon tags, wild jumps, and a soundtrack that refuses to stay quiet.',
    categories: ['coop', 'velocity'],
    status: 'coming-soon',
    releaseDate: 'Q2 2027',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    ageRating: 'Rating pending',
    players: '1–4 players (online co-op)',
    languages: 'EN, FR, DE, ES, JP, PT-BR',
    features: [
      { title: 'Combo the skyline', body: 'Chain grinds, wallrides and tags into city-spanning combos.' },
      { title: 'Crew sessions', body: 'Four skaters, one city, shared score — and shared blame.' },
      { title: 'Build your spot', body: 'Drop ramps and rails anywhere to make the city your park.' },
    ],
    gallery: [catalogNeonVandals, catalogAsphaltRush, bunker2],
    stores: [steam],
    pressQuotes: [{ quote: 'The skate game we have been waiting a decade for.', source: 'Grind Report' }],
  },
  {
    slug: 'plutos-doom',
    model: 'premium',
    title: 'Plutos Doom',
    genre: 'Dark Synth Shooter',
    tagline: 'Turn it up until the walls bleed.',
    tags: ['Shooter', 'Synthwave'],
    image: catalogPlutosDoom,
    catalogImage: catalogPlutosDoom,
    description: 'Heavy synth action, dark corporate corridors, and a soundtrack that never backs down.',
    categories: ['action'],
    status: 'coming-soon',
    releaseDate: 'Q4 2026',
    platforms: ['PC', 'PS5'],
    ageRating: 'Rating pending',
    players: '1 player',
    languages: 'EN, FR, DE, ES, JP',
    trailerUrl: '',
    features: [
      { title: 'Rhythm-fueled gunplay', body: 'Shoot on the beat for damage multipliers that turn every fight into a set.' },
      { title: 'Corporate hellscape', body: 'Tear through 30 floors of a megacorp tower, each one a new genre of synth.' },
      { title: 'Build your sound', body: 'Unlock modules that remix the soundtrack and your arsenal at the same time.' },
    ],
    gallery: [catalogPlutosDoom, sheepRevolution, bunker1],
    stores: [steam],
    pressQuotes: [{ quote: 'If DOOM and a synth festival had a very loud baby.', source: 'Bass Drop Daily' }],
  },
]

export const gameModelLabels: Record<GameModel, string> = {
  premium: 'Premium · Offline',
  live: 'Live service',
}

export const featuredGames = games.filter((game) => game.featured)

export function getGame(slug: string | undefined) {
  return games.find((game) => game.slug === slug)
}

export const gameCategories: { id: GameCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All weapons' },
  { id: 'action', label: 'Action shock' },
  { id: 'psych', label: 'Psych retro' },
  { id: 'velocity', label: 'High velocity' },
  { id: 'coop', label: 'Co-op riots' },
]
