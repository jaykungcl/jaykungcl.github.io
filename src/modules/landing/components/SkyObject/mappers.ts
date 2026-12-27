import { SkyObjectKind } from 'modules/landing/constants'

import { GLYPH_CENTER, GlyphTag, LabelSide, MOON_RADIUS } from './constants'
import type { SkyObjectConfig } from './types'

const FILLED = { fill: 'currentColor', stroke: 'none' }

const CENTERED = { cx: GLYPH_CENTER, cy: GLYPH_CENTER }

/**
 * NOTE: each object sits in the empty band at the foot of its section. Keep `x`
 * under 25 with a right-hand label or over 75 with a left-hand one, or the label
 * runs off a phone screen; `wideX` only has to leave the label room on its side.
 */
export const SKY_OBJECT_MAPPER: Record<SkyObjectKind, SkyObjectConfig> = {
  [SkyObjectKind.Pulsar]: {
    x: 22,
    wideX: 52,
    labelSide: LabelSide.Right,
    isPulsing: true,
    shapes: [
      { key: 'beam', tag: GlyphTag.Line, attributes: { x1: 5, y1: 19, x2: 23, y2: 9, opacity: 0.4 } },
      { key: 'star', tag: GlyphTag.Circle, attributes: { ...CENTERED, ...FILLED, r: 2.4 } },
    ],
  },
  [SkyObjectKind.Saturn]: {
    x: 80,
    wideX: 88,
    labelSide: LabelSide.Left,
    shapes: [
      { key: 'planet', tag: GlyphTag.Circle, attributes: { ...CENTERED, ...FILLED, r: 4.6 } },
      {
        key: 'rings',
        tag: GlyphTag.Ellipse,
        attributes: { ...CENTERED, rx: 11, ry: 3.4, transform: 'rotate(-18 14 14)' },
      },
    ],
  },
  [SkyObjectKind.Comet]: {
    x: 12,
    wideX: 7,
    labelSide: LabelSide.Right,
    shapes: [
      { key: 'tail', tag: GlyphTag.Line, attributes: { x1: 18.6, y1: 9.4, x2: 5, y2: 23, opacity: 0.7 } },
      { key: 'tail-upper', tag: GlyphTag.Line, attributes: { x1: 18, y1: 8, x2: 4, y2: 17, opacity: 0.35 } },
      { key: 'tail-lower', tag: GlyphTag.Line, attributes: { x1: 20, y1: 10.4, x2: 10, y2: 24, opacity: 0.35 } },
      { key: 'head', tag: GlyphTag.Circle, attributes: { ...FILLED, cx: 20, cy: 8, r: 2.2 } },
    ],
  },
  [SkyObjectKind.Galaxy]: {
    x: 76,
    wideX: 64,
    labelSide: LabelSide.Left,
    shapes: [
      {
        key: 'disc',
        tag: GlyphTag.Ellipse,
        attributes: { ...CENTERED, rx: 11, ry: 4.4, opacity: 0.35, transform: 'rotate(-24 14 14)' },
      },
      {
        key: 'bulge',
        tag: GlyphTag.Ellipse,
        attributes: { ...CENTERED, rx: 6, ry: 2.4, opacity: 0.65, transform: 'rotate(-24 14 14)' },
      },
      { key: 'core', tag: GlyphTag.Circle, attributes: { ...CENTERED, ...FILLED, r: 1.6 } },
    ],
  },
  [SkyObjectKind.Moon]: {
    x: 23,
    wideX: 36,
    labelSide: LabelSide.Right,
    shapes: [{ key: 'disc', tag: GlyphTag.Circle, attributes: { ...CENTERED, r: MOON_RADIUS, opacity: 0.45 } }],
  },
}
