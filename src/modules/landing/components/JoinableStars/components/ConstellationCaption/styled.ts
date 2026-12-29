import classed from 'common/utils/classed'

/**
 * NOTE: sits in the band above the stars. Where the sky is only a strip (`squat`) it
 * hangs below them instead, in the room above the menu constellation.
 */
export const CaptionRoot = classed({
  tag: 'div',
  classes:
    'absolute right-0 bottom-full z-10 squat:top-full squat:bottom-auto flex max-w-full flex-wrap items-center justify-end gap-x-3.5 gap-y-1 font-mono text-xs tracking-[0.08em] uppercase motion-safe:animate-fade-in',
})

/**
 * NOTE: 16px on a touch screen of any width: a phone's browser zooms the page in when
 * a field with smaller text is tapped.
 */
export const NameInput = classed({
  tag: 'input',
  classes:
    'w-28 border-b border-line-strong bg-transparent py-1 tracking-[inherit] uppercase placeholder:text-ink/70 focus:border-ink max-sm:text-base sm:w-36 pointer-coarse:text-base',
})

export const ClearButton = classed({
  tag: 'button',
  classes: 'min-h-11 cursor-pointer uppercase underline underline-offset-4',
})
