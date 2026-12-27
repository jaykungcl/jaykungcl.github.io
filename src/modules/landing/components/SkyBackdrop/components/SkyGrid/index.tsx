import GreatCircle from './components/GreatCircle'
import {
  EQUATOR_TICK_HALF_DEG,
  EQUATOR_TICK_HOURS,
  GRID_DECLINATIONS_DEG,
  GRID_HOURS,
  GRID_LABEL_SHIFT_PX,
  GRID_LABELS,
  GRID_POLE,
  GRID_PX_PER_DEG,
  GRID_VIEW_BOX,
  HOUR_LINE_FROM_DEC_DEG,
  HOUR_LINE_TO_DEC_DEG,
  POLE_DEC_DEG,
} from './constants'
import { GREAT_CIRCLES } from './mappers'
import { EquatorTicks, GridFrame, GridLabels, GridLines, GridRoot } from './styled'
import type { SkyGridProps } from './types'
import projectSky from './utils/projectSky'

/**
 * The star-atlas grid: a polar chart about the north celestial pole, off the
 * top-right corner, with circles of declination, lines of right ascension, and the
 * three great circles an atlas marks: the celestial equator with its hour scale,
 * the ecliptic and the galactic equator. Props: {@link SkyGridProps}.
 *
 * @remarks
 * - Everything is placed by one projection, so the lines stand where they do on a
 *   real chart of this part of the sky.
 * - The whole grid turns about its pole as the page scrolls, the way the sky turns
 *   overnight, and dims so it stays behind the text sections.
 * - It is drawn once and turned as a picture, so scrolling never redraws it. The
 *   chart reaches past the screen on purpose: those parts turn into view.
 *
 * @example States
 * ```tsx
 * // default — covers its positioned parent from the top-right corner
 * <SkyGrid />
 * ```
 */
const SkyGrid = ({ className }: SkyGridProps) => (
  <GridFrame className={className}>
    <GridRoot viewBox={GRID_VIEW_BOX}>
      <GridLines>
        {GRID_DECLINATIONS_DEG.map((decDeg) => (
          <circle key={`dec-${decDeg}`} cx={GRID_POLE.x} cy={GRID_POLE.y} r={(POLE_DEC_DEG - decDeg) * GRID_PX_PER_DEG} />
        ))}
        {GRID_HOURS.map((raHours) => {
          const from = projectSky({ raHours, decDeg: HOUR_LINE_FROM_DEC_DEG })
          const to = projectSky({ raHours, decDeg: HOUR_LINE_TO_DEC_DEG })

          return <line key={`hour-${raHours}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
        })}
      </GridLines>
      <EquatorTicks>
        {EQUATOR_TICK_HOURS.map((raHours) => {
          const from = projectSky({ raHours, decDeg: EQUATOR_TICK_HALF_DEG })
          const to = projectSky({ raHours, decDeg: -EQUATOR_TICK_HALF_DEG })

          return <line key={`tick-${raHours}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
        })}
      </EquatorTicks>
      {GREAT_CIRCLES.map((circle) => (
        <GreatCircle key={circle.kind} circle={circle} />
      ))}
      <GridLabels>
        {GRID_LABELS.map((label) => {
          const at = projectSky(label)

          return (
            <text key={label.text} x={at.x + GRID_LABEL_SHIFT_PX} y={at.y}>
              {label.text}
            </text>
          )
        })}
      </GridLabels>
    </GridRoot>
  </GridFrame>
)

export default SkyGrid
