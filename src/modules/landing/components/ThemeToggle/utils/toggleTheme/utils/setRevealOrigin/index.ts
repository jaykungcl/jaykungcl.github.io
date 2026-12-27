import { HALF, REVEAL_OVERSHOOT_PX } from './constants'

/**
 * Tells the theme reveal where to start and how far to go: from the centre of an
 * element out to just past the corner of the window farthest from it.
 *
 * @remarks
 * - Writes `--reveal-x`, `--reveal-y` and `--reveal-end` on `<html>`, in pixels,
 *   for the rule in `global.css` to read.
 *
 * @param origin - The element whose centre the new theme spreads from
 *
 * @example
 * ```ts
 * setRevealOrigin(button)
 * ```
 */
export default function setRevealOrigin(origin: Element): void {
  const { left, top, width, height } = origin.getBoundingClientRect()
  const x = left + width * HALF
  const y = top + height * HALF
  const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  const { style } = document.documentElement

  style.setProperty('--reveal-x', `${x}px`)
  style.setProperty('--reveal-y', `${y}px`)
  style.setProperty('--reveal-end', `${reach + REVEAL_OVERSHOOT_PX}px`)
}
