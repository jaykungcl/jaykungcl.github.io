import type { SectionLink } from 'modules/landing/types'

import type { IndexAnchor } from 'modules/landing/components/HeroSection/components/IndexConstellation/types'

/**
 * Props for {@link IndexLabel}.
 */
export interface IndexLabelProps {
  /** The section the label links to. */
  link: SectionLink
  /** The section's star, and the side its name hangs on. */
  anchor: IndexAnchor
  className?: string
}
