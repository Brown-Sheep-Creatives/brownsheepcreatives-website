import airplay from '../assets/icons/airplay.svg'
import gamepad from '../assets/icons/gamepad.svg'
import type { Game } from '../data/games'
import Button from './Button'

export default function GameCard({ game }: { game: Game }) {
  return (
    <article
      id={game.slug}
      className="flex w-full scroll-mt-28 flex-col overflow-hidden rounded border-2 border-black bg-steel shadow-hard"
    >
      <img
        src={game.image}
        alt={`${game.title} key art`}
        className="h-[320px] w-full border-b-2 border-black object-cover"
      />
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="font-bold uppercase text-pink">{game.genre}</p>
          <div className="flex shrink-0 gap-1.5" aria-label="Platforms: console and streaming">
            <img src={gamepad} alt="" width={16} height={16} className="size-4" />
            <img src={airplay} alt="" width={16} height={16} className="size-4" />
          </div>
        </div>
        <h3 className="text-[28px] font-bold uppercase">{game.title}</h3>
        <ul className="flex flex-wrap gap-2">
          {game.tags.map((tag) => (
            <li key={tag} className="border border-black bg-ink px-2 py-1 text-xs font-bold uppercase text-lime">
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Button href="#">Play demo</Button>
          <Button href="#" variant="outline">
            Wishlist
          </Button>
        </div>
      </div>
    </article>
  )
}
