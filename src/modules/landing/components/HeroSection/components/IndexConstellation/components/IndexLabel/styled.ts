import classed from 'common/utils/classed'

/**
 * NOTE: a 44px target centred on the star; the label hangs outside it but is still
 * part of the link. While another section is pointed at or pressed, this one dims. Hover
 * counts only where there is a real one: a touch screen keeps it on the last link tapped.
 * A long press shows the effect, not the phone's link preview. On the narrowest phones,
 * and on a small one held on its side, the name is a size smaller, so the one hung to
 * the right stays on the screen.
 */
export const LabelAnchor = classed({
  tag: 'a',
  classes: [
    'group absolute top-(--y) left-(--x) flex size-11 -translate-1/2 items-center justify-center font-mono text-[13px] tracking-[0.06em] whitespace-nowrap select-none max-[22.5rem]:text-xs max-[40rem]:low:text-xs [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]',
    'transition-opacity duration-500 group-has-[[data-press=on]]/index:not-data-[press=on]:opacity-40 [@media(hover:hover)]:group-has-[a:hover]/index:not-hover:opacity-40',
  ].join(' '),
})

export const StarCore = classed({
  tag: 'span',
  classes:
    'size-(--size) rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-125 group-data-[press=on]:scale-125 group-focus-visible:scale-125',
})

export const StarFlare = classed({
  tag: 'svg',
  classes:
    'absolute size-10 scale-0 rotate-45 fill-ink transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-100 group-hover:rotate-0 group-data-[press=on]:scale-100 group-data-[press=on]:rotate-0 group-focus-visible:scale-100 group-focus-visible:rotate-0',
})

export const StarOrbit = classed({
  tag: 'span',
  classes:
    'absolute size-7 scale-50 rounded-full border border-dashed border-ink opacity-0 transition-[scale,opacity] duration-500 group-hover:scale-100 group-hover:opacity-60 group-hover:motion-safe:animate-[spin_9s_linear_infinite] group-data-[press=on]:scale-100 group-data-[press=on]:opacity-60 group-data-[press=on]:motion-safe:animate-[spin_9s_linear_infinite]',
})

/**
 * NOTE: the name spreads less on a narrow phone, where the full spread would push the
 * right-hand one past the screen's edge.
 */
export const LabelText = classed({
  tag: 'span',
  classes: [
    'absolute py-2 transition-[letter-spacing] duration-500 group-hover:tracking-[0.14em] group-data-[press=on]:tracking-[0.14em]',
    'max-[24rem]:group-hover:tracking-[0.1em] max-[24rem]:group-data-[press=on]:tracking-[0.1em]',
    'motion-safe:animate-fade-in motion-safe:[animation-delay:1400ms]',
    'data-[side=below]:top-[calc(50%+0.625rem)] data-[side=below]:left-1/2 data-[side=below]:-translate-x-1/2',
    'data-[side=right]:top-1/2 data-[side=right]:left-[calc(50%+0.875rem)] data-[side=right]:-translate-y-1/4',
    'data-[side=left]:top-1/2 data-[side=left]:right-[calc(50%+0.875rem)] data-[side=left]:-translate-y-1/2',
  ].join(' '),
})

export const LabelIndex = classed({ tag: 'span', classes: 'text-ink/70' })

export const LabelArrow = classed({
  tag: 'span',
  classes:
    'absolute top-1/2 left-full -translate-y-3/4 pl-1.5 opacity-0 transition-[translate,opacity] duration-500 group-hover:-translate-y-1/2 group-hover:opacity-100 group-data-[press=on]:-translate-y-1/2 group-data-[press=on]:opacity-100',
})
