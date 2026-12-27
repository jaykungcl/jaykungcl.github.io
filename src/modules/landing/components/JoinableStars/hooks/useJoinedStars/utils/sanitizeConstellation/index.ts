import {
  CONSTELLATION_NAME_MAX_LENGTH,
  EMPTY_CONSTELLATION,
  MAX_JOIN_COUNT,
  MAX_STAR_COUNT,
} from 'modules/landing/components/JoinableStars/constants'
import type { Constellation, JoinableStar } from 'modules/landing/components/JoinableStars/types'

import toJoinableStar from './utils/toJoinableStar'

/**
 * Turns whatever was read from storage into a sky the page can trust, since a saved
 * value may predate a change to its shape or have been edited by hand.
 *
 * @remarks
 * - A drawing is kept only together with the stars it was drawn on. If any stored
 *   star is unreadable the whole value is dropped, because the joins count on the
 *   stars' order.
 *
 * @param stored - The raw stored value, of unknown shape
 * @returns The sky, with joins to stars that do not exist dropped and the caps
 *          applied; the empty sky when the value is not one
 *
 * @example A saved drawing
 * ```ts
 * sanitizeConstellation({ stars: [{ x: 10, y: 20, size: 4 }, { x: 60, y: 70, size: 5 }], joined: [0, 1], name: 'Kite' })
 * // the same value back
 * ```
 *
 * @example A join to a star that does not exist
 * ```ts
 * sanitizeConstellation({ stars: [{ x: 10, y: 20, size: 4 }], joined: [0, 9], name: '' })
 * // { stars: [{ x: 10, y: 20, size: 4 }], joined: [0], name: '' }
 * ```
 *
 * @example Not a sky, or one saved before stars were stored
 * ```ts
 * sanitizeConstellation({ joined: [0, 2], name: 'Kite' }) // { stars: [], joined: [], name: '' }
 * ```
 */
export default function sanitizeConstellation(stored: unknown): Constellation {
  if (typeof stored !== 'object' || stored === null) {
    return EMPTY_CONSTELLATION
  }

  const { stars, joined, name } = stored as Partial<Record<keyof Constellation, unknown>>

  if (!Array.isArray(stars) || !Array.isArray(joined) || stars.length > MAX_STAR_COUNT) {
    return EMPTY_CONSTELLATION
  }

  const readStars = stars.map(toJoinableStar).filter((star): star is JoinableStar => star !== undefined)

  if (readStars.length !== stars.length) {
    return EMPTY_CONSTELLATION
  }

  return {
    stars: readStars,
    joined: joined
      .filter((starIndex): starIndex is number => Number.isInteger(starIndex) && starIndex in readStars)
      .slice(0, MAX_JOIN_COUNT),
    name: typeof name === 'string' ? name.slice(0, CONSTELLATION_NAME_MAX_LENGTH) : EMPTY_CONSTELLATION.name,
  }
}
