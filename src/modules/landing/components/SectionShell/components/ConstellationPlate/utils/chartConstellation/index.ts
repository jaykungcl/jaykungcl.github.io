import { STAR_NAME_GAP } from 'modules/landing/components/SectionShell/components/ConstellationPlate/constants'
import { NameSide } from 'modules/landing/components/SectionShell/constants'

import { MIN_STAR_RADIUS, RADIUS_AT_MAGNITUDE_ZERO, RADIUS_PER_MAGNITUDE, ROUND_TO } from './constants'
import type { ChartConstellationParams, ChartConstellationReturn, ChartedStar } from './types'
import getRestTransform from './utils/getRestTransform'
import { NAME_CHAR_WIDTH } from './utils/getRestTransform/constants'
import toEcliptic from './utils/toEcliptic'

const round = (value: number): number => Math.round(value * ROUND_TO) / ROUND_TO

/**
 * Lays a constellation's stars out on its engraved plate: each star lands on the
 * star the engraver drew for it, and the figure as a whole gets a resting place in
 * the middle of the plate.
 *
 * @remarks
 * - Old zodiac plates are drawn on the ecliptic grid, seen from outside the sphere:
 *   longitude runs to the right. Each star is converted to that grid and placed by
 *   the plate's frame.
 * - A dot's radius is given for the resting figure and divided by the resting scale,
 *   so it looks the same size on every plate while at rest.
 * - A star's name goes on the side its data asks for, the right by default.
 *
 * @param params.stars - The constellation's stars, in equatorial coordinates
 * @param params.frame - Where the engraving puts the sky
 * @returns The charted stars, in the order given, and the figure's resting transform
 *
 * @example One star on the ecliptic at the frame's own longitude sits at the frame's origin
 * ```ts
 * chartConstellation({
 *   stars: [{ raHours: 0, decDeg: 0, magnitude: 1 }],
 *   frame: { lonDeg: 0, at: { x: 60, y: 50 }, perLonDeg: { x: 5, y: 0 }, perLatDeg: { x: 0, y: -5 }, taperPerLatDeg: 0 },
 * })
 * // { stars: [{ x: 60, y: 50, radius: 2.28, name: undefined, nameSide: undefined }], rest: { x: 24, y: 20, scale: 1.6 } }
 * ```
 */
export default function chartConstellation({ stars, frame }: ChartConstellationParams): ChartConstellationReturn {
  const placed = stars.map((star): ChartedStar => {
    const { lonDeg, latDeg } = toEcliptic(star)
    const along = (lonDeg - frame.lonDeg) * (1 + frame.taperPerLatDeg * latDeg)

    return {
      x: round(frame.at.x + along * frame.perLonDeg.x + latDeg * frame.perLatDeg.x),
      y: round(frame.at.y + along * frame.perLonDeg.y + latDeg * frame.perLatDeg.y),
      radius: Math.max(MIN_STAR_RADIUS, RADIUS_AT_MAGNITUDE_ZERO - star.magnitude * RADIUS_PER_MAGNITUDE),
      name: star.name,
      nameSide: star.name === undefined ? undefined : (star.nameSide ?? NameSide.Right),
    }
  })
  const named = placed.find((star): boolean => star.name !== undefined)
  const rest = getRestTransform({
    points: placed,
    label: named && {
      at: named,
      side: named.nameSide ?? NameSide.Right,
      width: named.radius + STAR_NAME_GAP + (named.name?.length ?? 0) * NAME_CHAR_WIDTH,
    },
  })

  return {
    stars: placed.map((star): ChartedStar => ({ ...star, radius: round(star.radius / rest.scale) })),
    rest,
  }
}
