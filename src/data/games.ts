import catalogAsphaltRush from '../assets/images/catalog-asphalt-rush.jpg'
import catalogConcreteNightmares from '../assets/images/catalog-concrete-nightmares.jpg'
import catalogDeathBySpraypaint from '../assets/images/catalog-death-by-spraypaint.jpg'
import catalogGlitchProtocol from '../assets/images/catalog-glitch-protocol.jpg'
import catalogNeonVandals from '../assets/images/catalog-neon-vandals.jpg'
import catalogPlutosDoom from '../assets/images/catalog-plutos-doom.jpg'
import asphaltRush from '../assets/images/game-asphalt-rush.jpg'
import concreteNightmares from '../assets/images/game-concrete-nightmares.jpg'
import deathBySpraypaint from '../assets/images/game-death-by-spraypaint.jpg'

/*
 * Game content lives here so it can later be swapped for a CMS or storefront API
 * (Steam, itch.io, etc.) without touching the page components.
 */

export type GameCategory = 'action' | 'psych' | 'velocity' | 'coop'

export type Game = {
  slug: string
  title: string
  genre: string
  tags: string[]
  /** Key art used on the home page cards. */
  image: string
  /** Wide art used in the games catalog. */
  catalogImage: string
  description: string
  categories: GameCategory[]
  featured?: boolean
}

export const games: Game[] = [
  {
    slug: 'death-by-spraypaint',
    title: 'Death by Spraypaint',
    genre: 'Street Survival',
    tags: ['Action', 'Graffiti Art', 'Rogue-lite'],
    image: deathBySpraypaint,
    catalogImage: catalogDeathBySpraypaint,
    description: 'Tag walls, outrun patrols, and survive the city before the cleanup squad closes in.',
    categories: ['action'],
    featured: true,
  },
  {
    slug: 'concrete-nightmares',
    title: 'Concrete Nightmares',
    genre: 'Psychological Thriller',
    tags: ['Horror', 'Retro Glitch', 'Narrative'],
    image: concreteNightmares,
    catalogImage: catalogConcreteNightmares,
    description: 'Navigate a distorted urban maze of glitching surveillance, broken signals, and psychological dread.',
    categories: ['psych'],
    featured: true,
  },
  {
    slug: 'asphalt-rush',
    title: 'Asphalt Rush',
    genre: 'Street Racer Platformer',
    tags: ['High Speed', 'Co-op', 'Electro Soundtrack'],
    image: asphaltRush,
    catalogImage: catalogAsphaltRush,
    description: 'High-speed platforming, neon jumps, and co-op chaos through a gritty urban racing underworld.',
    categories: ['velocity', 'coop'],
    featured: true,
  },
  {
    slug: 'glitch-protocol',
    title: 'Glitch Protocol',
    genre: 'Matrix Heist Puzzle',
    tags: ['Puzzle', 'Heist'],
    image: catalogGlitchProtocol,
    catalogImage: catalogGlitchProtocol,
    description: 'Infiltrate the corporate mainframe, solve distorted logic puzzles, and escape before the system crashes.',
    categories: ['psych'],
  },
  {
    slug: 'neon-vandals',
    title: 'Neon Vandals',
    genre: 'Co-op Skate Riot',
    tags: ['Skate', 'Co-op'],
    image: catalogNeonVandals,
    catalogImage: catalogNeonVandals,
    description: 'Co-op skate chaos with neon tags, wild jumps, and a soundtrack that refuses to stay quiet.',
    categories: ['coop', 'velocity'],
  },
  {
    slug: 'plutos-doom',
    title: 'Plutos Doom',
    genre: 'Dark Synth Shooter',
    tags: ['Shooter', 'Synthwave'],
    image: catalogPlutosDoom,
    catalogImage: catalogPlutosDoom,
    description: 'Heavy synth action, dark corporate corridors, and a soundtrack that never backs down.',
    categories: ['action'],
  },
]

export const featuredGames = games.filter((game) => game.featured)

export const gameCategories: { id: GameCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All weapons' },
  { id: 'action', label: 'Action shock' },
  { id: 'psych', label: 'Psych retro' },
  { id: 'velocity', label: 'High velocity' },
  { id: 'coop', label: 'Co-op riots' },
]
