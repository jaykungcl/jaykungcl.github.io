import type { Point } from 'modules/landing/types'

import type { IndexAnchor, IndexStar } from './types'

export enum IndexLabelSide {
  Below = 'below',
  Left = 'left',
  Right = 'right',
}

export const INDEX_WIDTH = 440

export const INDEX_HEIGHT = 360

export const INDEX_VIEW_BOX = `0 0 ${INDEX_WIDTH} ${INDEX_HEIGHT}`

export const INDEX_PATH_LENGTH = 1

export const INDEX_LINES: Point[][] = [
  [
    { x: 44, y: 72 },
    { x: 164, y: 40 },
    { x: 286, y: 104 },
    { x: 252, y: 222 },
    { x: 380, y: 296 },
  ],
  [
    { x: 286, y: 104 },
    { x: 404, y: 74 },
  ],
]

/**
 * NOTE: the stars no section hangs from; a section's own star is drawn by its link.
 */
export const INDEX_STARS: IndexStar[] = [
  { x: 164, y: 40, radius: 2 },
  { x: 404, y: 74, radius: 2 },
]

/**
 * NOTE: one anchor per section, in page order; the side keeps each label clear of
 * the lines that meet at its star.
 */
export const INDEX_ANCHORS: IndexAnchor[] = [
  { x: 44, y: 72, radius: 4, side: IndexLabelSide.Below },
  { x: 286, y: 104, radius: 4.5, side: IndexLabelSide.Right },
  { x: 252, y: 222, radius: 3.5, side: IndexLabelSide.Left },
  { x: 380, y: 296, radius: 4, side: IndexLabelSide.Below },
]
