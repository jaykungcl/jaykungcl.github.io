import classed from 'common/utils/classed'

/**
 * NOTE: white under `difference` blending comes out as the opposite of whatever
 * is beneath, so the cursor stays visible on both grounds and over ink.
 */
export const CursorRoot = classed({
  tag: 'div',
  classes:
    'group pointer-events-none fixed top-0 left-0 z-50 hidden text-white mix-blend-difference data-[active=true]:block',
})

export const StarMover = classed({
  tag: 'div',
  classes: 'absolute top-0 left-0 translate-x-(--star-x) translate-y-(--star-y)',
})

export const RingMover = classed({
  tag: 'div',
  classes: 'absolute top-0 left-0 translate-x-(--ring-x) translate-y-(--ring-y) will-change-[translate]',
})

export const Star = classed({
  tag: 'svg',
  classes:
    'absolute size-3 -translate-1/2 fill-current transition-transform duration-300 group-data-[hover=true]:scale-60 group-data-[hover=true]:rotate-45',
})

export const Ring = classed({
  tag: 'div',
  classes:
    'absolute size-8 -translate-1/2 rounded-full border border-current opacity-55 transition-[scale,opacity] duration-300 group-data-[hover=true]:scale-150 group-data-[hover=true]:opacity-100 group-data-[pressed=true]:scale-90',
})
