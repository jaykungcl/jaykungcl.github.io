import type { ReactNode } from 'react'

import type { SectionLink, SkillGroup } from 'modules/landing/types'

/**
 * Props for {@link SkillsSection}.
 */
export interface SkillsSectionProps {
  /** Names the section in the heading and the menu. */
  link: SectionLink
  /** The capabilities to print, in order. */
  groups: SkillGroup[]
  className?: string
  /** Something hidden in the section's empty sky; it positions itself. */
  discovery?: ReactNode
}
