import type { MouseEvent } from 'react'

import ThemeIcon from './components/ThemeIcon'
import { TOGGLE_LABEL } from './locales'
import { ToggleButton } from './styled'
import type { ThemeToggleProps } from './types'
import toggleTheme from './utils/toggleTheme'

/**
 * The switch between the night sky and the paper star chart: a round button whose
 * icon is the theme a press will bring, a sun in the dark and a moon in the light.
 * Props: {@link ThemeToggleProps}.
 *
 * @remarks
 * - Holds no state. The theme lives on `<html data-theme>`, set before first paint,
 *   and CSS shapes the icon from it, so server and client markup always match.
 * - Icon only at every width, so the button never changes size and the new theme
 *   always spreads from the same point: the icon's centre.
 *
 * @example States
 * ```tsx
 * // default — hydrate it, as the press handler needs the browser
 * <ThemeToggle client:load />
 * ```
 */
const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    toggleTheme(event.currentTarget)
  }

  return (
    <ToggleButton className={className} type="button" aria-label={TOGGLE_LABEL} onClick={handleClick}>
      <ThemeIcon />
    </ToggleButton>
  )
}

export default ThemeToggle
