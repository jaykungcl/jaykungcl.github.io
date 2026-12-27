/**
 * Input of `scrollToEased`.
 */
export interface ScrollToEasedParams {
  /** Where to end up, in pixels from the top of the page. */
  top: number
  /** How long the trip takes. */
  durationMs: number
}

/**
 * Stops the glide where it is; returned by `scrollToEased`. Safe to call after it
 * has finished.
 */
export type ScrollToEasedReturn = () => void
