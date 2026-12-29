import { MAX_STAR_COUNT } from 'modules/landing/components/JoinableStars/constants'
import type { JoinableStar } from 'modules/landing/components/JoinableStars/types'

import {
  AREA_PER_STAR_PX2,
  EDGE_MARGIN_PX,
  FULL_PERCENT,
  MAX_EDGE_MARGIN_RATIO,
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
 * - Every star lands inside the box. A strip too short for the usual edge margin keeps
 *   a quarter of its height clear at each edge instead; a star's target may then hang
 *   over the edge, its dot never does.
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
 *
 * @example A strip of sky
 * ```ts
 * scatterStars({ width: 846, height: 60 }) // 9 stars, each `y` between 25 and 75
 * ```
 */
export default function scatterStars({ width, height }: ScatterStarsParams): JoinableStar[] {
  if (width <= 0 || height <= 0) {
    return []
  }

  const count = Math.min(MAX_STAR_COUNT, Math.max(MIN_STAR_COUNT, Math.round((width * height) / AREA_PER_STAR_PX2)))
  const minGap = Math.sqrt((width * height) / count) * MIN_GAP_RATIO
  const marginX = Math.min(EDGE_MARGIN_PX, width * MAX_EDGE_MARGIN_RATIO)
  const marginY = Math.min(EDGE_MARGIN_PX, height * MAX_EDGE_MARGIN_RATIO)
  const spanX = width - marginX * 2
  const spanY = height - marginY * 2
  const placed: JoinableStar[] = []

  for (let tries = 0; placed.length < count && tries < count * MAX_TRIES_PER_STAR; tries += 1) {
    const x = marginX + Math.random() * spanX
    const y = marginY + Math.random() * spanY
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
