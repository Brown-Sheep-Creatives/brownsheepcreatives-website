import { gameModelLabels, statusLabels, type Game } from '../data/games'
import { cx } from '../utils/cx'
import Button from './Button'
import styles from './GameCard.module.css'

/** A game card. Games aren't announced yet, so it shows only the codename and status, and points to the devlog. */
export default function GameCard({ game }: { game: Game }) {
  return (
    <article id={game.slug} className={styles.card}>
      <div className={styles.media}>
        <img src={game.image} loading="lazy" alt={game.imageAlt} className={styles.image} />
        <span className={cx(styles.model, styles[game.model])}>{gameModelLabels[game.model]}</span>
      </div>
      <div className={styles.body}>
        <p className={styles.status}>[ {statusLabels[game.status]} ]</p>
        <h3 className={styles.title}>{game.title}</h3>
        <p className={styles.note}>Name and details stay classified until we're ready to show it.</p>
        <div className={styles.actions}>
          <Button to="/news">Follow the build</Button>
        </div>
      </div>
    </article>
  )
}
