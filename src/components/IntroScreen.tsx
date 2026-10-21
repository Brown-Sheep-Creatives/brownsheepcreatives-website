import { useCallback, useEffect, useRef, useState } from 'react'
import { markIntroSeen } from '../utils/intro'
import { canPlayIntroSound, createIntroSound, type IntroSound } from '../utils/introSound'

/*
 * Arcade-style boot sequence shown when a visitor first lands on the site.
 * Phases: boot text → loading bar with a running pixel sheep → title slam → CRT switch-off.
 * Skippable with the button, any key, or a click.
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

// Timeline in ms — the whole intro runs ~10.15s (EXIT_AT + EXIT_DURATION)
const BOOT_LINE_STAGGER = 380
const LOAD_AT = 2700
const LOAD_DURATION = 2800
const TITLE_AT = 5800
const PROMPT_AT = 7400
const EXIT_AT = 9600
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
      <g className="animate-[legs-a_0.24s_steps(1)_infinite]">{pixels([SHEEP_LEGS[0]], 7)}</g>
      <g className="animate-[legs-b_0.24s_steps(1)_infinite]">{pixels([SHEEP_LEGS[1]], 7)}</g>
    </svg>
  )
}

export default function IntroScreen({ onDone }: { onDone: () => void }) {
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
  }, [exit])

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

  // Any key skips; lock page scroll while the intro is up
  useEffect(() => {
    const onKey = () => exit()
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [exit])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Brown Sheep Creatives intro"
      onClick={exit}
      className={`fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-black ${phase === 'exit' ? 'animate-[crt-off_0.55s_ease-in_forwards]' : ''}`}
    >
      {/* Game screen */}
      <div className="absolute inset-0 flex items-center justify-center bg-ink p-6 font-mono">
        {phase === 'boot' && (
          <div className="w-full max-w-[640px] space-y-2 text-sm text-lime sm:text-base">
            {BOOT_LINES.map((line, i) => (
              <p
                key={line}
                className="animate-[boot-line_0.25s_steps(4)_both] whitespace-pre"
                style={{ animationDelay: `${i * BOOT_LINE_STAGGER}ms` }}
              >
                {'> '}
                {line}
              </p>
            ))}
            <span className="inline-block h-4 w-2.5 animate-[blink_0.8s_steps(1)_infinite] bg-lime align-middle" />
          </div>
        )}

        {phase === 'load' && (
          <div className="w-full max-w-[560px]">
            <p className="mb-16 text-center font-riot text-2xl text-white sm:text-3xl">LOADING LEVEL 01</p>
            <div className="relative h-10">
              {/* Sheep runs with the progress */}
              <div
                className="absolute -top-[52px] left-0 animate-[load-sheep_1s_linear_both]"
                style={{ animationDuration: `${LOAD_DURATION}ms` }}
              >
                <div className="-translate-x-1/2">
                  <PixelSheep />
                </div>
              </div>
              <div className="h-6 border-4 border-white p-0.5">
                <div
                  className="h-full animate-[load-bar_1s_linear_both] bg-[repeating-linear-gradient(90deg,var(--color-lime)_0_14px,transparent_14px_18px)]"
                  style={{ animationDuration: `${LOAD_DURATION}ms` }}
                />
              </div>
            </div>
            <p className="mt-4 text-center text-xs tracking-widest text-muted">TIP: NEVER ASK A SUIT FOR PERMISSION</p>
          </div>
        )}

        {(phase === 'title' || phase === 'exit') && (
          <div className="flex flex-col items-center gap-6 text-center">
            <span className="flex size-16 animate-[slam_0.35s_cubic-bezier(.2,1.6,.4,1)_both] items-center justify-center border-4 border-black bg-orange font-riot text-4xl text-black shadow-hard sm:size-20 sm:text-5xl">
              B
            </span>
            <h1 className="animate-[glitch_2.4s_steps(1)_0.9s_infinite] font-sans text-4xl leading-none font-extrabold text-white sm:text-6xl lg:text-7xl">
              {TITLE.split(' ').map((word, w) => (
                <span key={word} className="mx-2 inline-block whitespace-nowrap">
                  {[...word].map((char, i) => (
                    <span
                      key={i}
                      className="inline-block animate-[slam_0.3s_cubic-bezier(.2,1.6,.4,1)_both]"
                      style={{ animationDelay: `${150 + (w * 6 + i) * 45}ms` }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="animate-[fade-up_0.4s_ease-out_1.1s_both] font-scrawl text-2xl text-lime sm:text-3xl">
              {'// PLAY OR DIE'}
            </p>
            <div className="h-10">
              {showPrompt && (
                <p className="flex flex-col items-center gap-2">
                  <span className="text-xs tracking-[0.3em] text-pink">PLAYER 1 READY</span>
                  <span className="animate-[blink_0.9s_steps(1)_infinite] font-riot text-2xl text-white">PRESS START</span>
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* CRT scanlines + vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.28)_0_1px,transparent_1px_3px)] mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.75)_100%)]" />
      <div className="pointer-events-none absolute inset-0 animate-[flicker_0.12s_steps(2)_infinite] bg-white/[0.02]" />

      {/* HUD */}
      <div className="pointer-events-none absolute left-4 top-4 font-mono text-xs text-muted sm:left-6 sm:top-6">
        1UP <span className="text-white">000420</span>
      </div>
      <div className="absolute right-4 top-4 flex gap-2 sm:right-6 sm:top-6">
        {sound !== 'unsupported' && (
          <button
            type="button"
            aria-pressed={sound === 'on'}
            onClick={(e) => {
              e.stopPropagation()
              toggleSound()
            }}
            className={`cursor-pointer border-2 px-3 py-1.5 font-mono text-xs transition-colors ${
              sound === 'blocked'
                ? 'animate-[blink_1.2s_steps(1)_infinite] border-lime text-lime'
                : 'border-white/40 text-white hover:border-lime hover:text-lime'
            }`}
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
          className="cursor-pointer border-2 border-white/40 px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-lime hover:text-lime"
        >
          SKIP ▶▶
        </button>
      </div>
    </div>
  )
}
