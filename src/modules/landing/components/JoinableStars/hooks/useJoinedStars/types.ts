import type { Constellation } from 'modules/landing/components/JoinableStars/types'

/**
 * What `useJoinedStars` gives a component.
 */
export interface UseJoinedStarsReturn {
  /** The visitor's sky; no stars until mount, no drawing until a star is joined. */
  constellation: Constellation
  /** Adds a star to the end of the drawing, by its index in the sky's `stars`. */
  joinStar: (starIndex: number) => void
  /** Sets the drawing's name, cut to the longest name allowed. */
  renameConstellation: (name: string) => void
  /** Forgets the drawing and its name, here and in storage; the stars stay. */
  clearConstellation: () => void
}
