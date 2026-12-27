import type { ReactNode } from 'react'

import type { SectionLink } from 'modules/landing/types'

/**
 * Props for {@link SiteHeader}.
 */
export interface SiteHeaderProps {
  /** Short mark that links back to the top of the page. */
  monogram: string
  /** The sections to list, in page order. */
  links: SectionLink[]
  /** Controls placed after the links, such as the theme switch. */
  children?: ReactNode
  className?: string
}
