import classed from 'common/utils/classed'

const SHOWN = 'group-hover:opacity-100 group-has-[[aria-pressed=true]]:opacity-100'

const HIDDEN = 'transition-opacity duration-500 group-hover:opacity-0 group-has-[[aria-pressed=true]]:opacity-0'

export const PlateRoot = classed({ tag: 'figure', classes: 'group mt-2 flex w-full max-w-72 flex-col gap-2' })

/**
 * NOTE: a finger holds this button to see the engraving, so the highlight, selection
 * and menu a phone adds to a long press are turned off.
 */
export const PlateButton = classed({
  tag: 'button',
  classes:
    'relative block aspect-[6/5] w-full cursor-pointer text-left select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]',
})

export const PlateChart = classed({
  tag: 'svg',
  classes: 'absolute inset-0 size-full overflow-visible timeline-glyph',
})

/**
 * NOTE: the stars are placed where the engraving has them; at rest the whole figure
 * is moved and enlarged to sit in the middle of the plate.
 */
export const PlateFigure = classed({
  tag: 'g',
  classes:
    'origin-top-left [transform-box:view-box] [transform:translate(var(--rest-x),var(--rest-y))_scale(var(--rest-scale))] group-hover:[transform:none] group-has-[[aria-pressed=true]]:[transform:none] motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)]',
})

export const PlateLine = classed({
  tag: 'polyline',
  classes: `fill-none stroke-ink/50 [stroke-dasharray:1] [stroke-width:calc(1px/var(--rest-scale))] fx-draw ${HIDDEN}`,
})

export const PlateStar = classed({
  tag: 'circle',
  classes: 'fill-ink stroke-ground [paint-order:stroke] [stroke-width:calc(2px/var(--rest-scale))]',
})

export const PlateStarName = classed({
  tag: 'text',
  classes: `fill-ink/70 font-mono [font-size:calc(9px/var(--rest-scale))] tracking-[0.08em] uppercase data-[side=left]:[text-anchor:end] ${HIDDEN}`,
})

export const PlateArtWipe = classed({
  tag: 'span',
  classes:
    'plate-wipe absolute inset-0 [--plate-reveal:0%] group-hover:[--plate-reveal:150%] group-has-[[aria-pressed=true]]:[--plate-reveal:150%] motion-safe:transition-[--plate-reveal] motion-safe:duration-1000 motion-safe:ease-out',
})

export const PlateArt = classed({
  tag: 'span',
  classes: 'absolute inset-0 bg-ink/85 [mask-image:var(--art)] mask-contain mask-center mask-no-repeat',
})

export const PlateCaption = classed({
  tag: 'figcaption',
  classes: 'flex flex-col gap-1 font-mono text-[11px] tracking-[0.1em] uppercase',
})

export const PlateName = classed({ tag: 'span', classes: 'text-ink/75' })

/**
 * NOTE: one line, except on a screen held on its side, where the plate's column can be
 * narrower than the text; unseen text that overflows still widens the page.
 */
export const PlateDetail = classed({
  tag: 'span',
  classes: `whitespace-nowrap sideways:text-balance sideways:whitespace-normal text-ink/60 opacity-0 transition-opacity duration-500 ${SHOWN}`,
})
