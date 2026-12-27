/**
 * Props for {@link ShowerCall}.
 */
export interface ShowerCallProps {
  className?: string
}

/**
 * One of the year's meteor showers and the night it peaks.
 */
export interface MeteorShower {
  name: string
  /** Month of the peak, counted from 0 as `Date` does. */
  month: number
  /** Day of the month of the peak. */
  day: number
}
