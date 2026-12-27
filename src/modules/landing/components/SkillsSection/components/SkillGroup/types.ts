import type { SkillGroup } from 'modules/landing/types'

/**
 * Props for {@link SkillGroup}.
 */
export interface SkillGroupProps {
  /** The capability's title, its one-line summary and its skills. */
  group: SkillGroup
  className?: string
}
