import classed from 'common/utils/classed'

export const ContactBody = classed({ tag: 'div', classes: 'flex flex-col gap-9 fx-reveal' })

export const Invitation = classed({ tag: 'p', classes: 'font-display text-statement serif-sturdy' })

export const EmailLink = classed({
  tag: 'a',
  classes:
    'max-w-full self-start py-2.5 font-mono text-contact font-normal underline decoration-ink/40 decoration-1 underline-offset-[0.3em] transition-[color,text-decoration-color] [overflow-wrap:anywhere] hover:decoration-ink motion-safe:group-has-[[data-copied=true]]/email:animate-glint motion-safe:group-has-[[data-copied=true]]/email:text-glint motion-safe:group-has-[[data-copied=true]]/email:decoration-ink',
})

/**
 * NOTE: while the copy button inside reports a copy, the spectrum washes across the
 * address once, from its first letter towards the button.
 */
export const EmailRow = classed({ tag: 'div', classes: 'group/email flex flex-wrap items-center gap-x-3' })

export const ProfileRow = classed({
  tag: 'div',
  classes: 'flex flex-wrap gap-x-9 gap-y-1 font-mono text-[13px] tracking-[0.08em] uppercase',
})

export const FactList = classed({ tag: 'dl', classes: 'mt-4 grid gap-y-6' })
