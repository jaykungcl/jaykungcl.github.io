import type { SectionLink } from 'modules/landing/types'

/**
 * Props for {@link NavLink}.
 */
export interface NavLinkProps {
  /** The section this link scrolls to. */
  link: SectionLink
  className?: string
}
