import { LENS_OFF, LENS_ON, LENS_SELECTOR, LENS_ZONE_SELECTOR } from './constants'

/**
 * Lets every element marked `data-lens` know where the pointer is over it, so CSS
 * can draw a lens that follows a mouse as it hovers, or a finger while it is down.
 *
 * @remarks
 * - Writes `--lens-x` and `--lens-y` on the element, in pixels from its top-left
 *   corner, and sets `data-lens` to `on` while the lens is open, `off` after.
 * - The lens opens only over a descendant marked `data-lens-zone`, so an element
 *   wider than its text does not keep a lens open over its empty part. Without any
 *   zone it never opens.
 * - A finger opens the lens where it lands. The browser ties a touch to the element it
 *   landed on, so the lens then follows it past the zone's edge, and closes when it
 *   lifts or the browser takes the touch over to scroll. For sideways drags to reach
 *   the lens, the element's styles must leave them to it (`touch-action: pan-y`).
 * - Draws nothing itself: what the lens shows is up to the element's styles.
 * - Call it once, after the page's markup is in place.
 *
 * @example In a page script
 * ```ts
 * enablePointerLens()
 * ```
 */
export default function enablePointerLens(): void {
  for (const lens of document.querySelectorAll<HTMLElement>(LENS_SELECTOR)) {
    const handlePointerOver = (event: PointerEvent): void => {
      const isOverZone = event.target instanceof Element && event.target.closest(LENS_ZONE_SELECTOR) !== null

      if (!isOverZone) {
        lens.dataset.lens = LENS_OFF

        return
      }

      const { left, top } = lens.getBoundingClientRect()

      lens.style.setProperty('--lens-x', `${event.clientX - left}px`)
      lens.style.setProperty('--lens-y', `${event.clientY - top}px`)
      lens.dataset.lens = LENS_ON
    }

    const handlePointerLeave = (): void => {
      lens.dataset.lens = LENS_OFF
    }

    lens.addEventListener('pointerdown', handlePointerOver)
    lens.addEventListener('pointermove', handlePointerOver)
    lens.addEventListener('pointerleave', handlePointerLeave)
    lens.addEventListener('pointercancel', handlePointerLeave)
  }
}
