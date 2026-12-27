import type { Point } from 'modules/landing/types'

/**
 * Props for {@link JoinableStars}.
 */
export interface JoinableStarsProps {
  className?: string
}

/**
 * One pressable star: where it sits in the star box, in percentages, and how big
 * its dot is.
 */
export interface JoinableStar extends Point {
  /** The dot's diameter in pixels. */
  size: number
}

/**
 * A visitor's sky: the stars scattered for them, the ones they joined and the name
 * they gave the shape.
 */
export interface Constellation {
  /** The stars on offer; a new scatter on every visit until a drawing is kept. */
  stars: JoinableStar[]
  /** Indexes into `stars`, in the order they were joined. */
  joined: number[]
  /** Empty until the visitor names it. */
  name: string
}
