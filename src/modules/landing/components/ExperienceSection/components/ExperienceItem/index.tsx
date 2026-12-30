import ExternalLink from 'modules/landing/components/ExternalLink'
import { ExperienceKind } from 'modules/landing/constants'

import { ExperienceMarker } from './constants'
import { Detail, ItemRoot, LinkRow, Marker, Organization, Period, Stem, StemTail, Summary, Title } from './styled'
import type { ExperienceItemProps } from './types'

/**
 * One stop on the Experience timeline: a star on the line, the dates, then who, what
 * and a short summary. Renders an `li`. Props: {@link ExperienceItemProps}.
 *
 * @remarks
 * - It draws the line from its own star down to the next one. The last stop has no
 *   next star, so its line trails off in dashes.
 * - An entry's `links` are printed under the summary, each opening in a new tab.
 *
 * @example States
 * ```tsx
 * // a role held today — the brightest star, ringed
 * <ExperienceItem entry={{ ...entry, kind: ExperienceKind.Work, isCurrent: true }} />
 *
 * // a past role — a plain star
 * <ExperienceItem entry={{ ...entry, kind: ExperienceKind.Work }} />
 *
 * // education — a hollow star
 * <ExperienceItem entry={{ ...entry, kind: ExperienceKind.Education }} />
 *
 * // with certificates — links out under the summary
 * <ExperienceItem entry={{ ...entry, links: [{ label: 'Certificate', href: 'https://example.com/c' }] }} />
 *
 * // the oldest stop — a dashed line below it
 * <ExperienceItem entry={entry} isLast />
 * ```
 */
const ExperienceItem = ({ entry, className, isLast }: ExperienceItemProps) => {
  const pastMarker = entry.kind === ExperienceKind.Education ? ExperienceMarker.Education : ExperienceMarker.Work
  const marker = entry.isCurrent ? ExperienceMarker.Current : pastMarker

  return (
    <ItemRoot className={className}>
      {isLast ? <StemTail aria-hidden="true" /> : <Stem aria-hidden="true" />}
      <Marker aria-hidden="true" data-marker={marker} />
      <Period>{entry.period}</Period>
      <Detail>
        <Organization>{entry.organization}</Organization>
        <Title>{entry.title}</Title>
        <Summary>{entry.summary}</Summary>
        {entry.links && (
          <LinkRow>
            {entry.links.map((link) => (
              <ExternalLink key={link.href} link={link} />
            ))}
          </LinkRow>
        )}
      </Detail>
    </ItemRoot>
  )
}

export default ExperienceItem
