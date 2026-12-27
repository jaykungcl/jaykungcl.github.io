import classed from 'common/utils/classed'

/**
 * NOTE: the line styles a printed atlas uses: the equator solid, the ecliptic
 * dashed, the galactic equator dash-dot.
 */
export const CirclePath = classed({
  tag: 'path',
  classes: [
    'fill-none stroke-ink/20 [vector-effect:non-scaling-stroke]',
    'data-[kind=equator]:stroke-ink/24',
    'data-[kind=ecliptic]:[stroke-dasharray:7_6]',
    'data-[kind=galactic]:stroke-ink/16 data-[kind=galactic]:[stroke-dasharray:12_5_1.5_5]',
  ].join(' '),
})

export const CircleName = classed({
  tag: 'text',
  classes: 'fill-ink/55 font-mono text-[9.5px] tracking-[0.22em] uppercase fx-dim',
})
