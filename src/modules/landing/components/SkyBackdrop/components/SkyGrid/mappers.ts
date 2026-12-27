import { GreatCircleKind } from './constants'
import { ECLIPTIC_LABEL, EQUATOR_LABEL, GALACTIC_LABEL } from './locales'
import type { GreatCircleLine } from './types'

/**
 * NOTE: each great circle is fixed by its pole. The ecliptic's is tilted from the
 * celestial pole by the obliquity of the Earth's axis, 23.44°; the galactic
 * equator's is the north galactic pole in Coma Berenices (J2000). The label offsets
 * put each name in the open sky above the hero text and were set by eye.
 */
export const GREAT_CIRCLE_MAPPER: Record<GreatCircleKind, GreatCircleLine> = {
  [GreatCircleKind.Equator]: {
    kind: GreatCircleKind.Equator,
    pole: { raHours: 0, decDeg: 90 },
    label: EQUATOR_LABEL,
    labelOffset: 372,
  },
  [GreatCircleKind.Ecliptic]: {
    kind: GreatCircleKind.Ecliptic,
    pole: { raHours: 18, decDeg: 66.56 },
    label: ECLIPTIC_LABEL,
    labelOffset: 262,
  },
  [GreatCircleKind.Galactic]: {
    kind: GreatCircleKind.Galactic,
    pole: { raHours: 12.857, decDeg: 27.13 },
    label: GALACTIC_LABEL,
    labelOffset: 1125,
  },
}

export const GREAT_CIRCLES = Object.values(GREAT_CIRCLE_MAPPER)
