import { DAY_MS } from 'common/constants'

import type { Constellation } from './types'

/**
 * NOTE: the most stars a sky holds, on the widest screen. Each star is a tab stop,
 * so the cap also keeps the keyboard's way to the content short.
 */
export const MAX_STAR_COUNT = 26

export const DEFAULT_STAR_SIZE_PX = 5

export const MAX_JOIN_COUNT = 24

export const CONSTELLATION_NAME_MAX_LENGTH = 24

export const CONSTELLATION_EXPIRE_IN_MS = 30 * DAY_MS

export const EMPTY_CONSTELLATION: Constellation = { stars: [], joined: [], name: '' }
