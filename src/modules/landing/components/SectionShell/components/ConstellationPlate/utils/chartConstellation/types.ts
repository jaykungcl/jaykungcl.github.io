import type { NameSide } from 'modules/landing/components/SectionShell/constants'
import type { ConstellationStar, PlateFrame } from 'modules/landing/components/SectionShell/types'
import type { Point } from 'modules/landing/types'

import type { GetRestTransformReturn } from './utils/getRestTransform/types'

/**
 * Parameters for `chartConstellation`.
 */
export interface ChartConstellationParams {
  /** The constellation's stars, in equatorial coordinates. */
  stars: ConstellationStar[]
  /** Where the engraving puts the sky. */
  frame: PlateFrame
}

/**
 * A star placed on a plate, in the plate's view-box units, on the engraving's own star.
 */
export interface ChartedStar extends Point {
  /** The dot's radius; brighter stars are larger. */
  radius: number
  /** The star's proper name, when it has one worth printing. */
  name?: string
  /** The side of the star its name is printed on. */
  nameSide?: NameSide
}

/**
 * What `chartConstellation` returns.
 */
export interface ChartConstellationReturn {
  /** One entry per star, in the order given. */
  stars: ChartedStar[]
  /** How the whole figure is moved and enlarged while it rests. */
  rest: GetRestTransformReturn
}
