import classed from 'common/utils/classed'

export const NavAnchor = classed({
  tag: 'a',
  classes: 'relative inline-flex min-h-11 items-center text-ink/80 transition-colors hover:text-ink',
})

export const NavDot = classed({
  tag: 'span',
  classes: [
    'absolute top-1/2 -left-2.5 size-1 -translate-y-1/2 rounded-full bg-ink opacity-0 fx-here',
    'data-[section=about]:[animation-timeline:--about]',
    'data-[section=experience]:[animation-timeline:--experience]',
    'data-[section=skills]:[animation-timeline:--skills]',
    'data-[section=contact]:[animation-timeline:--contact]',
  ].join(' '),
})
