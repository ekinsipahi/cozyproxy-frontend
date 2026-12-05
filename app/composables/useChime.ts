/**
 * useChime — synthesized UI sounds (Web Audio API, no audio files,
 * nothing to load). Pick a variant per moment so each surface has a consistent
 * sonic identity:
 *   • 'coin'    — retro pickup; the dashboard tier "level up" reward.
 *   • 'sparkle' — bright four-note climb; a new assistant/operator chat message.
 *   • 'soft'    — a gentle warm bell (kept for reuse).
 *
 * Browsers block audio until the user interacts with the page, so we lazily
 * create/resume the AudioContext and also arm it on the first click/keypress.
 * SSR-safe: everything touches `window` only in the browser.
 */
let _ctx: AudioContext | null = null
let _armed = false

function ctx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext || (window as any).webkitAudioContext
  if (!AC) return null
  if (!_ctx) _ctx = new AC()
  if (_ctx.state === 'suspended') _ctx.resume().catch(() => {})
  return _ctx
}

function arm() {
  if (_armed || typeof window === 'undefined') return
  _armed = true
  // On the first gesture: create/resume the context AND play a 1-sample silent
  // buffer — the "kick" that fully unlocks audio on iOS/Safari, not just Chrome.
  const unlock = () => {
    const c = ctx()
    if (!c) return
    try {
      const b = c.createBuffer(1, 1, 22050)
      const s = c.createBufferSource()
      s.buffer = b
      s.connect(c.destination)
      s.start(0)
    } catch { /* ignore */ }
  }
  ;['pointerdown', 'click', 'keydown', 'touchstart'].forEach(ev =>
    window.addEventListener(ev, unlock, { once: true, passive: true }),
  )
}

type Voice = OscillatorType
type ChimeName = 'coin' | 'sparkle' | 'soft'

// one enveloped partial (fast attack → natural exponential decay)
function osc(c: AudioContext, out: GainNode, type: Voice, freq: number, at: number, dur: number, gain: number) {
  const o = c.createOscillator()
  o.type = type
  const g = c.createGain()
  o.frequency.setValueAtTime(freq, at)
  g.gain.setValueAtTime(0.0001, at)
  g.gain.exponentialRampToValueAtTime(gain, at + 0.005)
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
  o.connect(g)
  g.connect(out)
  o.start(at)
  o.stop(at + dur + 0.05)
}

const SYNTHS: Record<ChimeName, (c: AudioContext, out: GainNode, t: number) => void> = {
  // Retro coin pickup: short low note (B5) snapping up into a bright ring (E6).
  coin(c, out, t) {
    osc(c, out, 'square', 987.77, t, 0.09, 0.2)
    osc(c, out, 'square', 1318.51, t + 0.08, 0.42, 0.2)
  },
  // Four sine notes racing up (G5 → C6 → E6 → G6), each with a soft octave shimmer.
  sparkle(c, out, t) {
    ;[783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => {
      const at = t + i * 0.065
      osc(c, out, 'sine', f, at, 0.42, 0.24)
      osc(c, out, 'sine', f * 2, at, 0.28, 0.05)
    })
  },
  // Gentle warm bell that rings out (fundamental + two quiet harmonics).
  soft(c, out, t) {
    osc(c, out, 'sine', 783.99, t, 0.95, 0.34)
    osc(c, out, 'sine', 1567.98, t, 0.70, 0.11)
    osc(c, out, 'sine', 2351.97, t, 0.45, 0.05)
  },
}

export function useChime(name: ChimeName = 'coin') {
  // Arm on first use so the very first real gesture unlocks audio.
  if (import.meta.client) arm()

  function fire(c: AudioContext) {
    // LOOKAHEAD: schedule every note a hair into the FUTURE. A context that just
    // resumed (e.g. a backgrounded tab waking after ~1 min) has its clock jump, so
    // notes pinned to `currentTime` land in the past and you only hear the tail —
    // that's the "sound starts from the middle" bug. 80ms of headroom fixes it.
    const t = c.currentTime + 0.08
    const out = c.createGain()
    out.gain.value = 0.5
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 8500 // tame square-wave harmonics without dulling shimmer
    out.connect(lp)
    lp.connect(c.destination)
    ;(SYNTHS[name] || SYNTHS.coin)(c, out, t)
  }

  function play() {
    const c = ctx()
    if (!c) return
    // If the context is suspended (background tab / not yet running), RESUME first
    // and only then schedule — otherwise the notes fire before it's actually running.
    if (c.state === 'running') fire(c)
    else c.resume().then(() => fire(c)).catch(() => { /* blocked until a gesture */ })
  }

  return { play }
}
