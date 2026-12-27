import { REDUCED_MOTION_QUERY } from 'common/constants'

import { TURN_EASE_SELECTOR, TURN_KEYFRAMES, TURN_TIMING } from './constants'

/**
 * Softens the jump when a phone or tablet is turned: every element marked
 * `data-turn-ease` fades and settles into its new layout instead of snapping to it.
 *
 * @remarks
 * - Listens to the screen's orientation, so resizing a desktop window never sets it off.
 * - Changes only opacity and position, and leaves nothing behind once it ends.
 * - Does nothing under reduced motion, or in a browser that does not report the
 *   screen's orientation.
 * - Call it once, after the page's markup is in place.
 *
 * @example In a page script
 * ```ts
 * enableTurnEase()
 * ```
 */
export default function enableTurnEase(): void {
  if (!('orientation' in screen)) {
    return
  }

  const handleTurn = (): void => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      return
    }

    for (const element of document.querySelectorAll<HTMLElement>(TURN_EASE_SELECTOR)) {
      element.animate(TURN_KEYFRAMES, TURN_TIMING)
    }
  }

  screen.orientation.addEventListener('change', handleTurn)
}
