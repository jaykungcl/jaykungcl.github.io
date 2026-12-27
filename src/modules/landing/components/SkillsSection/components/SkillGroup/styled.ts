import classed from 'common/utils/classed'

export const GroupRoot = classed({ tag: 'div', classes: 'flex flex-col gap-4 overflow-x-clip fx-reveal' })

export const GroupTitle = classed({
  tag: 'h3',
  classes: 'border-t border-line-strong pt-3.5 font-mono text-xs font-medium tracking-[0.1em] uppercase',
})

export const GroupSummary = classed({ tag: 'p', classes: 'max-w-[46ch] leading-[1.6] text-pretty text-ink/85' })

/**
 * NOTE: pulled left by one separator's width, so the separator of an item that starts
 * a line falls outside the group, where the root clips it.
 */
export const SkillList = classed({
  tag: 'ul',
  classes: '-ml-[1.5em] flex flex-wrap gap-y-1.5 font-mono text-[13px] tracking-[0.02em] text-ink/75',
})

export const SkillItem = classed({
  tag: 'li',
  classes:
    "whitespace-nowrap before:inline-block before:w-[1.5em] before:text-center before:text-ink/45 before:content-['·'_/_'']",
})
