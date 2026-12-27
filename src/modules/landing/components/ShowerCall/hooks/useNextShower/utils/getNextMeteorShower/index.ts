import type { MeteorShower } from 'modules/landing/components/ShowerCall/types'

import { METEOR_SHOWERS } from './constants'

/**
 * Finds the first annual meteor shower that peaks on or after a date, by the
 * date's local calendar day.
 *
 * @param date - The day to count from
 * @returns The shower peaking that day or next; after the year's last, next year's first
 *
 * @example Mid-summer
 * ```ts
 * getNextMeteorShower(new Date(2026, 6, 1)) // { name: 'Perseids', month: 7, day: 12 }
 * ```
 *
 * @example On a peak night
 * ```ts
 * getNextMeteorShower(new Date(2026, 11, 14)) // { name: 'Geminids', month: 11, day: 14 }
 * ```
 *
 * @example After the year's last shower
 * ```ts
 * getNextMeteorShower(new Date(2026, 11, 27)) // { name: 'Quadrantids', month: 0, day: 3 }
 * ```
 */
export default function getNextMeteorShower(date: Date): MeteorShower {
  const month = date.getMonth()
  const day = date.getDate()
  const upcoming = METEOR_SHOWERS.find(
    (shower): boolean => shower.month > month || (shower.month === month && shower.day >= day),
  )

  return upcoming ?? METEOR_SHOWERS[0]
}
