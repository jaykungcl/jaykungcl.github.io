import type { StarDepth } from './constants'

/**
 * Props for {@link SkyBackdrop}.
 */
export interface SkyBackdropProps {
  className?: string
}

/**
 * One depth of the star field: how many stars it holds, how bright they are and
 * how far the layer travels over a full scroll of the page.
 */
export interface StarLayerConfig {
  depth: StarDepth
  /** Fixes the star positions, so every build draws the same sky. */
  seed: number
  /** Stars shown at every width. */
  count: number
  /** Extra stars shown from the `md` breakpoint up, where the sky is wider. */
  wideCount: number
  /** Stars that blink on their own rhythm, shown at every width. */
  blinkCount: number
  minOpacityPercent: number
  maxOpacityPercent: number
  /** Largest shadow spread; a star's diameter is `1px + 2 × spread`. */
  maxSpreadPx: number
  /** Distance the layer moves up over a full scroll, in large-viewport-height units. */
  driftLvh: number
  /** Seconds the layer takes to slide one viewport width on its own; shorter reads as nearer. */
  driftPeriodS: number
}
