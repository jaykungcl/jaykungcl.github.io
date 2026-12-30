import {
  BACK_SHEET_PATH,
  CHECK_PATH,
  CHECK_PATH_LENGTH,
  FRONT_SHEET,
  ICON_CENTER,
  ICON_VIEW_BOX,
  NOT_COPIED,
  RAYS_PATH,
  RIPPLE_RADIUS,
} from './constants'
import { BackSheet, Check, CopyIcon, CopyRoot, CopyStatus, FrontSheet, Rays, Ripple, Sheets } from './styled'
import type { CopyButtonProps } from './types'

/**
 * A small icon button that copies a piece of text, such as an email address: two
 * outlined sheets that slide apart under the pointer, and turn into a checkmark that
 * pops in as a ring and eight rays fly outwards once the text is copied.
 * Props: {@link CopyButtonProps}.
 *
 * @remarks
 * - It only prints the markup; the page's `enableCopyButtons` script does the copying.
 * - It starts hidden, and the script shows it where copying works, so without the
 *   script, or without a clipboard, there is no dead button.
 * - It shows no words. `label` names it for a screen reader and on hover, and
 *   `copiedLabel` is read out when the copy happens.
 *
 * @example States
 * ```tsx
 * // at rest — two outlined sheets; once pressed, a checkmark for two seconds
 * <CopyButton value="name@example.com" label="Copy address" copiedLabel="Copied" />
 * ```
 */
const CopyButton = ({ value, label, copiedLabel, className }: CopyButtonProps) => (
  <CopyRoot
    className={className}
    type="button"
    hidden
    aria-label={label}
    title={label}
    data-copy={value}
    data-copied={NOT_COPIED}
    data-copied-label={copiedLabel}
  >
    <CopyIcon viewBox={ICON_VIEW_BOX} aria-hidden="true">
      <Sheets>
        <FrontSheet
          x={FRONT_SHEET.x}
          y={FRONT_SHEET.y}
          width={FRONT_SHEET.size}
          height={FRONT_SHEET.size}
          rx={FRONT_SHEET.radius}
        />
        <BackSheet d={BACK_SHEET_PATH} />
      </Sheets>
      <Ripple cx={ICON_CENTER} cy={ICON_CENTER} r={RIPPLE_RADIUS} />
      <Rays d={RAYS_PATH} />
      <Check d={CHECK_PATH} pathLength={CHECK_PATH_LENGTH} />
    </CopyIcon>
    <CopyStatus aria-live="polite" data-copy-status="" />
  </CopyRoot>
)

export default CopyButton
