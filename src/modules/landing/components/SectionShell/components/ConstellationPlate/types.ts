import type { ConstellationCopy, ConstellationFigure } from 'modules/landing/components/SectionShell/types'

/**
 * Props for {@link ConstellationPlate}.
 */
export interface ConstellationPlateProps {
  /** The stars and lines to draw, the engraving, and where it puts the sky. */
  figure: ConstellationFigure
  /** The name, its meaning and the Sun's dates, printed underneath. */
  copy: ConstellationCopy
  className?: string
}
