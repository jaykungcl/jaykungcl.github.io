import classed from 'common/utils/classed'

export const ContactBody = classed({ tag: 'div', classes: 'flex flex-col gap-9 fx-reveal' })

export const Invitation = classed({ tag: 'p', classes: 'font-display text-statement serif-sturdy' })

export const EmailLink = classed({
  tag: 'a',
  classes:
    'max-w-full self-start py-2.5 font-sans text-contact font-medium underline decoration-ink/40 decoration-1 underline-offset-[0.3em] transition-colors [overflow-wrap:anywhere] hover:decoration-ink',
})

export const ProfileRow = classed({
  tag: 'div',
  classes: 'flex flex-wrap gap-x-9 gap-y-1 font-mono text-[13px] tracking-[0.08em] uppercase',
})

export const FactList = classed({ tag: 'dl', classes: 'mt-4 grid gap-y-6' })
