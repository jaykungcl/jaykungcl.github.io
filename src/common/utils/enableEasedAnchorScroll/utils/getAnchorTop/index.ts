/**
 * Works out where the page must scroll to so an element sits just under the fixed
 * header: its top, less the page's `scroll-padding-top`, kept within what the page
 * can actually scroll.
 *
 * @param target - The element to bring into view
 * @returns The scroll position, in pixels from the top of the page
 *
 * @example An element 1200px down a page with 80px of scroll padding
 * ```ts
 * getAnchorTop(section) // 1120
 * ```
 *
 * @example An element at the very top
 * ```ts
 * getAnchorTop(hero) // 0
 * ```
 */
export default function getAnchorTop(target: Element): number {
  const page = document.documentElement
  const scrollPadding = Number.parseFloat(window.getComputedStyle(page).scrollPaddingTop) || 0
  const top = target.getBoundingClientRect().top + window.scrollY - scrollPadding
  const maxTop = page.scrollHeight - window.innerHeight

  return Math.max(0, Math.min(top, maxTop))
}
