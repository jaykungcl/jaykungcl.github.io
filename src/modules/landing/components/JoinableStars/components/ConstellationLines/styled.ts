import classed from 'common/utils/classed'

export const LinesRoot = classed({ tag: 'svg', classes: 'pointer-events-none absolute inset-0 size-full' })

export const Segment = classed({
  tag: 'line',
  classes: 'stroke-ink/75 [stroke-dasharray:1] motion-safe:animate-join',
})
