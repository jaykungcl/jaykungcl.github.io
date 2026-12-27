import type { GreatCircleLine } from 'modules/landing/components/SkyBackdrop/components/SkyGrid/types'

/**
 * Props for {@link GreatCircle}.
 */
export interface GreatCircleProps {
  /** Which circle to draw, and the name to print along it. */
  circle: GreatCircleLine
  className?: string
}
