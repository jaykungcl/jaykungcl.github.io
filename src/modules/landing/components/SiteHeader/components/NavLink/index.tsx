import { NavAnchor, NavDot } from './styled'
import type { NavLinkProps } from './types'

/**
 * One menu entry: a link to a section, with a star that lights while that section
 * is in view. Props: {@link NavLinkProps}.
 *
 * @remarks
 * - The star follows the section's named view timeline, so no script tracks scrolling;
 *   without that support it stays unlit and the link works as plain text.
 *
 * @example States
 * ```tsx
 * // default — the star lights by itself as the section passes mid-screen
 * <NavLink link={{ section: LandingSection.About, index: '01', title: 'About' }} />
 * ```
 */
const NavLink = ({ link, className }: NavLinkProps) => (
  <NavAnchor className={className} href={`#${link.section}`}>
    <NavDot aria-hidden="true" data-section={link.section} />
    {link.title}
  </NavAnchor>
)

export default NavLink
