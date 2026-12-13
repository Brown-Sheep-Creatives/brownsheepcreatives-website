import underlineLime from '../assets/icons/underline-lime.svg'
import Button from '../components/Button'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'
import { nebula, nebulaFeatures, nebulaPanels, nebulaScenes, nebulaSpecs } from '../data/nebula'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Nebula.module.css'

export default function Nebula() {
  return (
    <>
      <Seo title={`${nebula.name} engine`} description={nebula.seoDescription} image={nebula.screenshot.src} />

      {/* ---------- Hero ---------- */}
      <section className={styles.hero}>
        <div className={cx('container', styles.heroInner)}>
          <div className={ui.tagRow}>
            <ZineTag tone="pink">Our engine</ZineTag>
            <span className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {nebula.status}
            </span>
          </div>
          <div className={styles.titleBlock}>
            <h1 className={cx(ui.h1Riot, styles.title)}>{nebula.name}</h1>
            <img src={underlineLime} alt="" className={styles.underline} />
          </div>
          <p className={styles.tagline}>{nebula.tagline}</p>
          <p className={styles.body}>{nebula.intro}</p>
          <div className={ui.buttonRow}>
            <Button href="#features" variant="lime">
              See what it can do
            </Button>
            <Button to="/news" variant="outline">
              Follow the devlog
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Editor screenshot ---------- */}
      <section className={styles.shotSection}>
        <div className="container">
          <figure className={styles.shot}>
            <div className={styles.windowBar} aria-hidden="true">
              <span />
              <span />
              <span />
              <p>NEBULA EDITOR</p>
            </div>
            <a href={nebula.screenshot.src} target="_blank" rel="noreferrer" className={styles.shotLink}>
              <img src={nebula.screenshot.src} alt={nebula.screenshot.alt} width={1600} height={817} loading="lazy" />
            </a>
            <figcaption className={styles.caption}>{nebula.screenshot.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Why build an engine ---------- */}
      <section className={styles.why}>
        <div className={cx('container', styles.whyInner)}>
          <div className={styles.whyText}>
            <h2 className={ui.h2}>Why build our own?</h2>
            {nebula.why.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className={styles.specs}>
            <p className={styles.specsTitle}>Spec sheet</p>
            <dl className={ui.factList}>
              {nebulaSpecs.map(([label, value]) => (
                <div key={label} className={ui.factRow}>
                  <dt className={ui.factLabel}>{label}</dt>
                  <dd className={ui.factValue}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section id="features" className={styles.features}>
        <div className={cx('container', styles.featuresInner)}>
          <h2 className={ui.h2}>What’s inside</h2>
          {nebulaFeatures.map((group) => (
            <article key={group.number} className={styles.group}>
              <div className={styles.groupHead}>
                <p className={styles.number}>{group.number}</p>
                <div>
                  <h3 className={styles.groupTitle}>{group.title}</h3>
                  <p className={styles.groupSummary}>{group.summary}</p>
                </div>
              </div>
              <ul className={styles.featureGrid}>
                {group.features.map((feature) => (
                  <li key={feature.name} className={styles.feature}>
                    <p className={styles.featureName}>{feature.name}</p>
                    <p className={styles.featureDetail}>{feature.detail}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Editor close-ups ---------- */}
      <section className={styles.panels}>
        <div className={cx('container', styles.panelsInner)}>
          <div>
            <h2 className={ui.h2}>Inside the editor</h2>
            <p className={styles.panelsBody}>Real captures from the editor as it stands today.</p>
          </div>
          <div className={styles.panelGrid}>
            {nebulaPanels.map((panel) => (
              <figure key={panel.area} className={cx(styles.panel, styles[panel.area])}>
                {/* The asset browser scrolls sideways on phones, so it must be reachable by keyboard too */}
                <div
                  className={styles.panelImage}
                  tabIndex={panel.area === 'assets' ? 0 : undefined}
                  role={panel.area === 'assets' ? 'region' : undefined}
                  aria-label={panel.area === 'assets' ? panel.title : undefined}
                >
                  <img src={panel.src} alt={panel.alt} width={panel.width} height={panel.height} loading="lazy" />
                </div>
                <figcaption className={styles.panelCaption}>
                  <span className={styles.panelTitle}>{panel.title}</span>
                  {panel.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Sandbox scenes ---------- */}
      <section className={styles.sandbox}>
        <div className={cx('container', styles.sandboxInner)}>
          <div>
            <h2 className={ui.h2}>Sandbox scenes</h2>
            <p className={styles.sandboxBody}>Nebula boots straight into the editor with three built-in scenes we use to test it.</p>
          </div>
          <ol className={styles.scenes}>
            {nebulaScenes.map((scene) => (
              <li key={scene.name} className={styles.scene}>
                <a href={scene.shot.src} target="_blank" rel="noreferrer" className={styles.sceneShot}>
                  <img src={scene.shot.src} alt={scene.shot.alt} width={scene.shot.width} height={scene.shot.height} loading="lazy" />
                </a>
                <div className={styles.sceneText}>
                  <p className={styles.sceneName}>{scene.name}</p>
                  <p>{scene.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className={styles.cta}>
        <div className={cx('container', styles.ctaInner)}>
          <h2 className={ui.h2}>Watch it grow</h2>
          <p className={styles.body}>
            Nebula is still early. We’ll share progress, experiments and the occasional disaster in the devlog and on Discord.
          </p>
          <div className={ui.buttonRow}>
            <Button href={site.discordUrl} variant="pink">
              Join our Discord
            </Button>
            <Button to="/what-we-do#platform" variant="outline">
              What else we do
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
