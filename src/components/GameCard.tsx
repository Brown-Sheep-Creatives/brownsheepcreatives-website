import airplay from '../assets/icons/airplay.svg'
import gamepad from '../assets/icons/gamepad.svg'
import { Link } from 'react-router'
import { site } from '../config/site'
import { gameModelLabels, type Game } from '../data/games'
import { cx } from '../utils/cx'
import { track } from '../services/analytics'
import Button from './Button'
import styles from './GameCard.module.css'

export default function GameCard({ game }: { game: Game }) {
  return (
    <article id={game.slug} className={styles.card}>
      <Link to={`/games/${game.slug}`} className={styles.media}>
        <img
          src={game.image}
          loading="lazy"
          alt={`${game.title} key art`}
          className={styles.image}
        />
        <span className={cx(styles.model, styles[game.model])}>{gameModelLabels[game.model]}</span>
      </Link>
      <div className={styles.body}>
        <div className={styles.genreRow}>
          <p className={styles.genre}>{game.genre}</p>
          <div className={styles.platforms} aria-label="Platforms: console and streaming">
            <img src={gamepad} alt="" width={16} height={16} />
            <img src={airplay} alt="" width={16} height={16} />
          </div>
        </div>
        <h3 className={styles.title}>
          <Link to={`/games/${game.slug}`}>
            {game.title}
          </Link>
        </h3>
        <ul className={styles.tags}>
          {game.tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <Button to={`/games/${game.slug}`}>Play demo</Button>
          <Button href={site.steamUrl} variant="outline" onClick={() => track('Wishlist', { game: game.slug, store: 'Steam' })}>
            Wishlist
          </Button>
        </div>
      </div>
    </article>
  )
}
