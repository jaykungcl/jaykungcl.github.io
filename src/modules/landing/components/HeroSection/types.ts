import type { ReactNode } from 'react'

import type { Profile, SectionLink } from 'modules/landing/types'

/**
 * Props for {@link HeroSection}.
 */
export interface HeroSectionProps {
  /** Who the page is about. */
  profile: Profile
  /** The sections the index constellation links to, in page order. */
  links: SectionLink[]
  /** Drawn in the open sky above the name, such as the joinable stars. */
  children?: ReactNode
  className?: string
  /** Something hidden in the section's empty sky; it positions itself. */
  discovery?: ReactNode
  /** A small line under the introduction, such as the meteor-shower call. */
  almanac?: ReactNode
}
