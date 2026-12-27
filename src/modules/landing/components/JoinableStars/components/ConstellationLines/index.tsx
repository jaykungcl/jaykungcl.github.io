import { SEGMENT_PATH_LENGTH } from './constants'
import { LinesRoot, Segment } from './styled'
import type { ConstellationLinesProps } from './types'

/**
 * The lines of a visitor's drawing, one between each star and the next.
 * Decoration only. Props: {@link ConstellationLinesProps}.
 *
 * @remarks
 * - Coordinates are percentages of the SVG itself, so lines keep an even width and
 *   stay on their stars however the box is stretched.
 * - A new segment draws itself in; earlier ones stay put because their keys are stable.
 *
 * @example States
 * ```tsx
 * // fewer than two stars — nothing is drawn
 * <ConstellationLines stars={[{ x: 7, y: 34 }]} />
 *
 * // two or more — one line per pair
 * <ConstellationLines stars={[{ x: 7, y: 34 }, { x: 28, y: 42 }]} />
 * ```
 */
const ConstellationLines = ({ stars, className }: ConstellationLinesProps) => (
  <LinesRoot className={className} aria-hidden="true">
    {stars.slice(1).map((star, previousIndex) => (
      <Segment
        key={`segment-${previousIndex}`}
        x1={`${stars[previousIndex].x}%`}
        y1={`${stars[previousIndex].y}%`}
        x2={`${star.x}%`}
        y2={`${star.y}%`}
        pathLength={SEGMENT_PATH_LENGTH}
      />
    ))}
  </LinesRoot>
)

export default ConstellationLines
