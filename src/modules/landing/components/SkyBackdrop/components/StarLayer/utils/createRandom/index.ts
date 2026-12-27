import { LEHMER_MODULUS, LEHMER_MULTIPLIER } from './constants'
import type { CreateRandomReturn } from './types'

/**
 * Makes a repeatable random source, so a generated sky is identical on every build
 * and on both sides of hydration.
 *
 * @param seed - A positive integer; the same seed always replays the same sequence
 * @returns A function giving the next number in `[0, 1)` on each call
 *
 * @example The same seed replays the same sequence
 * ```ts
 * const random = createRandom(1)
 * random() // 0.000007826369259425611
 * random() // 0.13153778814316625
 * ```
 */
export default function createRandom(seed: number): CreateRandomReturn {
  let state = seed % LEHMER_MODULUS

  return (): number => {
    state = (state * LEHMER_MULTIPLIER) % LEHMER_MODULUS

    return state / LEHMER_MODULUS
  }
}
