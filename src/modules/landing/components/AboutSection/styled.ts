import classed from 'common/utils/classed'

export const AboutBody = classed({ tag: 'div', classes: 'flex flex-col gap-8' })

export const Statement = classed({
  tag: 'p',
  classes: 'max-w-[24em] font-display text-statement text-pretty serif-sturdy fx-reveal',
})

export const Paragraph = classed({
  tag: 'p',
  classes: 'max-w-[62ch] text-[17px] leading-[1.65] text-pretty text-ink/80 fx-reveal',
})

export const FactList = classed({
  tag: 'dl',
  classes: 'mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(12.5rem,100%),1fr))] gap-x-10 gap-y-6 fx-reveal',
})
