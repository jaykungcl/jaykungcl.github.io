import classed from 'common/utils/classed'

export const CallRoot = classed({
  tag: 'div',
  classes:
    'flex flex-wrap items-center gap-x-3 font-mono text-xs tracking-[0.08em] text-ink/75 uppercase motion-safe:animate-rise motion-safe:[animation-delay:400ms]',
})

export const RadiantIcon = classed({
  tag: 'svg',
  classes:
    'size-4 shrink-0 fill-none stroke-current [stroke-linecap:round] [stroke-width:1.3] [--blink-duration:0.7s] data-[falling=true]:motion-safe:animate-blink',
})

export const CallButton = classed({
  tag: 'button',
  classes:
    'min-h-11 cursor-pointer text-ink uppercase underline decoration-ink/40 underline-offset-4 transition-[opacity,text-decoration-color] hover:decoration-ink active:decoration-ink disabled:cursor-default disabled:opacity-35',
})
