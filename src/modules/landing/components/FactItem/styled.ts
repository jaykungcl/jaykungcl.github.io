import classed from 'common/utils/classed'

export const FactRoot = classed({ tag: 'div', classes: 'flex flex-col gap-1.5 border-t border-line pt-3.5' })

export const FactLabel = classed({
  tag: 'dt',
  classes: 'font-mono text-xs tracking-[0.1em] text-ink/75 uppercase',
})

export const FactValue = classed({ tag: 'dd', classes: 'text-[17px]' })
