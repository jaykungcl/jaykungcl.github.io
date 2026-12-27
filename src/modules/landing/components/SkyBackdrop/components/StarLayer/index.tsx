import type { CSSProperties } from 'react'

import { BLINK_SEED_OFFSET, VIEWPORT_LVH, WIDE_SEED_OFFSET } from './constants'
import { BlinkDot, Drifter, LayerRoot, Stars, Tile, WideStars } from './styled'
import type { StarLayerProps } from './types'
import buildBlinkStars from './utils/buildBlinkStars'
import buildStarShadows from './utils/buildStarShadows'

/**
 * One depth of the star field. Props: {@link StarLayerProps}.
 *
 * @remarks
 * - Every steady star is a box shadow of a single 1px element, so a layer stays a
 *   handful of DOM nodes however many stars it holds.
 * - The field is drawn twice, side by side, and slides one viewport width per drift
 *   period, so it loops without a seam. Nearer layers slide faster. Both copies read
 *   one shadow list, so the markup carries it once.
 * - The layer is taller than the viewport by its scroll drift, so new stars rise into
 *   view instead of the field running out.
 * - A few stars blink, each on its own rhythm. Under reduced motion nothing moves.
 *
 * @example States
 * ```tsx
 * // default
 * <StarLayer layer={layer} />
 * ```
 */
const StarLayer = ({ layer }: StarLayerProps) => {
  const { seed, count, wideCount, blinkCount, driftLvh, driftPeriodS, ...look } = layer
  const heightLvh = VIEWPORT_LVH + driftLvh
  const stars = buildStarShadows({ ...look, seed, count, heightLvh })
  const wideStars = buildStarShadows({ ...look, seed: seed + WIDE_SEED_OFFSET, count: wideCount, heightLvh })
  const blinkStars = buildBlinkStars({ seed: seed + BLINK_SEED_OFFSET, count: blinkCount, heightLvh })

  const field = (
    <>
      <Stars />
      <WideStars />
      {blinkStars.map((star) => (
        <BlinkDot
          key={`${star.x}-${star.y}`}
          style={
            {
              '--x': star.x,
              '--y': star.y,
              '--size': star.size,
              '--blink-duration': star.duration,
              '--blink-delay': star.delay,
            } as CSSProperties
          }
        />
      ))}
    </>
  )

  return (
    <LayerRoot style={{ '--drift': `${driftLvh}lvh` } as CSSProperties}>
      <Drifter
        style={{ '--drift-period': `${driftPeriodS}s`, '--stars': stars, '--wide-stars': wideStars } as CSSProperties}
      >
        <Tile>{field}</Tile>
        <Tile data-copy="true">{field}</Tile>
      </Drifter>
    </LayerRoot>
  )
}

export default StarLayer
