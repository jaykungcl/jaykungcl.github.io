import useLocalTime from './hooks/useLocalTime'
import { NOTE_SEPARATOR, PLACE_JOINER } from './locales'
import { ClockNote, ClockRoot, ClockTime } from './styled'
import type { LocalTimeProps } from './types'
import getLeadNote from './utils/getLeadNote'

/**
 * The time right now where the site's owner lives, and how far that is from the
 * visitor's own clock. Props: {@link LocalTimeProps}.
 *
 * @remarks
 * - Before the clock starts, and without scripts, it prints the place and its zone
 *   on the same two lines, so nothing moves when the time arrives.
 * - It changes once a minute, as the minute turns.
 *
 * @example States
 * ```tsx
 * // before mount — "Bangkok" over "UTC+7"
 * // running — "16:42 in Bangkok" over "UTC+7 · 6 hours ahead of you"
 * <LocalTime client:visible place="Bangkok" timeZone="Asia/Bangkok" zoneLabel="UTC+7" />
 * ```
 */
// NOTE: a self-contained widget: the reading depends only on the clock, the same wherever it is placed
const LocalTime = ({ place, timeZone, zoneLabel, className }: LocalTimeProps) => {
  const reading = useLocalTime(timeZone)

  if (!reading) {
    return (
      <ClockRoot className={className}>
        <span>{place}</span>
        <ClockNote>{zoneLabel}</ClockNote>
      </ClockRoot>
    )
  }

  return (
    <ClockRoot className={className}>
      <span>
        <ClockTime dateTime={reading.time}>{reading.time}</ClockTime>
        {`${PLACE_JOINER}${place}`}
      </span>
      <ClockNote>{`${zoneLabel}${NOTE_SEPARATOR}${getLeadNote(reading.leadMinutes)}`}</ClockNote>
    </ClockRoot>
  )
}

export default LocalTime
