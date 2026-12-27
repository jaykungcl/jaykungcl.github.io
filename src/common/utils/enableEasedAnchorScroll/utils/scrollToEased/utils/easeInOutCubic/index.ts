import { CUBIC_POWER, FIRST_HALF_SCALE, HALF } from './constants'

/**
 * The ease-in-out cubic curve: slow away from the start, quickest at the midpoint,
 * slow into the end.
 *
 * @param progress - How far through, from 0 to 1
 * @returns The eased position, from 0 to 1
 *
 * @example
 * ```ts
 * easeInOutCubic(0) // 0
 * easeInOutCubic(0.25) // 0.0625
 * easeInOutCubic(0.5) // 0.5
 * easeInOutCubic(1) // 1
 * ```
 */
export default function easeInOutCubic(progress: number): number {
  if (progress < HALF) {
    return FIRST_HALF_SCALE * progress ** CUBIC_POWER
  }

  return 1 - (-2 * progress + 2) ** CUBIC_POWER * HALF
}
