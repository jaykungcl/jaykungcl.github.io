/**
 * Props for {@link Meteors}.
 */
export interface MeteorsProps {
  className?: string
}

/**
 * Where a shooting star starts and which way it flies.
 */
export interface MeteorTrack {
  /** Start, in viewport-width units from the left. */
  x: number
  /** Start, in large-viewport-height units from the top. */
  y: number
  /** Direction of flight, clockwise from pointing right. */
  angleDeg: number
  /** Seconds before it first flies. */
  delayS: number
}

/**
 * A shooting star that comes back on its own period.
 */
export interface RecurringMeteor extends MeteorTrack {
  /** Seconds between one flight and the next. */
  periodS: number
}
