import { DAY_MS } from 'common/constants'
import type { MoonPhase } from 'modules/landing/components/SkyObject/types'

import { FULL_TURN_RAD, HALF, MOON_PHASE_ORDER, REFERENCE_NEW_MOON_MS, SYNODIC_MONTH_DAYS } from './constants'

/**
 * Works out the Moon's phase at an instant by counting mean lunar months from a
 * known new moon.
 *
 * @remarks
 * - Good to about half a day, which is plenty for a drawing; it is not an ephemeris.
 *
 * @param date - The instant to work out the phase for
 * @returns Where the Moon is in its cycle, how much of it is lit, and the phase's name
 *
 * @example The full moon of 24 December 2026
 * ```ts
 * getMoonPhase(new Date('2026-12-24T01:28Z'))
 * // { cycle: 0.495…, illumination: 0.999…, name: MoonPhaseName.Full }
 * ```
 *
 * @example Three and a half days later
 * ```ts
 * getMoonPhase(new Date('2026-12-27T12:00Z'))
 * // { cycle: 0.611…, illumination: 0.882…, name: MoonPhaseName.WaningGibbous }
 * ```
 */
export default function getMoonPhase(date: Date): MoonPhase {
  const daysSinceNewMoon = (date.getTime() - REFERENCE_NEW_MOON_MS) / DAY_MS
  const daysIntoCycle = ((daysSinceNewMoon % SYNODIC_MONTH_DAYS) + SYNODIC_MONTH_DAYS) % SYNODIC_MONTH_DAYS
  const cycle = daysIntoCycle / SYNODIC_MONTH_DAYS
  const illumination = (1 - Math.cos(cycle * FULL_TURN_RAD)) * HALF
  const name = MOON_PHASE_ORDER[Math.floor(cycle * MOON_PHASE_ORDER.length + HALF) % MOON_PHASE_ORDER.length]

  return { cycle, illumination, name }
}
