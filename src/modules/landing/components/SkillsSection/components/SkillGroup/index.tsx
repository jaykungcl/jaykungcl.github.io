import { GroupRoot, GroupSummary, GroupTitle, SkillItem, SkillList } from './styled'
import type { SkillGroupProps } from './types'

/**
 * One capability: its title, a line on what it has delivered, and the tools behind
 * it as a compact legend. Props: {@link SkillGroupProps}.
 *
 * @example States
 * ```tsx
 * // default
 * <SkillGroup
 *   group={{ title: 'Interfaces', summary: 'Screens built to stay fast.', skills: ['React', 'Vite'] }}
 * />
 * ```
 */
const SkillGroup = ({ group, className }: SkillGroupProps) => (
  <GroupRoot className={className}>
    <GroupTitle>{group.title}</GroupTitle>
    <GroupSummary>{group.summary}</GroupSummary>
    <SkillList>
      {group.skills.map((skill) => (
        <SkillItem key={skill}>{skill}</SkillItem>
      ))}
    </SkillList>
  </GroupRoot>
)

export default SkillGroup
