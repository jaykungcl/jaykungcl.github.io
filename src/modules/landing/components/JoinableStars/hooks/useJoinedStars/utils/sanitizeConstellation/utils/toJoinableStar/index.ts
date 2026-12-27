import { DEFAULT_STAR_SIZE_PX } from 'modules/landing/components/JoinableStars/constants'
import { MAX_PERCENT, MIN_PERCENT } from 'modules/landing/components/JoinableStars/hooks/useJoinedStars/utils/sanitizeConstellation/constants'
import type { JoinableStar } from 'modules/landing/components/JoinableStars/types'

const isPercent = (value: unknown): value is number =>
  typeof value === 'number' && value >= MIN_PERCENT && value <= MAX_PERCENT

/**
 * Reads one stored star, if the value is one.
 *
 * @param stored - A raw stored value, of unknown shape
 * @returns The star, with the default size when none was stored; `undefined` when
 *          the value has no position inside the box
 *
 * @example A stored star
 * ```ts
 * toJoinableStar({ x: 41.07, y: 63.2, size: 4 }) // { x: 41.07, y: 63.2, size: 4 }
 * ```
 *
 * @example Outside the box
 * ```ts
 * toJoinableStar({ x: 140, y: 20 }) // undefined
 * ```
 */
export default function toJoinableStar(stored: unknown): JoinableStar | undefined {
  if (typeof stored !== 'object' || stored === null) {
    return undefined
  }

  const { x, y, size } = stored as Partial<Record<keyof JoinableStar, unknown>>

  if (!isPercent(x) || !isPercent(y)) {
    return undefined
  }

  return { x, y, size: typeof size === 'number' && size > 0 ? size : DEFAULT_STAR_SIZE_PX }
}
