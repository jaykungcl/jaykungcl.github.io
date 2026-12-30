/**
 * NOTE: the resting value of `data-copied`; `enableCopyButtons` switches it.
 */
export const NOT_COPIED = 'false'

export const ICON_VIEW_BOX = '0 0 24 24'

export const FRONT_SHEET = { x: 9, y: 9, size: 12, radius: 2 }

export const BACK_SHEET_PATH = 'M15 5.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h.5'

export const CHECK_PATH = 'M4.5 12.5l5 5L19.5 7'

export const ICON_CENTER = 12

export const RIPPLE_RADIUS = 11

/**
 * NOTE: eight short rays around the icon, starting just outside it; they reach past
 * the icon's own box, so the icon must not clip them.
 */
export const RAYS_PATH =
  'M26 12h4M21.9 21.9l2.8 2.8M12 26v4M2.1 21.9l-2.8 2.8M-2 12h-4M2.1 2.1l-2.8-2.8M12-2v-4M21.9 2.1l2.8-2.8'

/**
 * NOTE: the check's length as its dashes count it, so one dash is the whole stroke
 * and the stroke can be drawn in from its start.
 */
export const CHECK_PATH_LENGTH = 1
