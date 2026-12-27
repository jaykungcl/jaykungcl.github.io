import {
  DEG_PER_HOUR,
  GRID_ANGLE_AT_18H_DEG,
  GRID_POLE,
  GRID_PX_PER_DEG,
  GRID_REFERENCE_HOUR,
  POLE_DEC_DEG,
} from 'modules/landing/components/SkyBackdrop/components/SkyGrid/constants'
import type { Point, SkyPosition } from 'modules/landing/types'

import { DEG_PER_RAD, ROUND_TO } from './constants'

/**
 * Places a point of the sky on the chart: an azimuthal equidistant projection about
 * the north celestial pole, where distance from the pole is the angle from it and
 * right ascension turns anticlockwise.
 *
 * @param position - {@link SkyPosition}
 * @returns The point in the grid's view-box units, to a tenth
 *
 * @example The pole itself
 * ```ts
 * projectSky({ raHours: 0, decDeg: 90 }) // { x: 1120, y: -80 }
 * ```
 *
 * @example A point on the celestial equator
 * ```ts
 * projectSky({ raHours: 18, decDeg: 0 }) // { x: 1049.4, y: 726.9 }
 * ```
 */
export default function projectSky({ raHours, decDeg }: SkyPosition): Point {
  const radius = (POLE_DEC_DEG - decDeg) * GRID_PX_PER_DEG
  const angle = (GRID_ANGLE_AT_18H_DEG - (raHours - GRID_REFERENCE_HOUR) * DEG_PER_HOUR) / DEG_PER_RAD

  return {
    x: Math.round((GRID_POLE.x + radius * Math.cos(angle)) * ROUND_TO) / ROUND_TO,
    y: Math.round((GRID_POLE.y + radius * Math.sin(angle)) * ROUND_TO) / ROUND_TO,
  }
}
