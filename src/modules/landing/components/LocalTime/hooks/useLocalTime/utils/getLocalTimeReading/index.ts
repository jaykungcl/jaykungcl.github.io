import { MINUTE_MS } from 'common/constants'
import type { LocalTimeReading } from 'modules/landing/components/LocalTime/types'

import { CLOCK_FORMAT, CLOCK_LOCALE } from './constants'
import type { GetLocalTimeReadingParams } from './types'

/**
 * Reads the clock in another time zone and how far it is from the visitor's own.
 *
 * @remarks
 * - The zone's offset is worked out from the date the zone itself shows, so
 *   daylight-saving time is followed on both sides.
 *
 * @param params - {@link GetLocalTimeReadingParams}
 * @returns The time there and its lead over the visitor
 *
 * @example
 * ```ts
 * // read from a clock set to London in winter
 * getLocalTimeReading({ now: new Date('2026-01-05T09:42:10Z'), timeZone: 'Asia/Bangkok' })
 * // { time: '16:42', leadMinutes: 420 }
 * ```
 */
export default function getLocalTimeReading({ now, timeZone }: GetLocalTimeReadingParams): LocalTimeReading {
  const fields: Partial<Record<Intl.DateTimeFormatPartTypes, string>> = {}

  for (const part of new Intl.DateTimeFormat(CLOCK_LOCALE, { ...CLOCK_FORMAT, timeZone }).formatToParts(now)) {
    fields[part.type] = part.value
  }

  const shownAsUtc = Date.UTC(
    Number(fields.year),
    Number(fields.month) - 1,
    Number(fields.day),
    Number(fields.hour),
    Number(fields.minute),
  )
  const minuteStart = now.getTime() - (now.getTime() % MINUTE_MS)
  const zoneOffsetMinutes = (shownAsUtc - minuteStart) / MINUTE_MS

  return {
    time: `${fields.hour}:${fields.minute}`,
    leadMinutes: zoneOffsetMinutes + now.getTimezoneOffset(),
  }
}
