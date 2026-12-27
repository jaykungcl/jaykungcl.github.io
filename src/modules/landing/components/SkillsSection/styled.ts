import classed from 'common/utils/classed'

/**
 * NOTE: the section body is never wide enough for four of these columns, so six groups
 * always fill whole rows of three, two or one.
 */
export const SkillGrid = classed({
  tag: 'div',
  classes: 'grid grid-cols-[repeat(auto-fit,minmax(min(15.5rem,100%),1fr))] gap-x-10 gap-y-12',
})
