import classed from 'common/utils/classed'

const SHEET = 'motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out'

/**
 * NOTE: the button is a finger wide around a small icon, and pulled left by the
 * room that leaves, so the icon sits close to the text before it.
 */
export const CopyRoot = classed({
  tag: 'button',
  classes:
    'group -ml-2 inline-flex size-11 items-center justify-center text-ink/55 transition-colors hover:text-ink focus-visible:text-ink data-[copied=true]:text-ink',
})

export const CopyIcon = classed({
  tag: 'svg',
  classes:
    'size-[18px] overflow-visible fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.5] transition-transform duration-200 group-active:scale-85',
})

export const Sheets = classed({
  tag: 'g',
  classes:
    'origin-center [transform-box:view-box] motion-safe:transition-[opacity,scale] motion-safe:duration-200 group-data-[copied=true]:scale-50 group-data-[copied=true]:opacity-0',
})

/**
 * NOTE: under a mouse or a keyboard the two sheets slide apart, as if one were being
 * lifted off the other. A finger has no hover, and its press would leave them apart.
 */
export const FrontSheet = classed({
  tag: 'rect',
  classes: `${SHEET} group-focus-visible:translate-[1px] [@media(hover:hover)]:group-hover:translate-[1px]`,
})

export const BackSheet = classed({
  tag: 'path',
  classes: `${SHEET} group-focus-visible:-translate-[1.5px] [@media(hover:hover)]:group-hover:-translate-[1.5px]`,
})

/**
 * NOTE: hidden as well as undrawn at rest, because a round line cap leaves a dot
 * where an undrawn stroke starts.
 */
export const Check = classed({
  tag: 'path',
  classes:
    'origin-center scale-120 opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] [stroke-width:2] [transform-box:view-box] motion-safe:transition-[stroke-dashoffset,opacity] motion-safe:duration-300 motion-safe:ease-out group-data-[copied=true]:opacity-100 group-data-[copied=true]:[stroke-dashoffset:0] group-data-[copied=true]:motion-safe:animate-pop',
})

/**
 * NOTE: the rays fly outwards as the check lands, like a star flaring.
 */
export const Rays = classed({
  tag: 'path',
  classes:
    'origin-center opacity-0 [transform-box:view-box] group-data-[copied=true]:motion-safe:animate-burst',
})

export const Ripple = classed({
  tag: 'circle',
  classes:
    'origin-center opacity-0 [stroke-width:1] [transform-box:view-box] group-data-[copied=true]:motion-safe:animate-ripple',
})

export const CopyStatus = classed({ tag: 'span', classes: 'sr-only' })
