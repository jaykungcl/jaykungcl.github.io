import type { NameSide } from 'modules/landing/components/SectionShell/constants'
import type { Point } from 'modules/landing/types'

/**
 * A star's printed name, as far as it takes room beside the figure.
 */
export interface RestLabel {
  /** The star the name belongs to, where the engraving has it. */
  at: Point
  /** How wide the name is at rest, with its gap from the star. */
  width: number
  /** The side of the star it is printed on. */
  side: NameSide
}

/**
 * Parameters for `getRestTransform`.
 */
export interface GetRestTransformParams {
  /** The stars, where the engraving has them. */
  points: Point[]
  /** The printed name to make room for, when the figure has one. */
  label?: RestLabel
}

/**
 * How the figure is moved and enlarged while it rests: draw each point at
 * `x + point.x * scale`, `y + point.y * scale`.
 */
export interface GetRestTransformReturn {
  x: number
  y: number
  scale: number
}
