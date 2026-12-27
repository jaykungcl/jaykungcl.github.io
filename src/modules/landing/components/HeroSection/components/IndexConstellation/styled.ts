import classed from 'common/utils/classed'

/**
 * NOTE: centred under the text unless it sits beside it. In the stacked layout its
 * size follows the screen's height, so all of the hero stays in one screen. On a phone
 * held on its side it is small, so its right-hand labels reach well past its box; it
 * stops short of its column's right edge to keep them on the screen. It fades as the page scrolls only where it shares
 * the first screen with the name; on an upright phone it is reached by scrolling, so
 * it stays lit.
 */
export const IndexRoot = classed({
  tag: 'nav',
  classes:
    'group/index relative mt-8 aspect-[440/360] w-full max-w-110 self-center [--recede:5lvh] stack:mt-[clamp(1.5rem,4svh,3rem)] stack:w-[min(100%,36svh)] stack:fx-recede duo:mt-0 duo:self-end duo:fx-recede low:mt-0 low:w-[calc(100%-2.5rem)] low:self-center low:fx-recede',
})

export const IndexChart = classed({ tag: 'svg', classes: 'absolute inset-0 size-full overflow-visible' })

/**
 * NOTE: a touch screen keeps `:hover` on the last link tapped, so hover counts only
 * where there is a real one; a finger gets `data-press`, which ends on release.
 */
export const IndexLine = classed({
  tag: 'polyline',
  classes:
    'fill-none stroke-ink/50 transition-[stroke] duration-500 [stroke-dasharray:1] group-has-[[data-press=on]]/index:stroke-ink/85 [@media(hover:hover)]:group-has-[a:hover]/index:stroke-ink/85 motion-safe:animate-draw-in motion-safe:[animation-delay:500ms]',
})

export const IndexDot = classed({ tag: 'circle', classes: 'fill-ink' })
