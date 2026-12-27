import type { Point } from 'modules/landing/types'

/**
 * Writes points as the `points` attribute an SVG `<polyline>` takes.
 *
 * @param points - The vertices, in drawing order
 * @returns Space-separated `x,y` pairs; an empty string for no points
 *
 * @example
 * ```ts
 * toPointList([{ x: 8, y: 56 }, { x: 52, y: 14 }]) // '8,56 52,14'
 * ```
 */
export default function toPointList(points: Point[]): string {
  return points.map((point): string => `${point.x},${point.y}`).join(' ')
}
