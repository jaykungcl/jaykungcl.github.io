import SectionShell from 'modules/landing/components/SectionShell'

import SkillGroup from './components/SkillGroup'
import { SkillGrid } from './styled'
import type { SkillsSectionProps } from './types'

/**
 * The Skills section: one block per capability, in a grid of up to three columns.
 * Props: {@link SkillsSectionProps}.
 *
 * @example States
 * ```tsx
 * // default — three columns where the body is wide, then two, and one on a phone
 * <SkillsSection link={link} groups={groups} />
 * ```
 */
const SkillsSection = ({ link, groups, className, discovery }: SkillsSectionProps) => (
  <SectionShell className={className} link={link} discovery={discovery}>
    <SkillGrid>
      {groups.map((group) => (
        <SkillGroup key={group.title} group={group} />
      ))}
    </SkillGrid>
  </SectionShell>
)

export default SkillsSection
