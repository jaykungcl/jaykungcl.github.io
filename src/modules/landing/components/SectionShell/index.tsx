import ConstellationPlate from './components/ConstellationPlate'
import { ZODIAC_COPY } from './locales'
import { SECTION_ZODIAC_MAPPER, ZODIAC_FIGURE_MAPPER } from './mappers'
import { PlateSlot, ShellBody, ShellEyebrow, ShellHead, ShellInner, ShellRoot, ShellTitle } from './styled'
import type { SectionShellProps } from './types'

/**
 * The frame every content section shares: an order number, a title and the section's
 * own constellation on one side, the content on the other. Props: {@link SectionShellProps}.
 *
 * @remarks
 * - The constellations are the four of the zodiac the Sun crosses in turn, Virgo to
 *   Sagittarius, one per section in page order.
 * - The root carries the section's anchor id and names a view timeline after it, which
 *   the header menu reads to mark the section in view.
 * - `discovery` is rendered last, straight inside the positioned root, for something
 *   that places itself in the section's margins.
 * - Where the screen is too narrow for the body to sit beside the heading, the body
 *   drops below it and the constellation moves to the middle of the row.
 * - On a phone or small tablet held on its side the heading and the body share the left
 *   column and the constellation takes the right one, where it stays in view while the
 *   section scrolls.
 * - The heading fades up as it scrolls in; where scroll-driven animation is missing or
 *   reduced motion is on, it is simply shown.
 *
 * @example States
 * ```tsx
 * // default — the heading stacks above the content on a narrow screen
 * <SectionShell link={{ section: LandingSection.About, index: '01', title: 'About' }}>
 *   <p>…</p>
 * </SectionShell>
 * ```
 */
const SectionShell = ({ link, children, className, discovery }: SectionShellProps) => {
  const titleId = `${link.section}-title`
  const zodiac = SECTION_ZODIAC_MAPPER[link.section]

  return (
    <ShellRoot id={link.section} className={className} aria-labelledby={titleId} data-section={link.section}>
      <ShellInner>
        <ShellHead>
          <ShellEyebrow>{`/ ${link.index}`}</ShellEyebrow>
          <ShellTitle id={titleId}>{link.title}</ShellTitle>
          <PlateSlot>
            <ConstellationPlate figure={ZODIAC_FIGURE_MAPPER[zodiac]} copy={ZODIAC_COPY[zodiac]} />
          </PlateSlot>
        </ShellHead>
        <ShellBody>{children}</ShellBody>
      </ShellInner>
      {discovery}
    </ShellRoot>
  )
}

export default SectionShell
