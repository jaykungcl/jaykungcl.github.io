import type { Point } from 'modules/landing/types'

import type { GridLabel } from './types'

export enum GreatCircleKind {
  Equator = 'equator',
  Ecliptic = 'ecliptic',
  Galactic = 'galactic',
}

/**
 * NOTE: the chart is laid out on a 1440 by 900 sheet that covers the screen. It is
 * drawn past that sheet on three sides, as far as a turn of 20° about the pole can
 * bring into view and no further: 273.6 to the left, 396 above and 54 below.
 */
export const GRID_VIEW_BOX = '-273.6 -396 1713.6 1350'

/**
 * NOTE: the chart is an azimuthal equidistant projection about the north celestial
 * pole, the usual one for a polar star chart: the pole sits at this point, off the
 * top-right corner, and distance from it grows evenly with angle. `GridFrame` in
 * `styled.ts` repeats the view box's shape, and this point as a fraction of it.
 */
export const GRID_POLE: Point = { x: 1120, y: -80 }

export const GRID_PX_PER_DEG = 9

/**
 * NOTE: the direction, clockwise from the right, in which 18h of right ascension
 * points. Right ascension grows anticlockwise, as it does looking up at the pole.
 */
export const GRID_ANGLE_AT_18H_DEG = 95

export const GRID_REFERENCE_HOUR = 18

export const DEG_PER_HOUR = 15

export const POLE_DEC_DEG = 90

/**
 * NOTE: circles of declination every 20°. The one at 0°, the celestial equator, is
 * drawn with the great circles instead.
 */
export const GRID_DECLINATIONS_DEG = [80, 60, 40, 20, -20, -40, -60]

export const GRID_HOURS = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]

/**
 * NOTE: hour lines start short of the pole, as on a printed chart, where they
 * would otherwise crowd into a blot.
 */
export const HOUR_LINE_FROM_DEC_DEG = 80

export const HOUR_LINE_TO_DEC_DEG = -78

const TICKS_PER_HOUR = 3

const TICK_COUNT = (GRID_HOURS.length - 1) * TICKS_PER_HOUR + 1

/**
 * NOTE: the equator carries the chart's right-ascension scale: a tick every 20 minutes.
 */
export const EQUATOR_TICK_HOURS = [...Array(TICK_COUNT).keys()].map(
  (step): number => GRID_HOURS[0] + step / TICKS_PER_HOUR,
)

export const EQUATOR_TICK_HALF_DEG = 0.45

export const GRID_LABELS: GridLabel[] = [
  { raHours: 14, decDeg: 50, text: '14h' },
  { raHours: 16, decDeg: 50, text: '16h' },
  { raHours: 18, decDeg: 50, text: '18h' },
  { raHours: 20, decDeg: 50, text: '20h' },
  { raHours: 17, decDeg: 60, text: '+60°' },
  { raHours: 17, decDeg: 40, text: '+40°' },
]

export const GRID_LABEL_SHIFT_PX = 6
