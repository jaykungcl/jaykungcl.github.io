import type { ContactLink } from 'modules/landing/types'

/**
 * Props for {@link ProfileLink}.
 */
export interface ProfileLinkProps {
  /** The profile to link to. */
  profile: ContactLink
  className?: string
}
