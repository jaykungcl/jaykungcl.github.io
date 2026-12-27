import type { ReactNode } from 'react'

/**
 * Props for {@link FactItem}.
 */
export interface FactItemProps {
  /** The small label above the value. */
  label: string
  /** The value: plain text, or something live such as a clock. */
  children: ReactNode
  className?: string
}
