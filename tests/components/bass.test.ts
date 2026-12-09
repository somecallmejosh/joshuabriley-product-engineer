import { describe, expect, it } from 'vitest';
import { BASS_STRINGS, pluckSamples } from '~/lib/bass';

const RATE = 44100;
const energy = (samples: Float32Array) => samples.reduce((sum, v) => sum + v * v, 0);

/** The pitch of a note: the shortest shift at which it best matches itself. */
function pitch(note: Float32Array) {
  const part = note.subarray(RATE / 10, RATE / 10 + 8000);
  let best = { lag: 0, score: -Infinity };
  for (let lag = Math.floor(RATE / 150); lag <= RATE / 25; lag++) {
    let score = 0;
    for (let i = 0; i + lag < part.length; i++) score += part[i]! * part[i + lag]!;
    score /= part.length - lag;
    if (score > best.score) best = { lag, score };
  }
  return RATE / best.lag;
}

describe('pluckSamples', () => {
  it('tunes the strings B E A D G from left to right', () => {
    const heard = BASS_STRINGS.map((frequency) => pitch(pluckSamples(frequency, RATE)));
    [30.87, 41.2, 55, 73.42, 98].forEach((note, i) => expect(Math.abs(heard[i]! / note - 1)).toBeLessThan(0.015));
  });

  it.each([...BASS_STRINGS])('at %d Hz stays in range, decays, and ends silent', (frequency) => {
    const note = pluckSamples(frequency, RATE);
    expect(note.every((v) => Number.isFinite(v) && Math.abs(v) <= 1.0001)).toBe(true);
    expect(energy(note.subarray(RATE, RATE * 1.5))).toBeLessThan(energy(note.subarray(0, RATE / 2)));
    expect(Math.abs(note[note.length - 1]!)).toBe(0);
  });
});
