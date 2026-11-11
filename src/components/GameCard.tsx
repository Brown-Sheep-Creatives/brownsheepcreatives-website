import airplay from '../assets/icons/airplay.svg'
import gamepad from '../assets/icons/gamepad.svg'
import { Link } from 'react-router'
import { site } from '../config/site'
import type { Game } from '../data/games'
import { track } from '../services/analytics'
import Button from './Button'

export default function GameCard({ game }: { game: Game }) {
  return (
    <article
      id={game.slug}
      className="flex w-full scroll-mt-28 flex-col overflow-hidden rounded border-2 border-black bg-steel shadow-hard"
    >
      <Link to={`/games/${game.slug}`} className="overflow-hidden border-b-2 border-black">
        <img
          src={game.image}
          alt={`${game.title} key art`}
          className="h-[320px] w-full object-cover transition duration-300 hover:scale-105"
        />
      </Link>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="font-bold uppercase text-pink">{game.genre}</p>
          <div className="flex shrink-0 gap-1.5" aria-label="Platforms: console and streaming">
            <img src={gamepad} alt="" width={16} height={16} className="size-4" />
            <img src={airplay} alt="" width={16} height={16} className="size-4" />
          </div>
        </div>
        <h3 className="text-[28px] font-bold uppercase">
          <Link to={`/games/${game.slug}`} className="hover:text-lime">
            {game.title}
          </Link>
        </h3>
        <ul className="flex flex-wrap gap-2">
          {game.tags.map((tag) => (
            <li key={tag} className="border border-black bg-ink px-2 py-1 text-xs font-bold uppercase text-lime">
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Button to={`/games/${game.slug}`}>Play demo</Button>
          <Button href={site.steamUrl} variant="outline" onClick={() => track('Wishlist', { game: game.slug, store: 'Steam' })}>
            Wishlist
          </Button>
        </div>
      </div>
    </article>
  )
}
