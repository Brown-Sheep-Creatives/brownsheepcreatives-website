import underConstruction from '../assets/images/under-construction.webp'
import type { PillarId } from './pillars'

/*
 * The studio's games. Kept in one place so it can later come from a CMS or storefront API
 * (Steam, itch.io, etc.) without touching the page components.
 *
 * Nothing is announced yet: games in development are shown by codename only, with the
 * under-construction art. Don't add a real name, genre, platform or date until it's public.
 */

export type GameStatus = 'in-development'
/** Premium = offline, buy-once, no updates. Live = online, keeps getting updates and seasons. */
export type GameModel = Extract<PillarId, 'premium' | 'live'>

export type Game = {
  /** Used for the card's #anchor on the Games page, e.g. /games#project-01. */
  slug: string
  /** Codename shown until the real name is announced. */
  title: string
  model: GameModel
  status: GameStatus
  image: string
  imageAlt: string
}

export const statusLabels: Record<GameStatus, string> = {
  'in-development': 'In development',
}

export const gameModelLabels: Record<GameModel, string> = {
  premium: 'Premium · Offline',
  live: 'Live service',
}

export const games: Game[] = [
  {
    slug: 'project-01',
    title: 'Project 01',
    model: 'premium',
    status: 'in-development',
    image: underConstruction,
    imageAlt: 'Yellow "under construction" tape: this game is still being built',
  },
]

export function getGame(slug: string | undefined) {
  return games.find((game) => game.slug === slug)
}
