import type { GlyphShape } from 'modules/landing/components/SkyObject/types'

/**
 * Props for {@link ObjectGlyph}.
 */
export interface ObjectGlyphProps {
  /** The primitives to draw, back to front. */
  shapes: GlyphShape[]
  className?: string
  /**
   * Whether the drawing blinks like a pulsar, once every 1.337 seconds.
   * @defaultValue false
   */
  isPulsing?: boolean
}
