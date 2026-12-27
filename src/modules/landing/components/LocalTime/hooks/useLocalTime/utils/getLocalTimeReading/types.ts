/**
 * Params for {@link getLocalTimeReading}.
 */
export interface GetLocalTimeReadingParams {
  /** The moment to read, on the visitor's clock. */
  now: Date
  /** IANA name of the time zone to read it in, such as `Asia/Bangkok`. */
  timeZone: string
}
