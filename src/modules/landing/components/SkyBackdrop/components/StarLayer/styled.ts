import classed from 'common/utils/classed'

export const LayerRoot = classed({ tag: 'div', classes: 'absolute left-0 top-0 fx-drift' })

export const Drifter = classed({
  tag: 'div',
  classes: 'absolute left-0 top-0 will-change-[translate] motion-safe:animate-sky-drift',
})

export const Tile = classed({ tag: 'div', classes: 'absolute left-0 top-0 data-[copy=true]:left-[100vw]' })

export const Stars = classed({
  tag: 'div',
  classes: 'absolute left-0 top-0 size-px rounded-full [box-shadow:var(--stars)]',
})

export const WideStars = classed({
  tag: 'div',
  classes:
    'absolute left-0 top-0 size-px rounded-full [box-shadow:var(--wide-stars)] max-md:hidden motion-safe:dark:animate-twinkle',
})

export const BlinkDot = classed({
  tag: 'span',
  classes: 'absolute top-(--y) left-(--x) size-(--size) rounded-full bg-current motion-safe:animate-blink',
})
