import { useEffect, useState } from 'react'

import { MINUTE_MS } from 'common/constants'
import type { LocalTimeReading } from 'modules/landing/components/LocalTime/types'

import getLocalTimeReading from './utils/getLocalTimeReading'

/**
 * The time in another time zone, kept current while the page stays open.
 *
 * @remarks
 * - Read after mount from the visitor's clock, so the server-rendered page and the
 *   first client render agree and hydration never mismatches.
 * - Read again as each minute turns, which is the only time the value changes.
 *
 * @param timeZone - IANA name of the zone, such as `Asia/Bangkok`
 * @returns The reading, or `undefined` before mount
 *
 * @example
 * ```tsx
 * const reading = useLocalTime('Asia/Bangkok')
 * ```
 */
export default function useLocalTime(timeZone: string): LocalTimeReading | undefined {
  const [reading, setReading] = useState<LocalTimeReading>()

  useEffect(() => {
    let timeoutId = 0

    const readClock = (): void => {
      const now = new Date()

      setReading(getLocalTimeReading({ now, timeZone }))
      timeoutId = window.setTimeout(readClock, MINUTE_MS - (now.getTime() % MINUTE_MS))
    }

    readClock()

    return (): void => {
      window.clearTimeout(timeoutId)
    }
  }, [timeZone])

  return reading
}
