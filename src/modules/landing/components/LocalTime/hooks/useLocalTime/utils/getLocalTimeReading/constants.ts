/**
 * NOTE: only the digits are read, so the locale just has to print Western numerals.
 */
export const CLOCK_LOCALE = 'en-GB'

export const CLOCK_FORMAT: Intl.DateTimeFormatOptions = {
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
}
