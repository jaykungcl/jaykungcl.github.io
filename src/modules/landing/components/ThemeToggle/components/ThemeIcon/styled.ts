import classed from 'common/utils/classed'

const MORPH = 'origin-center [transform-box:view-box] motion-safe:transition-all motion-safe:duration-700'

/**
 * NOTE: the overshoot makes the parts land with a small bounce instead of gliding in.
 */
const BOUNCE = 'ease-[cubic-bezier(0.34,1.56,0.64,1)]'

export const IconRoot = classed({
  tag: 'svg',
  classes: `size-[18px] overflow-visible -rotate-20 group-hover:-rotate-45 dark:rotate-0 dark:group-hover:rotate-45 motion-safe:transition-transform motion-safe:duration-700 ${BOUNCE}`,
})

export const Disc = classed({ tag: 'circle', classes: `${MORPH} ${BOUNCE} scale-150 fill-current dark:scale-100` })

export const Bite = classed({
  tag: 'circle',
  classes: `${MORPH} translate-x-[5px] -translate-y-[4px] fill-black ease-out dark:translate-x-[15px] dark:-translate-y-[13px]`,
})

export const Rays = classed({
  tag: 'path',
  classes: `${MORPH} ${BOUNCE} scale-30 -rotate-90 fill-none stroke-current opacity-0 [stroke-linecap:round] [stroke-width:1.5] dark:scale-100 dark:rotate-0 dark:opacity-100 dark:delay-150`,
})
