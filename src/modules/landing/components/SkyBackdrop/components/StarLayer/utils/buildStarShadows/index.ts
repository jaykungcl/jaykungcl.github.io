import { FULL_WIDTH_VW, POSITION_DECIMALS } from './constants'
import type { BuildStarShadowsParams } from './types'
import createRandom from 'modules/landing/components/SkyBackdrop/components/StarLayer/utils/createRandom'

/**
 * Scatters stars over an area as one `box-shadow` value, each star a shadow offset
 * from the top-left corner in viewport units and tinted from `currentColor`.
 *
 * @returns A comma-separated `box-shadow` list, one entry per star
 *
 * @example
 * ```ts
 * buildStarShadows({ seed: 1, count: 1, heightLvh: 100, minOpacityPercent: 50, maxOpacityPercent: 50, maxSpreadPx: 0 })
 * // '0.00vw 13.15lvh 0 0.00px color-mix(in srgb, currentColor 50%, transparent)'
 * ```
 */
export default function buildStarShadows({
  seed,
  count,
  heightLvh,
  minOpacityPercent,
  maxOpacityPercent,
  maxSpreadPx,
}: BuildStarShadowsParams): string {
  const random = createRandom(seed)
  const shadows: string[] = []

  for (let index = 0; index < count; index += 1) {
    const x = (random() * FULL_WIDTH_VW).toFixed(POSITION_DECIMALS)
    const y = (random() * heightLvh).toFixed(POSITION_DECIMALS)
    const spread = (random() * maxSpreadPx).toFixed(POSITION_DECIMALS)
    const opacity = Math.round(minOpacityPercent + random() * (maxOpacityPercent - minOpacityPercent))

    shadows.push(`${x}vw ${y}lvh 0 ${spread}px color-mix(in srgb, currentColor ${opacity}%, transparent)`)
  }

  return shadows.join(', ')
}
