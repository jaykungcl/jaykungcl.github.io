import { MS } from 'common/constants'

export const COPY_SELECTOR = 'button[data-copy]'

export const STATUS_SELECTOR = '[data-copy-status]'

export const COPIED = 'true'

export const NOT_COPIED = 'false'

/**
 * NOTE: long enough to read the confirmation, short enough that a second copy a
 * moment later confirms again.
 */
export const COPIED_HOLD_MS = 2 * MS
