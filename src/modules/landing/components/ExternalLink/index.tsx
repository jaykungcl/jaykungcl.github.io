import { EXTERNAL_LINK_MARK } from './constants'
import { LinkAnchor } from './styled'
import type { ExternalLinkProps } from './types'

/**
 * A link out of the site, such as a profile or a certificate, marked as leaving.
 * Props: {@link ExternalLinkProps}.
 *
 * @remarks
 * - Opens in a new tab with `noreferrer`, which also drops the opener.
 *
 * @example States
 * ```tsx
 * // default
 * <ExternalLink link={{ label: 'GitHub', href: 'https://example.com/someone' }} />
 * ```
 */
const ExternalLink = ({ link, className }: ExternalLinkProps) => (
  <LinkAnchor className={className} href={link.href} target="_blank" rel="noreferrer">
    {link.label}
    <span aria-hidden="true">{EXTERNAL_LINK_MARK}</span>
  </LinkAnchor>
)

export default ExternalLink
