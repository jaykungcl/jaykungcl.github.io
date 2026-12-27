/**
 * Input of `buildBlinkStars`.
 */
export interface BuildBlinkStarsParams {
  /** Fixes the stars: the same seed always gives the same ones. */
  seed: number
  /** How many stars to place. */
  count: number
  /** Height of the area to scatter over, in large-viewport-height units. */
  heightLvh: number
}

/**
 * A star that dims and brightens on its own rhythm, as CSS-ready values.
 */
export interface BlinkStar {
  /** Horizontal position, such as `41.52vw`. */
  x: string
  /** Vertical position, such as `63.10lvh`. */
  y: string
  /** Diameter, such as `2.61px`. */
  size: string
  /** Length of one dim-and-brighten cycle, such as `4.87s`. */
  duration: string
  /** A negative delay, so the star starts part-way through its cycle. */
  delay: string
}

/**
 * Result of `buildBlinkStars`.
 */
export type BuildBlinkStarsReturn = BlinkStar[]
