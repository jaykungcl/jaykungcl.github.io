/**
 * Input of `buildStarShadows`.
 */
export interface BuildStarShadowsParams {
  /** Fixes the positions: the same seed always gives the same stars. */
  seed: number
  /** How many stars to place. */
  count: number
  /** Height of the area to scatter over, in large-viewport-height units. */
  heightLvh: number
  minOpacityPercent: number
  maxOpacityPercent: number
  /** Largest shadow spread; a star's diameter is `1px + 2 × spread`. */
  maxSpreadPx: number
}
