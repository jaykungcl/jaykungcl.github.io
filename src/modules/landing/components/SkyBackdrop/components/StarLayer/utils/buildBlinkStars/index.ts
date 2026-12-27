import createRandom from 'modules/landing/components/SkyBackdrop/components/StarLayer/utils/createRandom'
import {
  BLINK_RANGE_S,
  FULL_WIDTH_VW,
  MIN_BLINK_S,
  MIN_SIZE_PX,
  POSITION_DECIMALS,
  SIZE_RANGE_PX,
} from './constants'
import type { BuildBlinkStarsParams, BuildBlinkStarsReturn } from './types'

/**
 * Scatters a few stars that each blink on their own rhythm, so no two fade together.
 *
 * @remarks
 * - Every star starts part-way through its cycle, so they are out of step from the
 *   first frame instead of all dimming at once on load.
 *
 * @returns One entry per star, each value ready to use as a CSS custom property
 *
 * @example
 * ```ts
 * buildBlinkStars({ seed: 1, count: 1, heightLvh: 100 })
 * // [{ x: '0.00vw', y: '13.15lvh', size: '3.13px', duration: '4.33s', delay: '-2.30s' }]
 * ```
 */
export default function buildBlinkStars({ seed, count, heightLvh }: BuildBlinkStarsParams): BuildBlinkStarsReturn {
  const random = createRandom(seed)
  const stars: BuildBlinkStarsReturn = []

  for (let index = 0; index < count; index += 1) {
    const x = (random() * FULL_WIDTH_VW).toFixed(POSITION_DECIMALS)
    const y = (random() * heightLvh).toFixed(POSITION_DECIMALS)
    const size = (MIN_SIZE_PX + random() * SIZE_RANGE_PX).toFixed(POSITION_DECIMALS)
    const durationS = MIN_BLINK_S + random() * BLINK_RANGE_S
    const delayS = random() * durationS

    stars.push({
      x: `${x}vw`,
      y: `${y}lvh`,
      size: `${size}px`,
      duration: `${durationS.toFixed(POSITION_DECIMALS)}s`,
      delay: `-${delayS.toFixed(POSITION_DECIMALS)}s`,
    })
  }

  return stars
}
