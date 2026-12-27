import { REDUCED_MOTION_QUERY } from 'common/constants'
import setLocalStorageItem from 'common/utils/setLocalStorageItem'
import { THEME_EXPIRE_IN_MS, Theme } from 'modules/landing/constants'
import { LandingLocalStorageKey } from 'modules/landing/keys'

import { REVEAL_ON } from './constants'
import setRevealOrigin from './utils/setRevealOrigin'

/**
 * Flips the page between the light and dark theme and remembers the choice, with
 * the new theme spreading out from the control that was pressed.
 *
 * @remarks
 * - The theme is the `data-theme` attribute on `<html>`; nothing re-renders.
 * - The spread is a view transition styled in `global.css`; this only says where it
 *   starts and marks `<html>` while it runs. Without the View Transitions API, or
 *   under reduced motion, the theme changes at once.
 * - A press while a spread is still running is ignored, so two never overlap.
 *
 * @param origin - The element the new theme spreads from, normally the pressed button
 *
 * @example From a click handler
 * ```ts
 * toggleTheme(event.currentTarget)
 * ```
 */
export default function toggleTheme(origin: Element): void {
  const root = document.documentElement
  const nextTheme = root.dataset.theme === Theme.Dark ? Theme.Light : Theme.Dark
  const canAnimate = 'startViewTransition' in document && !window.matchMedia(REDUCED_MOTION_QUERY).matches

  const applyTheme = (): void => {
    root.dataset.theme = nextTheme
  }

  const handleRevealEnd = (): void => {
    delete root.dataset.reveal
  }

  if (root.dataset.reveal) {
    return
  }

  setLocalStorageItem({ key: LandingLocalStorageKey.Theme, value: nextTheme, expireInMs: THEME_EXPIRE_IN_MS })

  if (!canAnimate) {
    applyTheme()

    return
  }

  setRevealOrigin(origin)
  root.dataset.reveal = REVEAL_ON
  document.startViewTransition(applyTheme).finished.then(handleRevealEnd, handleRevealEnd)
}
