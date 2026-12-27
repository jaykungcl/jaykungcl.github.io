import classed from 'common/utils/classed'

export const SkyRoot = classed({
  tag: 'div',
  classes: 'pointer-events-none fixed inset-0 -z-10 overflow-hidden text-ink',
})

/**
 * NOTE: stretched over the whole sky, so its 0–100 units are the `vw` and `lvh`
 * the satellite's keyframes move in.
 */
export const TrackRoot = classed({ tag: 'svg', classes: 'absolute inset-0 size-full' })

export const TrackLine = classed({
  tag: 'line',
  classes: 'stroke-ink/25 [stroke-dasharray:1.5_8] [stroke-linecap:round] [stroke-width:1.5] [vector-effect:non-scaling-stroke]',
})

export const Satellite = classed({
  tag: 'span',
  classes: 'absolute left-0 top-0 size-0.5 rounded-full bg-current opacity-0 motion-safe:animate-satellite',
})
