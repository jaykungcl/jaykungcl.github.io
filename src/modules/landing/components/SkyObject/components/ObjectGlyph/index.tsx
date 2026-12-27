import { createElement } from 'react'

import { GLYPH_SIZE } from 'modules/landing/components/SkyObject/constants'

import { GlyphRoot } from './styled'
import type { ObjectGlyphProps } from './types'

/**
 * A small line drawing of a sky object, built from a list of SVG primitives, in the
 * current text colour. Decoration only. Props: {@link ObjectGlyphProps}.
 *
 * @example States
 * ```tsx
 * // default — steady
 * <ObjectGlyph shapes={shapes} />
 *
 * // pulsing — blinks; steady under reduced motion
 * <ObjectGlyph shapes={shapes} isPulsing />
 * ```
 */
const ObjectGlyph = ({ shapes, className, isPulsing = false }: ObjectGlyphProps) => (
  <GlyphRoot
    className={className}
    viewBox={`0 0 ${GLYPH_SIZE} ${GLYPH_SIZE}`}
    aria-hidden="true"
    data-pulsing={isPulsing}
  >
    {shapes.map((shape) => createElement(shape.tag, { ...shape.attributes, key: shape.key }))}
  </GlyphRoot>
)

export default ObjectGlyph
