import { REDUCED_MOTION_QUERY } from 'common/constants'

import {
  ANCHOR_SELECTOR,
  FOCUSABLE_BY_SCRIPT,
  MAX_SCROLL_MS,
  MIN_SCROLL_MS,
  PRIMARY_BUTTON,
  SCROLL_MS_PER_PX,
} from './constants'
import getAnchorTop from './utils/getAnchorTop'
import scrollToEased from './utils/scrollToEased'

/**
 * Makes every in-page link glide to its target: the page eases out of rest, travels,
 * and eases to a stop, taking longer for a longer trip. Call it once per page.
 *
 * @remarks
 * - Handles plain left clicks and keyboard activation; a click with a modifier key
 *   is left to the browser, so "open in new tab" still works.
 * - Keeps what a native jump does: the hash goes into history, and focus moves to
 *   the target so the next Tab continues from there.
 * - Under reduced motion it steps aside and the browser jumps straight there.
 * - A new click, or the visitor scrolling by hand, cancels a glide in progress.
 *
 * @example In an Astro `<script>`
 * ```ts
 * enableEasedAnchorScroll()
 * ```
 */
export default function enableEasedAnchorScroll(): void {
  let cancelScroll: (() => void) | undefined

  const handleClick = (event: MouseEvent): void => {
    const hasModifier = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>(ANCHOR_SELECTOR) : null
    const target = link ? document.getElementById(decodeURIComponent(link.hash.slice(1))) : null
    const isReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches

    if (event.defaultPrevented || event.button !== PRIMARY_BUTTON || hasModifier || isReducedMotion) {
      return
    }

    if (!link || !target) {
      return
    }

    const top = getAnchorTop(target)
    const durationMs = Math.min(
      Math.max(Math.abs(top - window.scrollY) * SCROLL_MS_PER_PX, MIN_SCROLL_MS),
      MAX_SCROLL_MS,
    )

    event.preventDefault()
    cancelScroll?.()
    cancelScroll = scrollToEased({ top, durationMs })
    window.history.pushState(null, '', link.hash)

    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', FOCUSABLE_BY_SCRIPT)
    }

    target.focus({ preventScroll: true })
  }

  document.addEventListener('click', handleClick)
}
