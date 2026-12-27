export const DEG_PER_RAD = 180 / Math.PI

export const FULL_TURN_DEG = 360

export const STEP_DEG = 3

export const HOURS_PER_DAY = 24

/**
 * NOTE: the chart is not drawn further south than this; so near the far pole the
 * projection stretches a line beyond recognition.
 */
export const MIN_DEC_DEG = -45

/**
 * NOTE: the view box with room to spare, so a line always runs off the screen.
 */
export const DRAWN_AREA = { left: -200, right: 1640, top: -200, bottom: 1100 }

/**
 * NOTE: below this the pole is the celestial pole itself, and any direction along
 * the equator will do to start from.
 */
export const MIN_AXIS_LENGTH = 1e-6
