import type { ReactNode } from 'react'

import type { AboutContent, SectionLink } from 'modules/landing/types'

/**
 * Props for {@link AboutSection}.
 */
export interface AboutSectionProps {
  /** Names the section in the heading and the menu. */
  link: SectionLink
  /** The text and facts to print. */
  about: AboutContent
  className?: string
  /** Something hidden in the section's empty sky; it positions itself. */
  discovery?: ReactNode
}
