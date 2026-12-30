import classed from 'common/utils/classed'

export const ItemRoot = classed({ tag: 'li', classes: 'relative flex flex-wrap gap-x-10 gap-y-2 fx-reveal' })

/**
 * NOTE: the stretch of line from this stop's star down to the next one's: the item's
 * own height plus the gap between items (3.75rem, the list's `gap-15`).
 */
export const Stem = classed({
  tag: 'span',
  classes: 'absolute top-3.5 -left-[35px] h-[calc(100%+3.75rem)] w-px origin-top bg-line-strong fx-grow',
})

/**
 * NOTE: below the last star the line has nowhere to arrive, so it turns to dashes and
 * fades out by the item's foot. It is not grown on scroll: that would stretch the dashes.
 */
export const StemTail = classed({
  tag: 'span',
  classes:
    'absolute top-3.5 bottom-0 -left-[35px] w-px bg-[repeating-linear-gradient(to_bottom,currentColor_0_4px,transparent_4px_10px)] [mask-image:linear-gradient(to_bottom,black_35%,transparent)] text-line-strong',
})

export const Marker = classed({
  tag: 'span',
  classes: [
    'absolute rounded-full',
    'data-[marker=current]:top-[9px] data-[marker=current]:-left-10 data-[marker=current]:size-[11px] data-[marker=current]:bg-ink',
    'data-[marker=current]:shadow-[0_0_0_5px_var(--ground),0_0_0_6px_var(--ink)]',
    'data-[marker=work]:top-[11px] data-[marker=work]:-left-[38px] data-[marker=work]:size-[7px] data-[marker=work]:bg-ink',
    'data-[marker=work]:shadow-[0_0_0_5px_var(--ground)]',
    'data-[marker=education]:top-[11px] data-[marker=education]:-left-[38px] data-[marker=education]:size-[7px]',
    'data-[marker=education]:border data-[marker=education]:border-ink data-[marker=education]:bg-ground',
    'data-[marker=education]:shadow-[0_0_0_5px_var(--ground)]',
  ].join(' '),
})

export const Period = classed({
  tag: 'div',
  classes: 'flex-[0_0_11.25rem] pt-2 font-mono text-[13px] tracking-[0.04em] text-ink/75',
})

export const Detail = classed({ tag: 'div', classes: 'flex min-w-0 flex-[1_1_25rem] flex-col gap-2' })

export const Organization = classed({
  tag: 'h3',
  classes: 'font-display text-3xl leading-[1.15] font-normal serif-sturdy',
})

export const Title = classed({ tag: 'div', classes: 'font-medium' })

export const Summary = classed({
  tag: 'p',
  classes: 'mt-1.5 max-w-[60ch] leading-[1.65] text-pretty text-ink/80',
})

export const LinkRow = classed({
  tag: 'div',
  classes: 'flex flex-wrap gap-x-7 font-mono text-[13px] tracking-[0.08em] uppercase',
})
