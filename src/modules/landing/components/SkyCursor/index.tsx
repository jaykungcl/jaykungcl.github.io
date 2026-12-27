import { useRef } from 'react'

import { CURSOR_STAR_PATH, CURSOR_STAR_VIEW_BOX } from './constants'
import useCursorFollow from './hooks/useCursorFollow'
import { CursorRoot, Ring, RingMover, Star, StarMover } from './styled'
import type { SkyCursorProps } from './types'

/**
 * The page's own cursor: a four-point star on the pointer and a reticle ring that
 * trails just behind it. Over anything pressable the ring opens out and the star
 * turns, as if locking on. Decoration only. Props: {@link SkyCursorProps}.
 *
 * @remarks
 * - Takes over only for a mouse with motion allowed, and only once the pointer has
 *   moved; on touch screens, under reduced motion, or without JavaScript the
 *   browser's own cursor stays.
 * - Renders hidden, so server and client markup match; the hook drives it by
 *   writing attributes and custom properties, with no React re-render per frame.
 *
 * @example States
 * ```tsx
 * // default — place it once, last on the page
 * <SkyCursor client:idle />
 * ```
 */
// NOTE: a self-contained widget: it tracks the visitor's own pointer, the same wherever it is placed
const SkyCursor = ({ className }: SkyCursorProps) => {
  const rootRef = useRef<HTMLDivElement>(null)

  useCursorFollow(rootRef)

  return (
    <CursorRoot ref={rootRef} className={className} aria-hidden="true">
      <RingMover>
        <Ring />
      </RingMover>
      <StarMover>
        <Star viewBox={CURSOR_STAR_VIEW_BOX}>
          <path d={CURSOR_STAR_PATH} />
        </Star>
      </StarMover>
    </CursorRoot>
  )
}

export default SkyCursor
