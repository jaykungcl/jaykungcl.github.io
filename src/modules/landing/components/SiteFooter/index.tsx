import { FooterRoot } from './styled'
import type { SiteFooterProps } from './types'

/**
 * The closing line of the page: copyright on one side, a note on the other.
 * Props: {@link SiteFooterProps}.
 *
 * @example States
 * ```tsx
 * // default — the two lines stack on a narrow screen
 * <SiteFooter footer={{ copyright: '© 2026 A. Person', note: 'Charted from somewhere' }} />
 * ```
 */
const SiteFooter = ({ footer, children, className }: SiteFooterProps) => (
  <FooterRoot className={className}>
    <span>{footer.copyright}</span>
    {children}
    <span>{footer.note}</span>
  </FooterRoot>
)

export default SiteFooter
