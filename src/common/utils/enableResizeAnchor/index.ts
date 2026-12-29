import { RESIZE_ANCHOR_SELECTOR, SETTLE_MS } from './constants'
import type { ReadingPlace } from './types'

/**
 * Keeps the reader's place when the page's width changes: a phone is turned, a
 * folding phone is opened or shut, a window is dragged. Every block reflows to a new
 * height then, so the same scroll offset would show a different section.
 *
 * @remarks
 * - The blocks are the children of the element marked `data-resize-anchor`.
 * - The place is the block under the line where section tops rest (the page's
 *   `scroll-padding-top`) and how far down that block the line is. It is noted once
 *   the page rests after a scroll, and put back, without animation, when the width changes.
 * - At the very top of the page there is no place to keep, so the page stays there.
 * - A change of height alone (a phone's browser bars sliding away) is left alone.
 * - Call it once, after the page's markup is in place.
 *
 * @example In a page script
 * ```ts
 * enableResizeAnchor()
 * ```
 */
export default function enableResizeAnchor(): void {
  const parent = document.querySelector(RESIZE_ANCHOR_SELECTOR)

  if (!parent) {
    return
  }

  let place: ReadingPlace | undefined
  let settleTimer: number | undefined
  let lastWidth = window.innerWidth

  const getRestLine = (): number => Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0

  const notePlace = (): void => {
    place = undefined

    if (window.scrollY <= 0) {
      return
    }

    const restLine = getRestLine()

    for (const block of parent.children) {
      const { top, height } = block.getBoundingClientRect()

      if (height > 0 && top <= restLine + 1) {
        place = { block, ratio: Math.min(1, Math.max(0, (restLine - top) / height)) }
      }
    }
  }

  const handleScroll = (): void => {
    window.clearTimeout(settleTimer)
    settleTimer = window.setTimeout(notePlace, SETTLE_MS)
  }

  const handleResize = (): void => {
    if (window.innerWidth === lastWidth) {
      return
    }

    lastWidth = window.innerWidth

    if (!place) {
      return
    }

    const { top, height } = place.block.getBoundingClientRect()

    window.scrollTo({ top: window.scrollY + top + place.ratio * height - getRestLine(), behavior: 'instant' })
  }

  notePlace()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleResize)
}
