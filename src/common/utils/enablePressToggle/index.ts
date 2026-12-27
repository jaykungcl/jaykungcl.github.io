import { TOGGLE_SELECTOR } from './constants'

/**
 * Makes every button marked `data-toggle` a toggle: each press flips its
 * `aria-pressed` between `true` and `false`, for CSS and assistive technology to read.
 *
 * @remarks
 * - Keeps no other state and draws nothing; what a pressed button looks like is up
 *   to its styles.
 * - Call it once, after the page's markup is in place.
 *
 * @example In a page script
 * ```ts
 * enablePressToggle()
 * ```
 */
export default function enablePressToggle(): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>(TOGGLE_SELECTOR)) {
    const handleClick = (): void => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'))
    }

    button.addEventListener('click', handleClick)
  }
}
