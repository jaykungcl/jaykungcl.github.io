import classed from 'common/utils/classed'

export const ShellRoot = classed({
  tag: 'section',
  classes: [
    'relative border-t border-line px-gutter-safe py-24 md:py-34',
    '[view-timeline-inset:45%]',
    'data-[section=about]:[view-timeline-name:--about]',
    'data-[section=experience]:[view-timeline-name:--experience]',
    'data-[section=skills]:[view-timeline-name:--skills]',
    'data-[section=contact]:[view-timeline-name:--contact]',
  ].join(' '),
})

/**
 * NOTE: the heading and the body sit side by side while this box is at least 57rem
 * wide: the two starting widths, 18rem and 35rem, plus the 4rem gap. Below that the
 * body wraps under the heading, and `@max-[57rem]` styles the stacked heading.
 */
export const ShellInner = classed({ tag: 'div', classes: '@container mx-auto flex max-w-7xl flex-wrap gap-x-16 gap-y-10' })

export const ShellHead = classed({
  tag: 'div',
  classes: 'flex max-w-80 flex-[1_1_18rem] flex-col gap-3.5 fx-reveal @max-[57rem]:max-w-none',
})

/**
 * NOTE: holds the constellation under the heading. Beside the body it lines up with
 * the heading; stacked above it, it sits in the middle of the row with its caption.
 */
export const PlateSlot = classed({ tag: 'div', classes: 'flex @max-[57rem]:justify-center @max-[57rem]:text-center' })

export const ShellEyebrow = classed({ tag: 'div', classes: 'font-mono text-[13px] tracking-[0.1em] text-ink/75' })

export const ShellTitle = classed({
  tag: 'h2',
  classes: 'font-display text-[2.875rem] leading-[1.05] font-normal serif-sturdy',
})

export const ShellBody = classed({ tag: 'div', classes: 'min-w-0 flex-[999_1_35rem]' })
