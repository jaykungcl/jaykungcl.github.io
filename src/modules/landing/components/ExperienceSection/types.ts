import type { ReactNode } from 'react'

import type { ExperienceEntry, SectionLink } from 'modules/landing/types'

/**
 * Props for {@link ExperienceSection}.
 */
export interface ExperienceSectionProps {
  /** Names the section in the heading and the menu. */
  link: SectionLink
  /** The timeline's stops, newest first. */
  experiences: ExperienceEntry[]
  className?: string
  /** Something hidden in the section's empty sky; it positions itself. */
  discovery?: ReactNode
}
