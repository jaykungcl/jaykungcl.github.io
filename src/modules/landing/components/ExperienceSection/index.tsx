import SectionShell from 'modules/landing/components/SectionShell'

import ExperienceItem from './components/ExperienceItem'
import { Timeline } from './styled'
import type { ExperienceSectionProps } from './types'

/**
 * The Experience section: roles and education as stars along one line, newest first.
 * Props: {@link ExperienceSectionProps}.
 *
 * @remarks
 * - Each stretch of the line grows down to the next star as it scrolls through the
 *   screen, and each stop fades up as it arrives; both are skipped under reduced motion.
 * - Below the oldest stop the line trails off in dashes.
 *
 * @example States
 * ```tsx
 * // default
 * <ExperienceSection link={link} experiences={experiences} />
 * ```
 */
const ExperienceSection = ({ link, experiences, className, discovery }: ExperienceSectionProps) => (
  <SectionShell className={className} link={link} discovery={discovery}>
    <Timeline>
      {experiences.map((entry) => (
        <ExperienceItem
          key={`${entry.organization}-${entry.period}`}
          entry={entry}
          isLast={entry === experiences.at(-1)}
        />
      ))}
    </Timeline>
  </SectionShell>
)

export default ExperienceSection
