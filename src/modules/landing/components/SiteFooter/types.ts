import type { ReactNode } from 'react'

import type { FooterContent } from 'modules/landing/types'

/**
 * Props for {@link SiteFooter}.
 */
export interface SiteFooterProps {
  /** The two lines to print. */
  footer: FooterContent
  /** Placed between the two lines, such as a tally. */
  children?: ReactNode
  className?: string
}
