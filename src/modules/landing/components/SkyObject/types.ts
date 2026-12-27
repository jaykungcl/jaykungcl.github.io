import type { SkyObjectKind } from 'modules/landing/constants'

import type { GlyphTag, LabelSide, MoonPhaseName } from './constants'

/**
 * Props for {@link SkyObject}.
 */
export interface SkyObjectProps {
  /** Which hidden object to place. */
  kind: SkyObjectKind
  className?: string
}

/**
 * One SVG primitive of an object's drawing, in a 28-unit view box.
 */
export interface GlyphShape {
  /** Unique within its drawing; used as the React key. */
  key: string
  tag: GlyphTag
  /** SVG attributes for the element, such as `cx`, `r`, `d` or `opacity`. */
  attributes: Record<string, string | number>
}

/**
 * Where an object hides and how it is drawn.
 */
export interface SkyObjectConfig {
  /** Distance from the left edge of its section on a narrow screen, in percent. */
  x: number
  /** The same from the `md` breakpoint up, where there is room to roam. */
  wideX: number
  /** The side its label opens on; pick the one with room on a phone. */
  labelSide: LabelSide
  shapes: GlyphShape[]
  /** Whether the drawing blinks like a pulsar. */
  isPulsing?: boolean
}

/**
 * The words an object shows once found.
 */
export interface SkyObjectCopy {
  name: string
  /** One line about the object. */
  fact: string
}

/**
 * Where the Moon is in its cycle at one instant.
 */
export interface MoonPhase {
  /** Position in the cycle, from 0 (new) through 0.5 (full) to just under 1. */
  cycle: number
  /** Share of the disc that is lit, from 0 to 1. */
  illumination: number
  name: MoonPhaseName
}
