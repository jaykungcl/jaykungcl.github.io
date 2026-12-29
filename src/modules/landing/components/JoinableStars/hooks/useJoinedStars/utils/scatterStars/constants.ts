/**
 * NOTE: the sky each star gets to itself, a square about 125px a side. It sets how
 * many stars a box holds, so a wide screen gets more stars, not wider gaps.
 */
export const AREA_PER_STAR_PX2 = 16_000

export const MIN_STAR_COUNT = 9

/**
 * NOTE: the closest two stars may sit, as a share of their even spacing.
 */
export const MIN_GAP_RATIO = 0.6

/**
 * NOTE: half a 44px target and a little more, so no target hangs over the edge.
 */
export const EDGE_MARGIN_PX = 26

/**
 * NOTE: the most of a box's width or height one edge's margin may take. A box too
 * small for the full margin keeps this share clear instead, so its stars stay inside
 * it and still spread over its middle.
 */
export const MAX_EDGE_MARGIN_RATIO = 0.25

/**
 * NOTE: tries per star before giving up on a crowded box; a box may end a star short.
 */
export const MAX_TRIES_PER_STAR = 40

/**
 * NOTE: dot diameters to draw from; the middle sizes are listed twice to be commoner.
 */
export const STAR_SIZES_PX = [3, 4, 4, 5, 5, 6]

export const FULL_PERCENT = 100

export const PERCENT_PRECISION = 100
