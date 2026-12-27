/**
 * Props for {@link ConstellationCaption}.
 */
export interface ConstellationCaptionProps {
  /** How many different stars the drawing joins; a star it returns to counts once. */
  count: number
  /** The drawing's current name; empty when unnamed. */
  name: string
  /** Called with the new name on every edit. */
  onRename: (name: string) => void
  /** Called when the visitor asks to start over. */
  onClear: () => void
  className?: string
}
