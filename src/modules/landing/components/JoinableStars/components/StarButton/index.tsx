import type { CSSProperties } from 'react'

import { SPOKEN_ORDER_OFFSET } from './constants'
import { JOIN_STAR_LABEL } from './locales'
import { StarDot, StarRing, StarRoot } from './styled'
import type { StarButtonProps } from './types'

/**
 * One pressable star: a bright dot of its own size in a 44px target, ringed once it
 * is part of the drawing. Props: {@link StarButtonProps}.
 *
 * @remarks
 * - Reports its state with `aria-pressed`, and its label counts stars from one.
 *
 * @example States
 * ```tsx
 * // default — a faint ring on hover or while pressed, a full one on keyboard focus
 * <StarButton star={{ x: 28, y: 42, size: 5 }} starIndex={2} onJoin={handleJoin} />
 *
 * // joined — the ring stays
 * <StarButton star={{ x: 28, y: 42, size: 5 }} starIndex={2} onJoin={handleJoin} isJoined />
 * ```
 */
const StarButton = ({ star, starIndex, onJoin, className, isJoined = false }: StarButtonProps) => {
  const position = { '--x': `${star.x}%`, '--y': `${star.y}%`, '--size': `${star.size}px` } as CSSProperties
  const label = `${JOIN_STAR_LABEL} ${starIndex + SPOKEN_ORDER_OFFSET}`

  const handleClick = () => {
    onJoin(starIndex)
  }

  return (
    <StarRoot
      className={className}
      type="button"
      style={position}
      aria-label={label}
      aria-pressed={isJoined}
      onClick={handleClick}
    >
      <StarRing />
      <StarDot />
    </StarRoot>
  )
}

export default StarButton
