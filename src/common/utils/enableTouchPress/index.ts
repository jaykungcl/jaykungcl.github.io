import { MOUSE_POINTER_TYPE } from 'common/constants'

import { PRESS_OFF, PRESS_ON, PRESS_SELECTOR } from './constants'

/**
 * Lets every element marked `data-press` know while a finger is down on it, so CSS
 * can give a touch screen the effect a mouse gets by hovering.
 *
 * @remarks
 * - Sets `data-press` to `on` as the finger lands and `off` when it lifts, or when the
 *   browser takes the touch over to scroll. CSS `:active` is not enough: a browser may
 *   hold it back until the finger lifts.
 * - Taps and scrolling keep working. Only the menu a long press opens is held back,
 *   because it would end the touch.
 * - A mouse is left alone; it has `:hover`.
 * - Call it once, after the page's markup is in place.
 *
 * @example In a page script
 * ```ts
 * enableTouchPress()
 * ```
 */
export default function enableTouchPress(): void {
  for (const element of document.querySelectorAll<HTMLElement>(PRESS_SELECTOR)) {
    const handlePointerDown = (event: PointerEvent): void => {
      if (event.pointerType === MOUSE_POINTER_TYPE) {
        return
      }

      element.dataset.press = PRESS_ON
    }

    const handleRelease = (): void => {
      element.dataset.press = PRESS_OFF
    }

    const handleContextMenu = (event: Event): void => {
      if (element.dataset.press === PRESS_ON) {
        event.preventDefault()
      }
    }

    element.addEventListener('pointerdown', handlePointerDown)
    element.addEventListener('pointerup', handleRelease)
    element.addEventListener('pointercancel', handleRelease)
    element.addEventListener('contextmenu', handleContextMenu)
  }
}
