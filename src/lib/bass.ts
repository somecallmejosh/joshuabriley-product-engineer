/** The footer's five strings in standard five-string bass tuning, left to right: B0, E1, A1, D2, G2. */
export const BASS_STRINGS = [30.87, 41.2, 55, 73.42, 98] as const

/**
 * Where along the string the finger pulls, as a fraction of its length. Pulling
 * at a third silences every third overtone, which is a fifth above the note: on
 * a small speaker it would be the loudest thing left, and E would sound like B.
 */
const PLUCK_POINT = 1 / 3
const PARTIALS = 24

/**
 * One plucked note as raw samples: the overtones of an ideal string pulled at
 * PLUCK_POINT, the higher ones dying away sooner. Every string gets the same
 * mix, so the four keep their order even on a speaker too small to play the
 * lowest partials.
 */
export function pluckSamples(frequency: number, sampleRate: number, seconds = 3.5): Float32Array<ArrayBuffer> {
  const out = new Float32Array(Math.floor(sampleRate * seconds))

  for (let n = 1; n <= PARTIALS; n++) {
    const level = Math.sin(n * Math.PI * PLUCK_POINT) / n
    const step = (2 * Math.PI * frequency * n) / sampleRate
    const decay = Math.exp(-(0.9 + 0.45 * n) / sampleRate)
    // Rotate a point round the circle: far cheaper than a sine per sample.
    const cos = Math.cos(step) * decay
    const sin = Math.sin(step) * decay
    let x = level
    let y = 0
    for (let i = 0; i < out.length; i++) {
      out[i]! += y
      const next = x * cos - y * sin
      y = x * sin + y * cos
      x = next
    }
  }

  const peak = out.reduce((max, v) => Math.max(max, Math.abs(v)), 0) || 1
  const attack = sampleRate * 0.004
  const fade = sampleRate * 0.2
  for (let i = 0; i < out.length; i++) out[i]! *= Math.min(1, i / attack, (out.length - 1 - i) / fade) / peak
  return out
}
