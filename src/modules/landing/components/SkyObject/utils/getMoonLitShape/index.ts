import { GLYPH_CENTER, GlyphTag, MOON_RADIUS } from 'modules/landing/components/SkyObject/constants'
import type { GlyphShape, MoonPhase } from 'modules/landing/components/SkyObject/types'

import { FULL_TURN_RAD, HALF, MOON_LIT_SHAPE_KEY, RADIUS_DECIMALS } from './constants'

/**
 * Draws the lit part of the Moon for a phase: the bright limb as half a circle, and
 * the edge of the shadow as half an ellipse that narrows towards the quarters.
 *
 * @remarks
 * - Drawn as seen from the northern hemisphere: a waxing moon is lit on the right.
 *
 * @param moonPhase - The phase to draw
 * @returns A filled path, in the glyph's view box, to lay over the Moon's outline
 *
 * @example First quarter: the right half, with a straight shadow edge
 * ```ts
 * getMoonLitShape({ cycle: 0.25, illumination: 0.5, name: MoonPhaseName.FirstQuarter }).attributes.d
 * // 'M 14 7 A 7 7 0 0 1 14 21 A 0.00 7 0 0 0 14 7 Z'
 * ```
 */
export default function getMoonLitShape(moonPhase: MoonPhase): GlyphShape {
  const isWaxing = moonPhase.cycle < HALF
  const isGibbous = moonPhase.illumination > HALF
  const top = GLYPH_CENTER - MOON_RADIUS
  const bottom = GLYPH_CENTER + MOON_RADIUS
  const shadowRadius = (MOON_RADIUS * Math.abs(Math.cos(moonPhase.cycle * FULL_TURN_RAD))).toFixed(RADIUS_DECIMALS)
  const limb = `A ${MOON_RADIUS} ${MOON_RADIUS} 0 0 ${isWaxing ? 1 : 0} ${GLYPH_CENTER} ${bottom}`
  const shadowEdge = `A ${shadowRadius} ${MOON_RADIUS} 0 0 ${isWaxing === isGibbous ? 1 : 0} ${GLYPH_CENTER} ${top}`

  return {
    key: MOON_LIT_SHAPE_KEY,
    tag: GlyphTag.Path,
    attributes: { d: `M ${GLYPH_CENTER} ${top} ${limb} ${shadowEdge} Z`, fill: 'currentColor', stroke: 'none' },
  }
}
