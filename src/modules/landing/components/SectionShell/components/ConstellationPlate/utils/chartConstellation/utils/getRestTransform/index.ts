import {
  PLATE_HEIGHT,
  PLATE_WIDTH,
} from 'modules/landing/components/SectionShell/components/ConstellationPlate/constants'
import { NameSide } from 'modules/landing/components/SectionShell/constants'

import { MAX_REST_SCALE, REST_PADDING, ROUND_TO } from './constants'
import type { GetRestTransformParams, GetRestTransformReturn } from './types'

const round = (value: number): number => Math.round(value * ROUND_TO) / ROUND_TO

/**
 * Works out how to move and enlarge a figure so that, at rest, it fills the middle
 * of its plate with its star's name beside it.
 *
 * @remarks
 * - The figure is enlarged until it meets the padding, but never past a fixed limit.
 * - The name counts toward the figure's width, so a name on the outside of the
 *   figure is centred with it and stays on the plate.
 *
 * @param params.points - The stars, where the engraving has them
 * @param params.label - The printed name to make room for, when there is one
 * @returns The offset and scale to draw the resting figure with; no change for no points
 *
 * @example A figure in the plate's top-left corner is centred and enlarged
 * ```ts
 * getRestTransform({ points: [{ x: 20, y: 20 }, { x: 80, y: 60 }] })
 * // { x: 40, y: 36, scale: 1.6 }
 * ```
 */
export default function getRestTransform({ points, label }: GetRestTransformParams): GetRestTransformReturn {
  if (points.length === 0) {
    return { x: 0, y: 0, scale: 1 }
  }

  const xs = points.map((point): number => point.x)
  const ys = points.map((point): number => point.y)
  const left = Math.min(...xs)
  const right = Math.max(...xs)
  const top = Math.min(...ys)
  const bottom = Math.max(...ys)
  const scale = Math.min(
    MAX_REST_SCALE,
    (PLATE_WIDTH - REST_PADDING * 2) / Math.max(right - left, Number.EPSILON),
    (PLATE_HEIGHT - REST_PADDING * 2) / Math.max(bottom - top, Number.EPSILON),
  )
  const labelLeft = label?.side === NameSide.Left ? label.at.x * scale - label.width : left * scale
  const labelRight = label?.side === NameSide.Right ? label.at.x * scale + label.width : right * scale
  const restLeft = Math.min(left * scale, labelLeft)
  const restRight = Math.max(right * scale, labelRight)

  return {
    x: round((PLATE_WIDTH - (restRight - restLeft)) / 2 - restLeft),
    y: round((PLATE_HEIGHT - (bottom - top) * scale) / 2 - top * scale),
    scale: round(scale),
  }
}
