import type { CSSProperties } from 'react'

import { RECURRING_METEORS, SHOWER_METEORS } from './constants'
import { ShowerStreak, Streak } from './styled'
import type { MeteorsProps } from './types'

/**
 * The shooting stars: three that cross the sky now and then on their own, and a
 * shower held back for a special moment. Decoration only. Props: {@link MeteorsProps}.
 *
 * @remarks
 * - CSS only. The shower flies once whenever an ancestor carries `data-sky="shower"`,
 *   and from the other side of the sky for `data-sky="shower-left"`.
 * - Under reduced motion no streak is ever shown.
 *
 * @example States
 * ```tsx
 * // default — place it inside a positioned box the size of the sky
 * <Meteors />
 * ```
 */
const Meteors = ({ className }: MeteorsProps) => (
  <div className={className}>
    {RECURRING_METEORS.map((meteor) => (
      <Streak
        key={`recurring-${meteor.x}-${meteor.y}`}
        style={
          {
            '--x': `${meteor.x}vw`,
            '--y': `${meteor.y}lvh`,
            '--meteor-angle': `${meteor.angleDeg}deg`,
            '--meteor-period': `${meteor.periodS}s`,
            '--meteor-delay': `${meteor.delayS}s`,
          } as CSSProperties
        }
      />
    ))}
    {SHOWER_METEORS.map((meteor) => (
      <ShowerStreak
        key={`shower-${meteor.x}-${meteor.y}`}
        style={
          {
            '--x': `${meteor.x}vw`,
            '--y': `${meteor.y}lvh`,
            '--angle': `${meteor.angleDeg}deg`,
            '--meteor-delay': `${meteor.delayS}s`,
          } as CSSProperties
        }
      />
    ))}
  </div>
)

export default Meteors
