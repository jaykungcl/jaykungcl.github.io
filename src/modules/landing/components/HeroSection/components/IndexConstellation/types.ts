import type { Point, SectionLink } from 'modules/landing/types'

import type { IndexLabelSide } from './constants'

/**
 * Props for {@link IndexConstellation}.
 */
export interface IndexConstellationProps {
  /** The sections to label, in page order; one per labelled star. */
  links: SectionLink[]
  className?: string
}

/**
 * A star of the index constellation, in view-box units.
 */
export interface IndexStar extends Point {
  radius: number
}

/**
 * A section's star: where it is, how big, and the side its label hangs on.
 */
export interface IndexAnchor extends IndexStar {
  side: IndexLabelSide
}
