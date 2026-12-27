import type { ReactNode } from 'react'

import type { ContactContent, SectionLink } from 'modules/landing/types'

/**
 * Props for {@link ContactSection}.
 */
export interface ContactSectionProps {
  /** Names the section in the heading and the menu. */
  link: SectionLink
  /** The greeting, the email address, the profile links and where the clock is set. */
  contact: ContactContent
  className?: string
  /** A live clock for the place in `contact.clock`; printed as the last fact. */
  clock?: ReactNode
  /** Something hidden in the section's empty sky; it positions itself. */
  discovery?: ReactNode
}
