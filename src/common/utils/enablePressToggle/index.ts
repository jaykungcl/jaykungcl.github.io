import { MOUSE_POINTER_TYPE } from 'common/constants'

import { HOLD_BEFORE_DRAG_MS, HOLDING_FINGER_COUNT, NOT_PRESSED, PRESSED, TOGGLE_SELECTOR } from './constants'

/**
 * Makes every button marked `data-toggle` report whether it is pressed, through
 * `aria-pressed`, for CSS and assistive technology to read. A mouse click or the
 * keyboard flips it and it stays; a finger holds it only while it is down.
 *
 * @remarks
 * - On a touch screen the button is pressed from the moment the finger lands until
 *   it lifts, wherever the finger has been dragged in between. The tap that follows
 *   a touch does not flip it.
 * - A quick swipe that starts on the button still scrolls the page, and that ends the
 *   press. Once the finger has rested on it for a moment, its moves no longer scroll.
 *   A second finger hands the touch back to the browser, so a pinch still zooms.
 * - The menu a long press opens is held back while the finger is down, because it
 *   would end the touch.
 * - Keeps no other state and draws nothing; what a pressed button looks like is up
 *   to its styles.
 * - Call it once, after the page's markup is in place.
 *
 * @example In a page script
 * ```ts
 * enablePressToggle()
 * ```
 */
export default function enablePressToggle(): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>(TOGGLE_SELECTOR)) {
    let fingerDownAt: number | undefined
    let isAfterFinger = false

    const handlePointerDown = (event: PointerEvent): void => {
      isAfterFinger = event.pointerType !== MOUSE_POINTER_TYPE

      if (!isAfterFinger) {
        return
      }

      fingerDownAt = event.timeStamp
      button.setAttribute('aria-pressed', PRESSED)
    }

    const handleRelease = (event: PointerEvent): void => {
      if (event.pointerType === MOUSE_POINTER_TYPE) {
        return
      }

      fingerDownAt = undefined
      button.setAttribute('aria-pressed', NOT_PRESSED)
    }

    const handleTouchMove = (event: TouchEvent): void => {
      const isHeld = fingerDownAt !== undefined && event.timeStamp - fingerDownAt >= HOLD_BEFORE_DRAG_MS
      const isOneFinger = event.touches.length === HOLDING_FINGER_COUNT

      if (isHeld && isOneFinger && event.cancelable) {
        event.preventDefault()
      }
    }

    const handleClick = (event: MouseEvent): void => {
      // NOTE: a click from the keyboard has no press count, so it always toggles.
      const isFingerTap = isAfterFinger && event.detail > 0

      isAfterFinger = false

      if (isFingerTap) {
        return
      }

      button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') === PRESSED ? NOT_PRESSED : PRESSED)
    }

    const handleContextMenu = (event: Event): void => {
      if (fingerDownAt !== undefined) {
        event.preventDefault()
      }
    }

    button.addEventListener('pointerdown', handlePointerDown)
    button.addEventListener('pointerup', handleRelease)
    button.addEventListener('pointercancel', handleRelease)
    button.addEventListener('touchmove', handleTouchMove, { passive: false })
    button.addEventListener('click', handleClick)
    button.addEventListener('contextmenu', handleContextMenu)
  }
}
