import type { ExperienceEntry } from 'modules/landing/types'

/**
 * Props for {@link ExperienceItem}.
 */
export interface ExperienceItemProps {
  /** The stop to print. */
  entry: ExperienceEntry
  className?: string
  /** The oldest stop: the line below it trails off in dashes instead of reaching a next star. */
  isLast?: boolean
}
