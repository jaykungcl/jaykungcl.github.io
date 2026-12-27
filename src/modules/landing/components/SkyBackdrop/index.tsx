import Meteors from './components/Meteors'
import SkyGrid from './components/SkyGrid'
import StarLayer from './components/StarLayer'
import { SATELLITE_TRACK, STAR_LAYERS, TRACK_VIEW_BOX } from './constants'
import { Satellite, SkyRoot, TrackLine, TrackRoot } from './styled'
import type { SkyBackdropProps } from './types'

/**
 * The sky behind the whole page: a chart grid, three depths of stars that drift and
 * blink, a satellite that passes over along its dotted track, and the odd shooting star. Fixed to the
 * viewport. Decoration only, hidden from assistive technology.
 * Props: {@link SkyBackdropProps}.
 *
 * @remarks
 * - Rendered once on the server and moved by CSS alone, so it ships no JavaScript.
 *   Scrolling adds parallax where the browser has scroll-driven animation.
 * - Under reduced motion the whole sky stands still.
 * - Colours follow `currentColor`, so the theme switch repaints it with no re-render.
 *
 * @example States
 * ```tsx
 * // default — place it once, before the page content
 * <SkyBackdrop />
 * ```
 */
const SkyBackdrop = ({ className }: SkyBackdropProps) => (
  <SkyRoot className={className} aria-hidden="true">
    <SkyGrid />
    {STAR_LAYERS.map((layer) => (
      <StarLayer key={layer.depth} layer={layer} />
    ))}
    <TrackRoot viewBox={TRACK_VIEW_BOX} preserveAspectRatio="none">
      <TrackLine
        x1={SATELLITE_TRACK.from.x}
        y1={SATELLITE_TRACK.from.y}
        x2={SATELLITE_TRACK.to.x}
        y2={SATELLITE_TRACK.to.y}
      />
    </TrackRoot>
    <Satellite />
    <Meteors />
  </SkyRoot>
)

export default SkyBackdrop
