import type { MeteorTrack, RecurringMeteor } from './types'

/**
 * NOTE: the periods are primes, so the three never settle into a pattern a
 * visitor could learn; together they give about one streak every 12 seconds.
 */
export const RECURRING_METEORS: RecurringMeteor[] = [
  { x: 74, y: 9, angleDeg: 152, periodS: 29, delayS: 6 },
  { x: 16, y: 24, angleDeg: 27, periodS: 37, delayS: 15 },
  { x: 58, y: 44, angleDeg: 161, periodS: 43, delayS: 27 },
]

/**
 * NOTE: a shower falls from one point in the sky, so these share a direction,
 * give or take a few degrees.
 */
export const SHOWER_METEORS: MeteorTrack[] = [
  { x: 82, y: 6, angleDeg: 150, delayS: 0 },
  { x: 48, y: 12, angleDeg: 154, delayS: 0.35 },
  { x: 94, y: 30, angleDeg: 147, delayS: 0.6 },
  { x: 66, y: 4, angleDeg: 152, delayS: 1 },
  { x: 36, y: 28, angleDeg: 156, delayS: 1.3 },
  { x: 88, y: 48, angleDeg: 149, delayS: 1.7 },
  { x: 58, y: 22, angleDeg: 151, delayS: 2.1 },
  { x: 74, y: 38, angleDeg: 155, delayS: 2.6 },
  { x: 90, y: 16, angleDeg: 148, delayS: 2.9 },
  { x: 42, y: 8, angleDeg: 153, delayS: 3.3 },
  { x: 68, y: 52, angleDeg: 150, delayS: 3.8 },
  { x: 84, y: 26, angleDeg: 156, delayS: 4.4 },
]
