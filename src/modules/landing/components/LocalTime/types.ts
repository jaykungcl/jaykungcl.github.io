/**
 * Props for {@link LocalTime}.
 */
export interface LocalTimeProps {
  /** The city the clock is read in, as printed beside the time. */
  place: string
  /** IANA name of that city's time zone, such as `Asia/Bangkok`. */
  timeZone: string
  /** That zone's offset as printed, such as `UTC+7`. */
  zoneLabel: string
  className?: string
}

/**
 * The time somewhere else, set against the visitor's own.
 */
export interface LocalTimeReading {
  /** Hours and minutes there on a 24-hour clock, such as `16:42`. */
  time: string
  /** How far that place is ahead of the visitor, in minutes; negative when it is behind. */
  leadMinutes: number
}
