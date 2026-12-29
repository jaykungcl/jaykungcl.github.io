import { MS } from 'common/constants'

export const RESIZE_ANCHOR_SELECTOR = '[data-resize-anchor]'

/**
 * NOTE: how long the page must rest after a scroll before the reader's place is
 * noted, so nothing is measured while it is moving.
 */
export const SETTLE_MS = 0.12 * MS
