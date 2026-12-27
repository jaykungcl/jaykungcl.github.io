import { MAX_STAR_COUNT } from 'modules/landing/components/JoinableStars/constants'
import type { JoinableStar } from 'modules/landing/components/JoinableStars/types'

import {
  AREA_PER_STAR_PX2,
  EDGE_MARGIN_PX,
  FULL_PERCENT,
  MAX_TRIES_PER_STAR,
  MIN_GAP_RATIO,
  MIN_STAR_COUNT,
  PERCENT_PRECISION,
  STAR_SIZES_PX,
} from './constants'
import type { ScatterStarsParams } from './types'

/**
 * Scatters pressable stars over a box at random: more stars for a bigger box, none
 * too close to another or to the edge. Every call gives a different sky.
 *
 * @remarks
 * - The count follows the box's area, between a floor that keeps a phone's sky worth
 *   drawing in and a cap for the widest screens.
 * - Positions come back as percentages of the box, so they hold if it is resized.
 * - A box with no width or no height holds no stars.
 * - Uses `Math.random`, so call it in the browser, never while rendering on the server.
 *
 * @param params - {@link ScatterStarsParams}
 * @returns The stars; a very cramped box may hold fewer than its count
 *
 * @example A desktop hero
 * ```ts
 * scatterStars({ width: 1280, height: 300 }) // 24 stars, such as { x: 41.07, y: 63.2, size: 4 }
 * ```
 *
 * @example A phone
 * ```ts
 * scatterStars({ width: 327, height: 180 }) // 9 stars
 * ```
 */
export default function scatterStars({ width, height }: ScatterStarsParams): JoinableStar[] {
  if (width <= 0 || height <= 0) {
    return []
  }

  const count = Math.min(MAX_STAR_COUNT, Math.max(MIN_STAR_COUNT, Math.round((width * height) / AREA_PER_STAR_PX2)))
  const minGap = Math.sqrt((width * height) / count) * MIN_GAP_RATIO
  const spanX = Math.max(0, width - EDGE_MARGIN_PX * 2)
  const spanY = Math.max(0, height - EDGE_MARGIN_PX * 2)
  const placed: JoinableStar[] = []

  for (let tries = 0; placed.length < count && tries < count * MAX_TRIES_PER_STAR; tries += 1) {
    const x = EDGE_MARGIN_PX + Math.random() * spanX
    const y = EDGE_MARGIN_PX + Math.random() * spanY
    const isClear = placed.every((star): boolean => Math.hypot(star.x - x, star.y - y) >= minGap)

    if (isClear) {
      placed.push({ x, y, size: STAR_SIZES_PX[Math.floor(Math.random() * STAR_SIZES_PX.length)] })
    }
  }

  return placed.map(
    (star): JoinableStar => ({
      x: Math.round((star.x / width) * FULL_PERCENT * PERCENT_PRECISION) / PERCENT_PRECISION,
      y: Math.round((star.y / height) * FULL_PERCENT * PERCENT_PRECISION) / PERCENT_PRECISION,
      size: star.size,
    }),
  )
}
