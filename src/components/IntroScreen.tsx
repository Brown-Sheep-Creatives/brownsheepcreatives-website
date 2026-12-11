import { useCallback, useEffect, useRef, useState } from 'react'
import { publicUrl } from '../config/site'
import { cx } from '../utils/cx'
import { markIntroSeen } from '../utils/intro'
import { canPlayIntroSound, createIntroSound, type IntroSound } from '../utils/introSound'
import styles from './IntroScreen.module.css'

/*
 * Arcade-style boot sequence shown when a visitor first lands on the site.
 * Phases: boot text → loading bar with a running pixel sheep → title slam → CRT switch-off.
 * Skippable with the button, any key, or a click.
 * In recording mode (?record-intro) it waits for a click to start, hides the HUD buttons and can't be skipped.
 */

const BOOT_LINES = [
  'BSC-OS v2.0 // COLD BOOT',
  'LOADING REBEL_PACK.DLL ........ OK',
  'SPRAYPAINT DRIVERS ............ OK',
  'MOUNTING /DEV/GRAFFITI ........ OK',
  'CORPORATE FIREWALL ...... BYPASSED',
  'WAKING THE PACK ........... READY',
]

const TITLE = 'BROWN SHEEP CREATIVES'

// Timeline in ms — the whole intro runs ~6.85s (EXIT_AT + EXIT_DURATION).
// The title needs ~1.6s for its letters and tagline to land, so keep PROMPT_AT at least that far after TITLE_AT.
const BOOT_LINE_STAGGER = 260
const LOAD_AT = 1800
const LOAD_DURATION = 1700
const TITLE_AT = 3600
const PROMPT_AT = 5200
const EXIT_AT = 6300
const EXIT_DURATION = 550

// Sound cue timing
const LOAD_TICKS = 16

type Phase = 'boot' | 'load' | 'title' | 'exit'
type SoundState = 'on' | 'muted' | 'blocked' | 'unsupported'

// 12×8 pixel sheep: W = wool, B = black head/legs, E = eye. Two leg frames for the run cycle.
const SHEEP_BODY = ['....WWWWW...', '..WWWWWWWW..', '.WWWWWWWWWBB', 'WWWWWWWWWBBB', 'WWWWWWWWWBEB', '.WWWWWWWWBB.', '..WWWWWWW...']
const SHEEP_LEGS = ['..B.B..B.B..', '.B...BB...B.']
const PIXEL_COLORS: Record<string, string> = { W: '#d5c29d', B: '#000000', E: '#bfff00' }

function pixels(rows: string[], yOffset = 0) {
  return rows.flatMap((row, y) =>
    [...row].flatMap((cell, x) =>
      PIXEL_COLORS[cell] ? [<rect key={`${x}-${y + yOffset}`} x={x} y={y + yOffset} width={1} height={1} fill={PIXEL_COLORS[cell]} />] : [],
    ),
  )
}

function PixelSheep() {
  return (
    <svg viewBox="0 0 12 8" width={72} height={48} shapeRendering="crispEdges" aria-hidden>
      {pixels(SHEEP_BODY)}
      <g className={styles.legsA}>{pixels([SHEEP_LEGS[0]], 7)}</g>
      <g className={styles.legsB}>{pixels([SHEEP_LEGS[1]], 7)}</g>
    </svg>
  )
}

export default function IntroScreen({ onDone, recording = false }: { onDone: () => void; recording?: boolean }) {
  // In recording mode nothing plays until the first click, so the video starts cleanly with sound on.
  const [started, setStarted] = useState(!recording)
  const [phase, setPhase] = useState<Phase>('boot')
  const [showPrompt, setShowPrompt] = useState(false)
  const [sound, setSound] = useState<SoundState>(() => (canPlayIntroSound() ? 'blocked' : 'unsupported'))
  const exiting = useRef(false)
  const audio = useRef<IntroSound | null>(null)

  // Ask the browser for sound right away; most browsers refuse until the visitor interacts
  useEffect(() => {
    const fx = createIntroSound()
    audio.current = fx
    if (!fx) return
    void fx.unlock().then((ok) => ok && setSound('on'))
    return () => fx.close()
  }, [])

  /** Must run inside a click/tap/key handler for the browser to allow audio. */
  const unlockSound = useCallback(() => {
    const fx = audio.current
    if (!fx || fx.isRunning()) return Promise.resolve(Boolean(fx))
    return fx.unlock().then((ok) => {
      if (ok) setSound((s) => (s === 'blocked' ? 'on' : s))
      return ok
    })
  }, [])

  const exit = useCallback(() => {
    if (exiting.current) return
    exiting.current = true
    markIntroSeen()
    void unlockSound().then(() => audio.current?.crtOff())
    setPhase('exit')
    window.setTimeout(onDone, EXIT_DURATION)
  }, [onDone, unlockSound])

  // Drive the timeline (visuals + sound cues)
  useEffect(() => {
    if (!started) return
    const cue = (at: number, play: (fx: IntroSound) => void) =>
      window.setTimeout(() => {
        if (!exiting.current && audio.current) play(audio.current)
      }, at)

    const timers = [
      ...BOOT_LINES.map((_, i) => cue(i * BOOT_LINE_STAGGER, (fx) => fx.bootBlip())),
      ...Array.from({ length: LOAD_TICKS }, (_, i) =>
        cue(LOAD_AT + (i * LOAD_DURATION) / LOAD_TICKS, (fx) => fx.loadTick(i)),
      ),
      cue(TITLE_AT, (fx) => fx.titleSlam()),
      cue(PROMPT_AT, (fx) => fx.coin()),
      window.setTimeout(() => setPhase((p) => (p === 'boot' ? 'load' : p)), LOAD_AT),
      window.setTimeout(() => setPhase((p) => (p === 'exit' ? p : 'title')), TITLE_AT),
      window.setTimeout(() => setShowPrompt(true), PROMPT_AT),
      window.setTimeout(exit, EXIT_AT),
    ]
    return () => timers.forEach(window.clearTimeout)
  }, [exit, started])

  // The first tap / click / key press anywhere turns sound on if the browser blocked it
  useEffect(() => {
    if (sound !== 'blocked') return
    const onGesture = () => void unlockSound()
    window.addEventListener('pointerdown', onGesture, true)
    window.addEventListener('touchstart', onGesture, true)
    return () => {
      window.removeEventListener('pointerdown', onGesture, true)
      window.removeEventListener('touchstart', onGesture, true)
    }
  }, [sound, unlockSound])

  function toggleSound() {
    if (sound === 'blocked') {
      void unlockSound()
      return
    }
    const next = sound === 'on' ? 'muted' : 'on'
    audio.current?.setMuted(next === 'muted')
    setSound(next)
  }

  // Any key skips (except while recording); lock page scroll while the intro is up
  useEffect(() => {
    const onKey = () => {
      if (!recording) exit()
    }
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [exit, recording])

  function handleScreenClick() {
    if (!recording) {
      exit()
      return
    }
    if (!started) {
      // This click is the "user gesture" browsers require before playing sound
      void unlockSound()
      setStarted(true)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Brown Sheep Creatives intro"
      onClick={handleScreenClick}
      className={cx(styles.screen, phase === 'exit' && styles.exiting)}
    >
      {/* Game screen */}
      <div className={styles.stage}>
        {phase === 'boot' && started && (
          <div className={styles.boot}>
            {BOOT_LINES.map((line, i) => (
              <p
                key={line}
                className={styles.bootLine}
                style={{ animationDelay: `${i * BOOT_LINE_STAGGER}ms` }}
              >
                {'> '}
                {line}
              </p>
            ))}
            <span className={styles.caret} />
          </div>
        )}

        {phase === 'load' && (
          <div className={styles.load}>
            <p className={styles.loadTitle}>LOADING LEVEL 01</p>
            <div className={styles.track}>
              {/* Sheep runs with the progress */}
              <div
                className={styles.runner}
                style={{ animationDuration: `${LOAD_DURATION}ms` }}
              >
                <div className={styles.runnerInner}>
                  <PixelSheep />
                </div>
              </div>
              <div className={styles.bar}>
                <div
                  className={styles.fill}
                  style={{ animationDuration: `${LOAD_DURATION}ms` }}
                />
              </div>
            </div>
            <p className={styles.tip}>TIP: NEVER ASK A SUIT FOR PERMISSION</p>
          </div>
        )}

        {(phase === 'title' || phase === 'exit') && (
          <div className={styles.title}>
            <img src={publicUrl('favicon.svg')} alt="" className={styles.logo} />
            <h1 className={styles.name}>
              {TITLE.split(' ').map((word, w) => (
                <span key={word} className={styles.word}>
                  {[...word].map((char, i) => (
                    <span
                      key={i}
                      className={styles.letter}
                      style={{ animationDelay: `${150 + (w * 6 + i) * 45}ms` }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className={styles.tagline}>
              {'// PLAY OR DIE'}
            </p>
            <div className={styles.promptSlot}>
              {showPrompt && (
                <p className={styles.prompt}>
                  <span className={styles.ready}>PLAYER 1 READY</span>
                  <span className={styles.start}>PRESS START</span>
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* CRT scanlines + vignette */}
      <div className={cx(styles.overlay, styles.scanlines)} />
      <div className={cx(styles.overlay, styles.vignette)} />
      <div className={cx(styles.overlay, styles.flicker)} />

      {/* HUD */}
      <div className={styles.score}>
        1UP <span>000420</span>
      </div>
      {!started && <p className={styles.recordHint}>CLICK TO START</p>}
      <div className={cx(styles.controls, recording && styles.hidden)}>
        {sound !== 'unsupported' && (
          <button
            type="button"
            aria-pressed={sound === 'on'}
            onClick={(e) => {
              e.stopPropagation()
              toggleSound()
            }}
            className={cx(styles.hudButton, sound === 'blocked' && styles.soundBlocked)}
          >
            {sound === 'blocked' ? '🔇 TAP FOR SOUND' : sound === 'on' ? '🔊 SOUND ON' : '🔇 MUTED'}
          </button>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            exit()
          }}
          className={styles.hudButton}
        >
          SKIP ▶▶
        </button>
      </div>
    </div>
  )
}
