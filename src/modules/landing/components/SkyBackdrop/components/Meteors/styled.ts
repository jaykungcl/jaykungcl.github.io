import classed from 'common/utils/classed'

const STREAK_LOOK =
  'absolute top-(--y) h-[1.5px] w-40 origin-left bg-linear-to-r from-transparent to-current opacity-0 [--meteor-travel:46vmin]'

export const Streak = classed({ tag: 'span', classes: `${STREAK_LOOK} left-(--x) motion-safe:animate-meteor` })

/**
 * NOTE: `--shower-flip` is 1, or -1 to mirror the shower about the middle of the
 * sky: the start swaps sides and the flight angle reflects.
 */
export const ShowerStreak = classed({
  tag: 'span',
  classes: [
    STREAK_LOOK,
    'left-[calc(50vw_+_(var(--x)_-_50vw)_*_var(--shower-flip,1))]',
    '[--meteor-angle:calc(90deg_+_(var(--angle)_-_90deg)_*_var(--shower-flip,1))]',
    'motion-safe:shower:animate-meteor-once',
  ].join(' '),
})
