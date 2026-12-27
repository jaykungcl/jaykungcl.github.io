import classed from 'common/utils/classed'

/**
 * NOTE: stops short of the box's foot, so a star on the lowest row, with its ring,
 * stays clear of the line of text under the sky.
 */
export const StarsRoot = classed({ tag: 'div', classes: 'absolute inset-x-0 top-11 bottom-5' })

export const NameTag = classed({
  tag: 'span',
  classes:
    'pointer-events-none absolute top-(--y) left-(--x) translate-x-3 translate-y-2 font-mono text-xs tracking-[0.1em] whitespace-nowrap uppercase',
})
