/*
 * Chiptune sound effects for the intro, synthesized with the Web Audio API (no audio files).
 *
 * Browsers only allow audio after a user gesture. We try to start immediately (works for
 * returning visitors in Chrome and in permissive browsers); if the context stays suspended,
 * `unlock()` must be called from a click / tap / key press.
 */

type Wave = OscillatorType

export type IntroSound = {
  /** True once the browser lets us make noise. */
  readonly isRunning: () => boolean
  /** Resume the audio context; call from a user gesture. Resolves to whether audio is now running. */
  unlock: () => Promise<boolean>
  setMuted: (muted: boolean) => void
  bootBlip: () => void
  loadTick: (step: number) => void
  titleSlam: () => void
  coin: () => void
  crtOff: () => void
  close: () => void
}

function getAudioContextClass(): typeof AudioContext | undefined {
  return window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
}

export function canPlayIntroSound(): boolean {
  return typeof window !== 'undefined' && Boolean(getAudioContextClass())
}

export function createIntroSound(): IntroSound | null {
  const AudioContextClass = getAudioContextClass()
  if (!AudioContextClass) return null

  const ctx = new AudioContextClass()
  const master = ctx.createGain()
  master.gain.value = 0.18
  master.connect(ctx.destination)

  const running = () => ctx.state === 'running'

  function tone(freq: number, start: number, duration: number, wave: Wave = 'square', volume = 0.6, endFreq?: number) {
    if (!running()) return
    const t = ctx.currentTime + start
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = wave
    osc.frequency.setValueAtTime(freq, t)
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + duration)
    gain.gain.setValueAtTime(volume, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration)
    osc.connect(gain).connect(master)
    osc.start(t)
    osc.stop(t + duration + 0.02)
  }

  function noise(start: number, duration: number, volume = 0.5) {
    if (!running()) return
    const t = ctx.currentTime + start
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = buffer
    gain.gain.setValueAtTime(volume, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration)
    source.connect(gain).connect(master)
    source.start(t)
  }

  return {
    isRunning: running,
    unlock: async () => {
      try {
        await ctx.resume()
      } catch {
        // Still blocked; a later gesture can try again.
      }
      return running()
    },
    setMuted: (muted) => {
      master.gain.setTargetAtTime(muted ? 0 : 0.18, ctx.currentTime, 0.02)
    },
    bootBlip: () => {
      tone(1320, 0, 0.05, 'square', 0.35)
      tone(660, 0.05, 0.04, 'square', 0.25)
    },
    loadTick: (step) => {
      // Rising pitch as the loading bar fills
      tone(220 * Math.pow(2, step / 12), 0, 0.06, 'square', 0.3)
    },
    titleSlam: () => {
      noise(0, 0.18, 0.6)
      tone(140, 0, 0.35, 'sine', 0.9, 45)
      // Power-up arpeggio: C5 E5 G5 C6
      ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.12 + i * 0.07, 0.12, 'square', 0.4))
      tone(1046.5, 0.4, 0.45, 'triangle', 0.5)
    },
    coin: () => {
      tone(987.77, 0, 0.08, 'square', 0.45)
      tone(1318.51, 0.08, 0.35, 'square', 0.45)
    },
    crtOff: () => {
      tone(900, 0, 0.45, 'sine', 0.6, 40)
      noise(0, 0.08, 0.3)
    },
    close: () => {
      // Let the CRT sweep finish before closing
      window.setTimeout(() => void ctx.close(), 600)
    },
  }
}
