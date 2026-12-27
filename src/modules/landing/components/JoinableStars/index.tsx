import { useRef } from 'react'
import type { CSSProperties } from 'react'

import ConstellationCaption from './components/ConstellationCaption'
import ConstellationLines from './components/ConstellationLines'
import StarButton from './components/StarButton'
import useJoinedStars from './hooks/useJoinedStars'
import { NameTag, StarsRoot } from './styled'
import type { JoinableStarsProps } from './types'

/**
 * The page's hidden toy: a scatter of brighter stars that can be pressed one after
 * another to draw, name and keep a constellation. Props: {@link JoinableStarsProps}.
 *
 * @remarks
 * - Fills its positioned parent, less a strip along the top that the caption takes, so
 *   the caption never covers a star; star positions are percentages of the rest.
 * - The stars are scattered at random on every visit, more of them on a bigger
 *   screen, and fade in once the page is running. A kept drawing brings its own
 *   stars back instead.
 * - A line may run back to a star already in the drawing, to close a shape; the
 *   caption still counts that star once.
 * - Nothing announces it. Until a star is pressed it looks like part of the sky,
 *   and only a faint ring under the pointer gives it away.
 *
 * @example States
 * ```tsx
 * // untouched — stars only
 * <JoinableStars client:idle />
 *
 * // after pressing stars — lines between them, a caption to name or clear the shape,
 * // and the name printed beside the first star once given
 * <JoinableStars client:idle />
 * ```
 */
// NOTE: a self-contained widget: its drawing is the visitor's own, the same wherever it is placed
const JoinableStars = ({ className }: JoinableStarsProps) => {
  const boxRef = useRef<HTMLDivElement>(null)
  const { constellation, joinStar, renameConstellation, clearConstellation } = useJoinedStars(boxRef)
  const { stars, joined, name } = constellation
  const joinedStars = joined.map((starIndex) => stars[starIndex])
  const [firstStar] = joinedStars
  const hasJoined = joined.length > 0
  const starCount = new Set(joined).size
  const hasNameTag = hasJoined && name !== ''

  return (
    <StarsRoot className={className} ref={boxRef}>
      <ConstellationLines stars={joinedStars} />
      {stars.map((star, starIndex) => (
        <StarButton
          key={`star-${star.x}-${star.y}`}
          star={star}
          starIndex={starIndex}
          onJoin={joinStar}
          isJoined={joined.includes(starIndex)}
        />
      ))}
      {hasNameTag && (
        <NameTag style={{ '--x': `${firstStar.x}%`, '--y': `${firstStar.y}%` } as CSSProperties}>{name}</NameTag>
      )}
      {hasJoined && (
        <ConstellationCaption
          count={starCount}
          name={name}
          onRename={renameConstellation}
          onClear={clearConstellation}
        />
      )}
    </StarsRoot>
  )
}

export default JoinableStars
