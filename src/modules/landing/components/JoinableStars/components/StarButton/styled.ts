import classed from 'common/utils/classed'

export const StarRoot = classed({
  tag: 'button',
  classes:
    'group absolute top-(--y) left-(--x) flex size-11 -translate-1/2 cursor-pointer items-center justify-center rounded-full motion-safe:animate-fade-in',
})

export const StarRing = classed({
  tag: 'span',
  classes:
    'absolute size-[19px] rounded-full border border-ink opacity-0 transition-opacity duration-300 group-hover:opacity-40 group-active:opacity-40 group-focus-visible:opacity-100 group-aria-pressed:opacity-100',
})

export const StarDot = classed({
  tag: 'span',
  classes: 'size-(--size) rounded-full bg-ink transition-transform duration-300 group-hover:scale-150 group-active:scale-150',
})
