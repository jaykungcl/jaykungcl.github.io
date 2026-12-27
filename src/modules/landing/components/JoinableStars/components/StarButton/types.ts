import type { JoinableStar } from 'modules/landing/components/JoinableStars/types'

/**
 * Props for {@link StarButton}.
 */
export interface StarButtonProps {
  /** Where the star sits, in percentages of the box it is placed in, and its dot's size. */
  star: JoinableStar
  /** The star's index in the list, reported back through `onJoin`. */
  starIndex: number
  /** Called with `starIndex` when the star is pressed. */
  onJoin: (starIndex: number) => void
  className?: string
  /**
   * Whether the star is part of the drawing; a joined star keeps its ring.
   * @defaultValue false
   */
  isJoined?: boolean
}
