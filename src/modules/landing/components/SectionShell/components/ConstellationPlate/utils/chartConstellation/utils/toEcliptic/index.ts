import type { SkyPosition } from 'modules/landing/types'

import { DEG_PER_HOUR, DEG_PER_RAD, FULL_TURN_DEG, OBLIQUITY_DEG } from './constants'
import type { ToEclipticReturn } from './types'

/**
 * Converts a place in the sky from equatorial coordinates (right ascension and
 * declination) to ecliptic ones, the grid old zodiac charts are drawn on.
 *
 * @param position - The place, as right ascension in hours and declination in degrees
 * @returns Its ecliptic longitude (0 to 360) and latitude, in degrees
 *
 * @example Antares, just south of the ecliptic
 * ```ts
 * toEcliptic({ raHours: 16.49, decDeg: -26.43 })
 * // { lonDeg: 249.76…, latDeg: -4.57… }
 * ```
 *
 * @example The March equinox is the origin of both grids
 * ```ts
 * toEcliptic({ raHours: 0, decDeg: 0 })
 * // { lonDeg: 0, latDeg: 0 }
 * ```
 */
export default function toEcliptic(position: SkyPosition): ToEclipticReturn {
  const ra = (position.raHours * DEG_PER_HOUR) / DEG_PER_RAD
  const dec = position.decDeg / DEG_PER_RAD
  const tilt = OBLIQUITY_DEG / DEG_PER_RAD
  const lat = Math.asin(Math.sin(dec) * Math.cos(tilt) - Math.cos(dec) * Math.sin(tilt) * Math.sin(ra))
  const lon = Math.atan2(Math.sin(ra) * Math.cos(tilt) + Math.tan(dec) * Math.sin(tilt), Math.cos(ra))

  return {
    lonDeg: (lon * DEG_PER_RAD + FULL_TURN_DEG) % FULL_TURN_DEG,
    latDeg: lat * DEG_PER_RAD,
  }
}
