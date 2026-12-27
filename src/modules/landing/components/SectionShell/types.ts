import type { ReactNode } from 'react'

import type { Point, SectionLink, SkyPosition } from 'modules/landing/types'

import type { NameSide } from './constants'

/**
 * Props for {@link SectionShell}.
 */
export interface SectionShellProps {
  /** Names the section: its anchor id, order number and title. */
  link: SectionLink
  /** The section's content, laid out beside the heading. */
  children: ReactNode
  className?: string
  /** Something hidden in the section's empty sky; it positions itself. */
  discovery?: ReactNode
}

/**
 * One star of a constellation's figure, where it really is in the sky.
 */
export interface ConstellationStar extends SkyPosition {
  /** Apparent magnitude; the lower, the brighter. */
  magnitude: number
  /** The star's proper name, printed beside it when given. */
  name?: string
  /** The side of the star the name is printed on; the right when not given. */
  nameSide?: NameSide
}

/**
 * Where an engraved plate puts the sky: its own grid of ecliptic longitude and
 * latitude, measured on the art in the plate's view-box units.
 */
export interface PlateFrame {
  /** The ecliptic longitude, in degrees, the frame is measured from. */
  lonDeg: number
  /** Where that longitude meets the ecliptic on the plate. */
  at: Point
  /** How far one degree of longitude moves a star across the plate. */
  perLonDeg: Point
  /** How far one degree of latitude moves a star across the plate. */
  perLatDeg: Point
  /** How much the longitude scale changes per degree of latitude, as the engraver's meridians lean together. */
  taperPerLatDeg: number
}

/**
 * A constellation as a chart draws it: its stars, the lines between them, and the
 * engraved figure they belong to.
 */
export interface ConstellationFigure {
  stars: ConstellationStar[]
  /** Each entry is one unbroken line through stars, as indexes into `stars`. */
  lines: number[][]
  /** The engraved figure, as a path under `public/`. */
  art: string
  /** Where the engraving puts the sky, so the stars can be drawn on its own stars. */
  frame: PlateFrame
}

/**
 * What is printed under a constellation.
 */
export interface ConstellationCopy {
  /** The constellation's Latin name. */
  name: string
  /** What the name means, such as `the Scales`. */
  epithet: string
  /** The days of the year the Sun spends inside its borders. */
  sunDates: string
}
