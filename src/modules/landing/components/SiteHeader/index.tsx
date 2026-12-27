import { HERO_ANCHOR_ID } from 'modules/landing/constants'

import NavLink from './components/NavLink'
import { NAV_LABEL } from './locales'
import { HeaderGlass, HeaderNav, HeaderRoot, Monogram } from './styled'
import type { SiteHeaderProps } from './types'

/**
 * The menu pinned to the top of the page: a mark that returns to the top, a link to
 * each section, and a slot for controls. Props: {@link SiteHeaderProps}.
 *
 * @remarks
 * - Clear over the hero, it gains a blurred ground and a rule once the page scrolls.
 *   Where scroll-driven animation is missing it keeps that settled look throughout.
 * - Below the `sm` breakpoint the mark is dropped so the four links fit one row.
 *
 * @example States
 * ```tsx
 * // default — links only
 * <SiteHeader monogram="<AB />" links={links} />
 *
 * // with a control after the links
 * <SiteHeader monogram="<AB />" links={links}>
 *   <ThemeToggle />
 * </SiteHeader>
 * ```
 */
const SiteHeader = ({ monogram, links, children, className }: SiteHeaderProps) => (
  <HeaderRoot className={className}>
    <HeaderGlass aria-hidden="true" />
    <Monogram href={`#${HERO_ANCHOR_ID}`}>{monogram}</Monogram>
    <HeaderNav aria-label={NAV_LABEL}>
      {links.map((link) => (
        <NavLink key={link.section} link={link} />
      ))}
      {children}
    </HeaderNav>
  </HeaderRoot>
)

export default SiteHeader
