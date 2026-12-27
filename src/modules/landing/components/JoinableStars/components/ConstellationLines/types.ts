import type { Point } from 'modules/landing/types'

/**
 * Props for {@link ConstellationLines}.
 */
export interface ConstellationLinesProps {
  /** The joined stars in order, in percentages of the box; a line runs between each pair. */
  stars: Point[]
  className?: string
}
