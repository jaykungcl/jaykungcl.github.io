import { MS } from 'common/constants'

export const TOGGLE_SELECTOR = 'button[data-toggle]'

export const PRESSED = 'true'

export const NOT_PRESSED = 'false'

/**
 * NOTE: a finger that has rested this long is holding the button, not starting a
 * scroll, so its later moves stop scrolling the page.
 */
export const HOLD_BEFORE_DRAG_MS = 0.18 * MS

export const HOLDING_FINGER_COUNT = 1
