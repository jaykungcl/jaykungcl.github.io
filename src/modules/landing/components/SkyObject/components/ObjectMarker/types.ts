import type { ReactNode } from 'react'

import type { LabelSide } from 'modules/landing/components/SkyObject/constants'

/**
 * Props for {@link ObjectMarker}.
 */
export interface ObjectMarkerProps {
  /** The object's name: the button's accessible name and the label's first line. */
  name: string
  /** One line about the object, shown under its name. */
  fact: string
  /** Distance from the left edge of the positioned parent on a narrow screen, in percent. */
  x: number
  /** The same from the `md` breakpoint up. */
  wideX: number
  /** The side of the drawing the label opens on. */
  labelSide: LabelSide
  /** Called when the visitor hovers, focuses or presses the object. */
  onReveal: () => void
  /** The object's drawing. */
  children: ReactNode
  className?: string
  /** Shown small under the fact, such as "2 of 5 found"; left out when absent. */
  progress?: string
  /**
   * Whether the visitor has found this object before; a found object is brighter.
   * @defaultValue false
   */
  isFound?: boolean
}
