import { useEffect } from 'react'
import type { RefObject } from 'react'

import { FINE_POINTER_QUERY, REDUCED_MOTION_QUERY } from 'common/constants'

import {
  CURSOR_ON,
  INTERACTIVE_SELECTOR,
  MOUSE_POINTER_TYPE,
  RING_EASE,
  RING_SETTLE_PX,
} from './constants'

/**
 * Makes an element act as the cursor: it follows the mouse, a second position eases
 * after it for a trailing ring, and it reports what is under the pointer.
 *
 * @remarks
 * - Writes to the element, not to React state: `--star-x`/`--star-y` (the pointer),
 *   `--ring-x`/`--ring-y` (the eased position), and `data-active`, `data-hover` and
 *   `data-pressed` as `"true"` or `"false"`.
 * - Hides the browser's cursor, by marking `<html>`, only after the first mouse move,
 *   so there is never a moment with no cursor at all.
 * - Does nothing on a device without a fine pointer or under reduced motion.
 * - The animation loop stops once the ring has caught up and restarts on the next move.
 *
 * @param ref - The element to drive; it needs children that read the custom properties
 *
 * @example
 * ```tsx
 * const rootRef = useRef<HTMLDivElement>(null)
 * useCursorFollow(rootRef)
 * ```
 */
export default function useCursorFollow(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current
    const page = document.documentElement
    const canFollow =
      window.matchMedia(FINE_POINTER_QUERY).matches && !window.matchMedia(REDUCED_MOTION_QUERY).matches

    if (!root || !canFollow) {
      return undefined
    }

    const pointer = { x: 0, y: 0 }
    const ring = { x: 0, y: 0 }
    let frameId = 0

    const step = (): void => {
      ring.x += (pointer.x - ring.x) * RING_EASE
      ring.y += (pointer.y - ring.y) * RING_EASE
      root.style.setProperty('--ring-x', `${ring.x}px`)
      root.style.setProperty('--ring-y', `${ring.y}px`)

      const isSettled =
        Math.abs(pointer.x - ring.x) < RING_SETTLE_PX && Math.abs(pointer.y - ring.y) < RING_SETTLE_PX

      frameId = isSettled ? 0 : window.requestAnimationFrame(step)
    }

    const handlePointerMove = (event: PointerEvent): void => {
      if (event.pointerType !== MOUSE_POINTER_TYPE) {
        return
      }

      pointer.x = event.clientX
      pointer.y = event.clientY

      if (root.dataset.active !== 'true') {
        ring.x = pointer.x
        ring.y = pointer.y
      }

      const isOverControl = event.target instanceof Element && event.target.closest(INTERACTIVE_SELECTOR) !== null

      root.style.setProperty('--star-x', `${pointer.x}px`)
      root.style.setProperty('--star-y', `${pointer.y}px`)
      root.dataset.active = 'true'
      root.dataset.hover = String(isOverControl)
      page.dataset.cursor = CURSOR_ON

      if (frameId === 0) {
        frameId = window.requestAnimationFrame(step)
      }
    }

    const handlePointerDown = (): void => {
      root.dataset.pressed = 'true'
    }

    const handlePointerUp = (): void => {
      root.dataset.pressed = 'false'
    }

    const handlePointerLeave = (): void => {
      root.dataset.active = 'false'
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', handlePointerUp)
    page.addEventListener('pointerleave', handlePointerLeave)

    return (): void => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      page.removeEventListener('pointerleave', handlePointerLeave)
      delete page.dataset.cursor
    }
  }, [ref])
}
