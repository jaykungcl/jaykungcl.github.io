import { AHEAD_SUFFIX, BEHIND_SUFFIX, HOUR_UNIT, HOURS_UNIT, SAME_TIME_NOTE } from 'modules/landing/components/LocalTime/locales'

import { MINUTES_PER_HOUR } from './constants'

/**
 * Says how far a place's clock is from the visitor's, in hours.
 *
 * @param leadMinutes - Minutes the place is ahead of the visitor; negative when it is behind
 * @returns The note, such as `6 hours ahead of you`
 *
 * @example
 * ```ts
 * getLeadNote(360) // '6 hours ahead of you'
 * getLeadNote(-90) // '1.5 hours behind you'
 * getLeadNote(0) // 'the same time as yours'
 * ```
 */
export default function getLeadNote(leadMinutes: number): string {
  if (leadMinutes === 0) {
    return SAME_TIME_NOTE
  }

  const hours = Math.abs(leadMinutes) / MINUTES_PER_HOUR
  const unit = hours === 1 ? HOUR_UNIT : HOURS_UNIT
  const suffix = leadMinutes > 0 ? AHEAD_SUFFIX : BEHIND_SUFFIX

  return `${hours} ${unit} ${suffix}`
}
