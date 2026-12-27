import buildGreatCirclePath from 'modules/landing/components/SkyBackdrop/components/SkyGrid/utils/buildGreatCirclePath'

import { CIRCLE_ID_PREFIX, LABEL_LIFT } from './constants'
import { CircleName, CirclePath } from './styled'
import type { GreatCircleProps } from './types'

/**
 * One great circle of the sky on the chart, with its name printed along it.
 * Decoration only. Props: {@link GreatCircleProps}.
 *
 * @remarks
 * - The line is worked out from the circle's pole, so it sits where the chart's
 *   projection puts it, not where it happens to look good.
 * - The name fades once the page scrolls past the hero, so it never sits behind text.
 *
 * @example States
 * ```tsx
 * // default — inside the grid's SVG; the kind picks the line style
 * <GreatCircle circle={GREAT_CIRCLE_MAPPER[GreatCircleKind.Ecliptic]} />
 * ```
 */
const GreatCircle = ({ circle, className }: GreatCircleProps) => {
  const pathId = `${CIRCLE_ID_PREFIX}${circle.kind}`

  return (
    <g className={className}>
      <CirclePath id={pathId} d={buildGreatCirclePath(circle.pole)} data-kind={circle.kind} />
      <CircleName dy={LABEL_LIFT}>
        <textPath href={`#${pathId}`} startOffset={circle.labelOffset}>
          {circle.label}
        </textPath>
      </CircleName>
    </g>
  )
}

export default GreatCircle
