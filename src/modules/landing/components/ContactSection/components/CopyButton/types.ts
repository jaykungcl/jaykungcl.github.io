/**
 * Props for {@link CopyButton}.
 */
export interface CopyButtonProps {
  /** The text a press puts on the clipboard. */
  value: string
  /** The button's name, since it shows only an icon: read out, and shown on hover. */
  label: string
  /** What a screen reader hears once the text is copied. */
  copiedLabel: string
  className?: string
}
