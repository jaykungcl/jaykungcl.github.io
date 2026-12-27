import { MS } from 'common/constants'

export const ANCHOR_SELECTOR = 'a[href^="#"]'

export const PRIMARY_BUTTON = 0

/**
 * NOTE: a jump takes half a millisecond per pixel, held between these two, so a
 * short hop does not snap and a long one does not drag.
 */
export const SCROLL_MS_PER_PX = 0.5

export const MIN_SCROLL_MS = 0.7 * MS

export const MAX_SCROLL_MS = 1.8 * MS

export const FOCUSABLE_BY_SCRIPT = '-1'
