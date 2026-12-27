import classed from 'common/utils/classed'

/**
 * NOTE: the frame keeps the chart's view-box shape and is sized to cover the screen
 * from the top-right corner, so the pole sits at a fixed fraction of it and the whole
 * chart turns about that point as one picture. The turn is on this plain box, not on
 * the SVG or a group inside it: either of those costs a layout and a full repaint on
 * every scrolled frame.
 */
export const GridFrame = classed({
  tag: 'div',
  classes: 'absolute top-0 right-0 aspect-[1440/900] w-[max(100vw,160lvh)] origin-[77.7778%_-8.8889%] fx-turn',
})

/**
 * NOTE: the SVG reaches past the frame by the margins `GRID_VIEW_BOX` adds: 19% of
 * the width to the left, 44% of the height above and 6% below.
 */
export const GridRoot = classed({ tag: 'svg', classes: 'absolute -top-[44%] right-0 -bottom-[6%] -left-[19%]' })

export const GridLines = classed({
  tag: 'g',
  classes: 'fill-none stroke-ink/11 *:[vector-effect:non-scaling-stroke]',
})

export const EquatorTicks = classed({
  tag: 'g',
  classes: 'stroke-ink/30 *:[vector-effect:non-scaling-stroke]',
})

/**
 * NOTE: the scale's figures are set in a calligraphic hand. Its letters are small for
 * their point size, so 17px here reads about as large as the line names.
 */
export const GridLabels = classed({ tag: 'g', classes: 'fill-ink/85 font-script text-[17px] fx-dim' })
