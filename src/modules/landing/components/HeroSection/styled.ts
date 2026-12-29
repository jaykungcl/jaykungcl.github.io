import classed from 'common/utils/classed'

/**
 * NOTE: four layouts, named in `global.css`. `duo`: the sky spans the top and the
 * text and the menu constellation share the row under it; the text column never gets
 * narrower than the name, so the constellation gives way first. `stack`: sky, text
 * and constellation in one column. `low`: no sky; the text and the constellation
 * share one row, centred in the little height there is, and the constellation's
 * size follows that height, or the width left beside the name where that is less.
 * All three fill one screen exactly. An upright phone: see `HeroScreen`. Nothing may
 * widen the page: a label of the constellation reaches past its box, so what would
 * pass the screen's edge is cut off there.
 */
export const HeroRoot = classed({
  tag: 'section',
  classes:
    'relative flex flex-col overflow-x-clip px-gutter-safe pb-20 stack:min-h-svh stack:pt-[calc(5rem+var(--safe-top))] stack:pb-[calc(clamp(1.75rem,30svh-14rem,3.5rem)+var(--safe-bottom))] duo:grid duo:min-h-svh duo:grid-cols-[minmax(min-content,1fr)_minmax(13rem,27.5rem)] duo:grid-rows-[1fr_auto] duo:gap-x-12 duo:pt-[calc(clamp(4.25rem,10svh,5rem)+var(--safe-top))] duo:pb-[calc(clamp(1.75rem,9svh,5rem)+var(--safe-bottom))] low:grid low:min-h-svh low:grid-cols-[minmax(min-content,1fr)_minmax(11.5rem,calc(clamp(13rem,62svh,27.5rem)+2.5rem))] low:grid-rows-1 low:items-center low:gap-x-8 low:pt-[calc(4rem+var(--safe-top))] low:pb-[calc(0.5rem+var(--safe-bottom))]',
})

/**
 * NOTE: on an upright phone the sky and the text alone fill the first screen exactly and
 * the menu constellation follows below the fold. In the other layouts this box steps
 * aside and its children are laid out by the hero itself. The foot padding is small
 * because the last line, a button, brings its own space; it grows by the home bar's
 * height where there is one.
 */
export const HeroScreen = classed({
  tag: 'div',
  classes:
    'flex min-h-svh flex-col pt-[calc(clamp(4.25rem,10svh,5rem)+var(--safe-top))] pb-[calc(clamp(1rem,3svh,1.75rem)+var(--safe-bottom))] stack:contents duo:contents low:contents',
})

/**
 * NOTE: takes whatever height the rest leaves, and never less than a share of the
 * screen, so a short one still has sky to play in. A phone on its side has no height
 * to spare, so there the sky is left out.
 */
export const OpenSky = classed({
  tag: 'div',
  classes: 'relative min-h-[clamp(4.5rem,12svh,14rem)] flex-1 duo:col-span-2 low:hidden',
})

/**
 * NOTE: the gaps follow the screen's height, so the block tightens on a short screen
 * instead of running past the fold.
 */
export const HeroText = classed({
  tag: 'div',
  classes:
    'flex min-w-0 flex-col gap-[clamp(0.875rem,2.6svh,1.375rem)] [--recede:14lvh] fx-recede duo:self-end low:gap-1.5 low:self-center',
})

export const Coordinates = classed({
  tag: 'div',
  classes: 'font-mono text-[13px] tracking-[0.08em] whitespace-pre-wrap text-ink/75 motion-safe:animate-rise',
})

/**
 * NOTE: not selectable: the lines sit closer than the selection box is tall, so a
 * selection overlaps itself. The lens grows from nothing when the pointer arrives,
 * and wider on a touch screen, where a finger covers its middle. A sideways drag that
 * starts on the name moves the lens; a vertical one still scrolls the page.
 */
export const Name = classed({
  tag: 'h1',
  classes:
    'group/lens relative touch-pan-y touch-pinch-zoom font-display text-display font-normal select-none [--lens-radius:0em] [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] data-[lens=on]:[--lens-radius:0.62em] pointer-coarse:data-[lens=on]:[--lens-radius:1.1em] motion-safe:animate-rise motion-safe:transition-[--lens-radius] motion-safe:duration-500 motion-safe:ease-out motion-safe:[animation-delay:80ms]',
})

export const NameFill = classed({ tag: 'span', classes: 'lens-layer lens-outside' })

const FRINGE =
  'pointer-events-none absolute inset-0 lens-layer lens-inside [transform-origin:var(--lens-at)] blur-[0.01em] group-data-[lens=on]/lens:[--iridesce-state:running]'

/**
 * NOTE: the lens splits the letters' light, as a cheap telescope does: a red copy and a
 * blue one show softly from under the iridescent letters, not at all in the lens's
 * middle and further apart toward its edge. The split drifts slowly while the lens is
 * open, and holds still under reduced motion. The light theme takes deeper shades,
 * which a pale ground needs.
 */
export const NameFringeWarm = classed({
  tag: 'span',
  classes: `${FRINGE} scale-[0.95] text-[#d4143c] dark:text-[#ff3b6b] motion-safe:animate-fringe-warm`,
})

/**
 * NOTE: enlarged, so its opening is trimmed to end at the lens's rim.
 */
export const NameFringeCool = classed({
  tag: 'span',
  classes: `${FRINGE} scale-[1.05] text-[#0086b3] [--lens-trim:0.935] dark:text-[#3de0ff] motion-safe:animate-fringe-cool`,
})

/**
 * NOTE: the hues turn through the whole colour wheel, and only while the lens is open;
 * closed, the animation is paused.
 */
export const NameIridescence = classed({
  tag: 'span',
  classes:
    'absolute inset-0 lens-layer lens-inside lens-iridescence motion-safe:animate-iridesce group-data-[lens=on]/lens:[--iridesce-state:running]',
})

export const NameLensRim = classed({
  tag: 'span',
  classes:
    'pointer-events-none absolute top-(--lens-y,0px) left-(--lens-x,0px) size-[calc(var(--lens-radius)*2)] -translate-1/2 rounded-full border border-ink/60 opacity-0 transition-opacity duration-300 group-data-[lens=on]/lens:opacity-100',
})

/**
 * NOTE: as wide as its letters, so it marks where the lens may open.
 */
export const NameLine = classed({ tag: 'span', classes: 'block w-fit' })

/**
 * NOTE: laid over the first line, outside the lens layers, so the lens never hides
 * the nickname and the pointer still reaches the letters underneath.
 */
export const NicknameRow = classed({
  tag: 'span',
  classes: 'pointer-events-none absolute top-0 left-0 flex items-start gap-[0.14em] pt-[0.33em]',
})

/**
 * NOTE: an unseen copy of the first name: it pushes the nickname to where the
 * first line ends.
 */
export const NameGhost = classed({ tag: 'span', classes: 'invisible block w-fit' })

/**
 * NOTE: sized from the name it sits beside (`em` here is the name's size), so it
 * grows with the name on a wide screen and stays readable on a phone.
 */
export const Nickname = classed({
  tag: 'span',
  classes:
    'font-mono text-[clamp(1rem,0.17em,1.3125rem)] leading-none tracking-[0.08em] whitespace-nowrap text-ink/75',
})

export const RoleRow = classed({
  tag: 'div',
  classes:
    'flex flex-wrap items-baseline gap-x-3.5 gap-y-1 text-xl motion-safe:animate-rise motion-safe:[animation-delay:200ms]',
})

export const Role = classed({ tag: 'span', classes: 'font-medium' })

export const RoleNote = classed({ tag: 'span', classes: 'text-ink/75' })

export const Intro = classed({
  tag: 'p',
  classes:
    'max-w-[60ch] text-[15px] leading-[1.6] text-pretty whitespace-pre-line sm:text-base lg:text-[17px] low:text-sm low:leading-normal text-ink/80 motion-safe:animate-rise motion-safe:[animation-delay:300ms]',
})

/**
 * NOTE: holds the line under the introduction so it can be left out on a phone held
 * on its side, where only the name block fits.
 */
export const AlmanacLine = classed({ tag: 'div', classes: 'low:hidden' })

/**
 * NOTE: the hidden object sits in the band along the hero's foot. On a phone held on
 * its side the text fills that band, so the object is left out there. The box itself
 * takes no part in the layout.
 */
export const DiscoverySlot = classed({ tag: 'div', classes: 'contents low:hidden' })
