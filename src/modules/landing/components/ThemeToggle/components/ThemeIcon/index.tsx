import { useId } from 'react'

import { BITE_RADIUS, ICON_CENTER, ICON_SIZE, ICON_VIEW_BOX, RAYS_PATH, SUN_RADIUS } from './constants'
import { Bite, Disc, IconRoot, Rays } from './styled'
import type { ThemeIconProps } from './types'

/**
 * One icon that is a sun in the dark theme and a moon in the light, and morphs
 * between the two when the theme changes: the sun's disc swells and a shadow slides
 * across it to leave a crescent, while the rays spin inward and vanish. Going back,
 * the shadow slips off and the rays burst out a beat later. Decoration only.
 * Props: {@link ThemeIconProps}.
 *
 * @remarks
 * - Driven purely by the `dark` variant, so it needs no state and matches the theme
 *   from the first paint.
 * - Turns a little when a `group` ancestor is hovered.
 * - Under reduced motion it swaps shape with no animation.
 *
 * @example States
 * ```tsx
 * // dark theme — a sun; light theme — a crescent moon
 * <ThemeIcon />
 * ```
 */
const ThemeIcon = ({ className }: ThemeIconProps) => {
  const maskId = useId()

  return (
    <IconRoot className={className} viewBox={ICON_VIEW_BOX} aria-hidden="true">
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={ICON_SIZE} height={ICON_SIZE}>
        <rect width={ICON_SIZE} height={ICON_SIZE} fill="white" />
        <Bite cx={ICON_CENTER} cy={ICON_CENTER} r={BITE_RADIUS} />
      </mask>
      <g mask={`url(#${maskId})`}>
        <Disc cx={ICON_CENTER} cy={ICON_CENTER} r={SUN_RADIUS} />
      </g>
      <Rays d={RAYS_PATH} />
    </IconRoot>
  )
}

export default ThemeIcon
