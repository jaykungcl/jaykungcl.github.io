import type { SkyPosition } from 'modules/landing/types'

import type { GreatCircleKind } from './constants'

/**
 * Props for {@link SkyGrid}.
 */
export interface SkyGridProps {
  className?: string
}

/**
 * A coordinate printed on the grid at a place in the sky.
 */
export interface GridLabel extends SkyPosition {
  text: string
}

/**
 * A great circle of the sky drawn on the chart, such as the ecliptic.
 */
export interface GreatCircleLine {
  kind: GreatCircleKind
  /** The point 90° from every point of the circle, which fixes it. */
  pole: SkyPosition
  /** The name printed along the line. */
  label: string
  /** How far along the drawn line the name starts, in view-box units. */
  labelOffset: number
}
