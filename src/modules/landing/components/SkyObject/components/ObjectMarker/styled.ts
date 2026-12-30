import classed from 'common/utils/classed'

export const MarkerRoot = classed({ tag: 'div', classes: 'group absolute bottom-6 left-(--x) z-10 md:left-(--wide-x)' })

export const MarkerButton = classed({
  tag: 'button',
  classes:
    'peer flex size-11 cursor-pointer items-center justify-center rounded-full text-ink/55 transition-colors duration-500 hover:text-ink active:text-ink focus-visible:text-ink data-[found=true]:text-ink/85',
})

/**
 * NOTE: the width gives way on the narrowest phones, where a full-width label would
 * run past the screen's edge and, though unseen, widen the page.
 */
export const MarkerLabel = classed({
  tag: 'span',
  classes: [
    'pointer-events-none absolute top-1/2 block w-[min(13rem,60vw)] -translate-y-1/2 bg-ground/75 px-2 py-1 font-mono text-[11px] leading-[1.5] tracking-[0.04em]',
    'opacity-0 transition-opacity duration-300 peer-hover:opacity-100 peer-focus-visible:opacity-100 data-[open=true]:opacity-100',
    'group-data-[side=right]:left-full group-data-[side=left]:right-full group-data-[side=left]:text-right',
  ].join(' '),
})

export const LabelName = classed({ tag: 'span', classes: 'block tracking-[0.1em] uppercase' })

export const LabelProgress = classed({ tag: 'span', classes: 'block text-ink/60 uppercase' })

export const LabelFact = classed({ tag: 'span', classes: 'block text-ink/75' })
