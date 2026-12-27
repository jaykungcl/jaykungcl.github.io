import { MoonPhaseName } from 'modules/landing/components/SkyObject/constants'

/**
 * NOTE: the new moon of 6 January 2000, 18:14 UTC, the usual reference for this sum.
 */
export const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14)

/**
 * NOTE: the mean time from one new moon to the next. Real months run up to about
 * half a day either side of it, which is the error of this sum.
 */
export const SYNODIC_MONTH_DAYS = 29.530588853

export const FULL_TURN_RAD = 2 * Math.PI

export const HALF = 0.5

/**
 * NOTE: in cycle order from new moon, each name covering an eighth of the cycle
 * centred on its moment.
 */
export const MOON_PHASE_ORDER: MoonPhaseName[] = [
  MoonPhaseName.New,
  MoonPhaseName.WaxingCrescent,
  MoonPhaseName.FirstQuarter,
  MoonPhaseName.WaxingGibbous,
  MoonPhaseName.Full,
  MoonPhaseName.WaningGibbous,
  MoonPhaseName.LastQuarter,
  MoonPhaseName.WaningCrescent,
]
