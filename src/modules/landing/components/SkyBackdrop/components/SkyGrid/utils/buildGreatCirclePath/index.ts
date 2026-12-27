import projectSky from 'modules/landing/components/SkyBackdrop/components/SkyGrid/utils/projectSky'
import type { Point, SkyPosition } from 'modules/landing/types'

import {
  DEG_PER_RAD,
  DRAWN_AREA,
  FULL_TURN_DEG,
  HOURS_PER_DAY,
  MIN_AXIS_LENGTH,
  MIN_DEC_DEG,
  STEP_DEG,
} from './constants'

const isDrawn = (point: Point): boolean =>
  point.x > DRAWN_AREA.left && point.x < DRAWN_AREA.right && point.y > DRAWN_AREA.top && point.y < DRAWN_AREA.bottom

/**
 * Draws a great circle of the sky on the chart, given the circle's pole: the
 * celestial equator from the celestial pole, the ecliptic from the ecliptic pole,
 * the galactic equator from the galactic pole.
 *
 * @remarks
 * - Walks the circle in 3° steps and keeps the longest unbroken run that falls on
 *   the chart and north of its southern limit.
 * - The path runs left to right, so a name set along it reads the right way up.
 *
 * @param pole - The point 90° from every point of the circle
 * @returns An SVG path in the grid's view-box units; empty if none of it is on the chart
 *
 * @example The ecliptic
 * ```ts
 * buildGreatCirclePath({ raHours: 18, decDeg: 66.56 }) // 'M272 9.7L267 52.2L264.3 95.6…'
 * ```
 */
export default function buildGreatCirclePath(pole: SkyPosition): string {
  const poleRa = (pole.raHours * FULL_TURN_DEG) / HOURS_PER_DAY / DEG_PER_RAD
  const poleDec = pole.decDeg / DEG_PER_RAD
  const axis = [Math.cos(poleDec) * Math.cos(poleRa), Math.cos(poleDec) * Math.sin(poleRa), Math.sin(poleDec)]
  const flat = Math.hypot(axis[0], axis[1])
  const first = flat < MIN_AXIS_LENGTH ? [1, 0, 0] : [-axis[1] / flat, axis[0] / flat, 0]
  const second = [
    axis[1] * first[2] - axis[2] * first[1],
    axis[2] * first[0] - axis[0] * first[2],
    axis[0] * first[1] - axis[1] * first[0],
  ]
  const runs: Point[][] = [[]]

  for (let turn = 0; turn <= FULL_TURN_DEG * 2; turn += STEP_DEG) {
    const cos = Math.cos(turn / DEG_PER_RAD)
    const sin = Math.sin(turn / DEG_PER_RAD)
    const [x, y, z] = first.map((part, at): number => cos * part + sin * second[at])
    const decDeg = Math.asin(z) * DEG_PER_RAD
    const raHours = ((Math.atan2(y, x) * DEG_PER_RAD * HOURS_PER_DAY) / FULL_TURN_DEG + HOURS_PER_DAY) % HOURS_PER_DAY
    const point = projectSky({ raHours, decDeg })

    if (decDeg >= MIN_DEC_DEG && isDrawn(point)) {
      runs[runs.length - 1].push(point)
    } else if (runs[runs.length - 1].length > 0) {
      runs.push([])
    }
  }

  const longest = runs.reduce((best, run): Point[] => (run.length > best.length ? run : best))
  const ordered = longest.length > 1 && longest[0].x > longest[longest.length - 1].x ? [...longest].reverse() : longest

  return ordered.map((point, at): string => `${at === 0 ? 'M' : 'L'}${point.x} ${point.y}`).join('')
}
