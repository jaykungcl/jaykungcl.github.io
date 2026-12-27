import { INTERRUPT_EVENTS } from './constants'
import type { ScrollToEasedParams, ScrollToEasedReturn } from './types'
import easeInOutCubic from './utils/easeInOutCubic'

/**
 * Glides the page to a scroll position, easing in and out, one animation frame at
 * a time.
 *
 * @remarks
 * - Stops at once if the visitor scrolls, touches, presses a key or presses the
 *   pointer: their input always wins.
 * - Each frame scrolls instantly, so CSS `scroll-behavior: smooth` cannot fight it.
 *
 * @returns A function that stops the glide
 *
 * @example
 * ```ts
 * const cancel = scrollToEased({ top: 1120, durationMs: 900 })
 * ```
 */
export default function scrollToEased({ top, durationMs }: ScrollToEasedParams): ScrollToEasedReturn {
  const startTop = window.scrollY
  const startTime = performance.now()
  let frameId = 0

  const cancel = (): void => {
    window.cancelAnimationFrame(frameId)

    for (const eventName of INTERRUPT_EVENTS) {
      window.removeEventListener(eventName, cancel)
    }
  }

  const step = (now: number): void => {
    const progress = Math.min((now - startTime) / durationMs, 1)

    window.scrollTo({ top: startTop + (top - startTop) * easeInOutCubic(progress), behavior: 'instant' })

    if (progress < 1) {
      frameId = window.requestAnimationFrame(step)
    } else {
      cancel()
    }
  }

  for (const eventName of INTERRUPT_EVENTS) {
    window.addEventListener(eventName, cancel, { passive: true })
  }

  frameId = window.requestAnimationFrame(step)

  return cancel
}
