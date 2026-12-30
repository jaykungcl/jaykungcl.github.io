import type { LabelledLink } from 'modules/landing/types'

/**
 * Props for {@link ExternalLink}.
 */
export interface ExternalLinkProps {
  /** Where the link goes and what it says. */
  link: LabelledLink
  className?: string
}
