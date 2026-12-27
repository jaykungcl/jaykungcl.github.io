import toPointList from 'modules/landing/utils/toPointList'

import IndexLabel from './components/IndexLabel'
import { INDEX_ANCHORS, INDEX_LINES, INDEX_PATH_LENGTH, INDEX_STARS, INDEX_VIEW_BOX } from './constants'
import { INDEX_LABEL } from './locales'
import { IndexChart, IndexDot, IndexLine, IndexRoot } from './styled'
import type { IndexConstellationProps } from './types'

/**
 * The page's menu drawn as a constellation: each labelled star, with its label,
 * links to a section. Props: {@link IndexConstellationProps}.
 *
 * @remarks
 * - The lines draw in on load and the labels follow; under reduced motion all of it
 *   is simply there.
 * - Pointing at one star, or holding a finger on it, brightens the lines and dims the
 *   other sections.
 * - A link beyond the anchors the chart has is not drawn.
 *
 * @example States
 * ```tsx
 * // default — scales with its column, labels stay pinned to their stars
 * <IndexConstellation links={links} />
 * ```
 */
const IndexConstellation = ({ links, className }: IndexConstellationProps) => (
  <IndexRoot className={className} aria-label={INDEX_LABEL}>
    <IndexChart viewBox={INDEX_VIEW_BOX} aria-hidden="true">
      {INDEX_LINES.map((line) => (
        <IndexLine key={toPointList(line)} points={toPointList(line)} pathLength={INDEX_PATH_LENGTH} />
      ))}
      {INDEX_STARS.map((star) => (
        <IndexDot key={`star-${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.radius} />
      ))}
    </IndexChart>
    {links.slice(0, INDEX_ANCHORS.length).map((link, order) => (
      <IndexLabel key={link.section} link={link} anchor={INDEX_ANCHORS[order]} />
    ))}
  </IndexRoot>
)

export default IndexConstellation
