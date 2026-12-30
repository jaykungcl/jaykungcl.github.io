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
 * body wraps under the heading, and `@max-[57rem]` styles the stacked heading. A screen
 * held on its side (`sideways`, in `global.css`) is that narrow but has little height
 * for a constellation above the text, so there the text keeps the left column and the
 * constellation gets a column of its own on the right.
 */
export const ShellInner = classed({
  tag: 'div',
  classes:
    '@container mx-auto flex max-w-7xl flex-wrap gap-x-16 gap-y-10 sideways:grid sideways:grid-cols-[minmax(0,1fr)_auto] sideways:grid-rows-[auto_auto_1fr] sideways:gap-x-8 sideways:gap-y-3.5',
})

/**
 * NOTE: on a screen held on its side this box steps aside, so the grid can place its
 * children itself; the fade it gave them moves to the eyebrow and the title.
 */
export const ShellHead = classed({
  tag: 'div',
  classes: 'flex max-w-80 flex-[1_1_18rem] flex-col gap-3.5 fx-reveal @max-[57rem]:max-w-none sideways:contents',
})

/**
 * NOTE: holds the constellation under the heading. Beside the body it lines up with
 * the heading; stacked above it, it sits in the middle of the row with its caption.
 * On a screen held on its side it is the right-hand column and stays in view under the
 * menu while its section scrolls past; its width follows the screen's height, so all
 * of it fits, and never takes more than about a third of the row from the text.
 */
export const PlateSlot = classed({
  tag: 'div',
  classes:
    'flex @max-[57rem]:justify-center @max-[57rem]:text-center sideways:sticky sideways:top-[calc(5rem+var(--safe-top))] sideways:col-start-2 sideways:row-span-3 sideways:row-start-1 sideways:w-[min(18rem,(100svh-10rem)*1.2,36cqw)] sideways:self-start',
})

export const ShellEyebrow = classed({
  tag: 'div',
  classes: 'font-mono text-[13px] tracking-[0.1em] text-ink/75 sideways:col-start-1 sideways:fx-reveal',
})

export const ShellTitle = classed({
  tag: 'h2',
  classes: 'font-display text-[2.875rem] leading-[1.05] font-normal serif-sturdy sideways:col-start-1 sideways:fx-reveal',
})

export const ShellBody = classed({ tag: 'div', classes: 'min-w-0 flex-[999_1_35rem] sideways:col-start-1 sideways:mt-4' })
