import { EXTERNAL_LINK_MARK } from './constants'
import { ProfileAnchor } from './styled'
import type { ProfileLinkProps } from './types'

/**
 * A link out to another profile, marked as leaving the site.
 * Props: {@link ProfileLinkProps}.
 *
 * @remarks
 * - Opens in a new tab with `noreferrer`, which also drops the opener.
 *
 * @example States
 * ```tsx
 * // default
 * <ProfileLink profile={{ label: 'GitHub', href: 'https://example.com/someone' }} />
 * ```
 */
const ProfileLink = ({ profile, className }: ProfileLinkProps) => (
  <ProfileAnchor className={className} href={profile.href} target="_blank" rel="noreferrer">
    {profile.label}
    <span aria-hidden="true">{EXTERNAL_LINK_MARK}</span>
  </ProfileAnchor>
)

export default ProfileLink
