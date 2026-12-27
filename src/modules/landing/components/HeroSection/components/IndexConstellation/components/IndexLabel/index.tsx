import type { CSSProperties } from 'react'

import { INDEX_HEIGHT, INDEX_WIDTH } from 'modules/landing/components/HeroSection/components/IndexConstellation/constants'

import { DIAMETER_PER_RADIUS, FLARE_PATH, FLARE_VIEW_BOX, FULL_PERCENT, PRESS_OFF, SECTION_ARROW } from './constants'
import { LabelAnchor, LabelArrow, LabelIndex, LabelText, StarCore, StarFlare, StarOrbit } from './styled'
import type { IndexLabelProps } from './types'

/**
 * One section of the index constellation: its star and, hung from it, its name.
 * The star and the name are one link to that section. Props: {@link IndexLabelProps}.
 *
 * @remarks
 * - Placed in percentages of the chart, so it stays on the lines as the chart scales.
 * - Pointed at, or while a finger is down on it, the star flares into four points inside
 *   a slowly turning orbit, the name spreads out, and an arrow drops in beside it.
 *   Keyboard focus flares it too. The finger part needs the page to run
 *   `enableTouchPress`.
 *
 * @example States
 * ```tsx
 * // name below its star
 * <IndexLabel link={link} anchor={{ x: 44, y: 72, radius: 4, side: IndexLabelSide.Below }} />
 *
 * // name to the left, for a star with lines leaving to the right
 * <IndexLabel link={link} anchor={{ x: 252, y: 222, radius: 3.5, side: IndexLabelSide.Left }} />
 * ```
 */
const IndexLabel = ({ link, anchor, className }: IndexLabelProps) => {
  const position = {
    '--x': `${(anchor.x / INDEX_WIDTH) * FULL_PERCENT}%`,
    '--y': `${(anchor.y / INDEX_HEIGHT) * FULL_PERCENT}%`,
    '--size': `${anchor.radius * DIAMETER_PER_RADIUS}px`,
  } as CSSProperties

  return (
    <LabelAnchor className={className} href={`#${link.section}`} style={position} data-press={PRESS_OFF}>
      <StarOrbit />
      <StarFlare viewBox={FLARE_VIEW_BOX} aria-hidden="true">
        <path d={FLARE_PATH} />
      </StarFlare>
      <StarCore />
      <LabelText data-side={anchor.side}>
        <LabelIndex>{link.index}</LabelIndex> {link.title}
        <LabelArrow aria-hidden="true">{SECTION_ARROW}</LabelArrow>
      </LabelText>
    </LabelAnchor>
  )
}

export default IndexLabel
