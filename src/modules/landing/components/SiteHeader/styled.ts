import classed from 'common/utils/classed'

export const HeaderRoot = classed({
  tag: 'header',
  classes:
    'fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-x-6 border-b border-transparent px-gutter-safe pt-[calc(0.5rem+var(--safe-top))] pb-2',
})

/**
 * NOTE: the blurred ground and the rule are one pane behind the links, and only its
 * opacity follows the scroll. Animating the blur and colours on the header itself
 * redraws the links with them.
 */
export const HeaderGlass = classed({
  tag: 'span',
  classes:
    'pointer-events-none absolute -inset-px -z-10 border-b border-line bg-ground/60 backdrop-blur-md fx-settle',
})

export const Monogram = classed({
  tag: 'a',
  classes: 'inline-flex min-h-11 items-center font-mono text-[15px] font-medium tracking-[0.02em] max-sm:hidden',
})

export const HeaderNav = classed({
  tag: 'nav',
  classes:
    'flex min-w-0 flex-1 items-center justify-between gap-x-3.5 overflow-x-auto pl-3 font-mono text-[11px] tracking-[0.06em] uppercase sm:justify-end sm:gap-x-7 sm:text-[13px] sm:tracking-[0.08em]',
})
