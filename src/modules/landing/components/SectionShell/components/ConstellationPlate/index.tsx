import type { CSSProperties } from 'react'

import toPointList from 'modules/landing/utils/toPointList'

import {
  FULL_PERCENT,
  NOT_PRESSED,
  PLATE_HEIGHT,
  PLATE_PATH_LENGTH,
  PLATE_VIEW_BOX,
  PLATE_WIDTH,
  STAR_NAME_DROP,
  STAR_NAME_GAP,
} from './constants'
import { ART_CREDIT, CAPTION_SEPARATOR, SHOW_FIGURE_LABEL, SUN_HERE_LABEL } from './locales'
import { NAME_DIRECTION_MAPPER } from './mappers'
import {
  PlateArt,
  PlateArtWipe,
  PlateButton,
  PlateCaption,
  PlateChart,
  PlateDetail,
  PlateFigure,
  PlateLine,
  PlateName,
  PlateRoot,
  PlateStar,
  PlateStarName,
} from './styled'
import type { ConstellationPlateProps } from './types'
import chartConstellation from './utils/chartConstellation'

/**
 * A section's constellation as a small atlas plate: its real stars joined into the
 * figure, named underneath. Pointed at, clicked or held, the stars travel to where an old
 * atlas engraved them and the engraved figure inks in around them, spreading from
 * the named star, with a line about the Sun's passage. Props: {@link ConstellationPlateProps}.
 *
 * @remarks
 * - The stars are drawn the way the engraving is: on the ecliptic grid, seen from
 *   outside the sphere, so each dot ends on the engraver's own star.
 * - The plate and both caption lines keep their room at all times, so nothing on
 *   the page moves or is covered when the engraving appears.
 * - A click or the keyboard pins the engraving. On a touch screen it shows only while
 *   a finger is held on the plate, wherever the finger is dragged, and goes when it
 *   lifts. Both are `aria-pressed`, set by the page's `enablePressToggle`.
 * - The lines draw themselves as the plate scrolls into view.
 *
 * @example States
 * ```tsx
 * // default — stars and lines; hover, a click or a held finger brings in the engraving
 * <ConstellationPlate figure={ZODIAC_FIGURE_MAPPER[Zodiac.Libra]} copy={ZODIAC_COPY[Zodiac.Libra]} />
 * ```
 */
const ConstellationPlate = ({ figure, copy, className }: ConstellationPlateProps) => {
  const { stars, rest } = chartConstellation({ stars: figure.stars, frame: figure.frame })
  const named = stars.find((star) => star.name) ?? stars[0]
  const wipeFrom = {
    '--art': `url(${figure.art})`,
    '--wipe-x': `${(named.x / PLATE_WIDTH) * FULL_PERCENT}%`,
    '--wipe-y': `${(named.y / PLATE_HEIGHT) * FULL_PERCENT}%`,
  } as CSSProperties
  const atRest = { '--rest-x': `${rest.x}px`, '--rest-y': `${rest.y}px`, '--rest-scale': rest.scale } as CSSProperties

  return (
    <PlateRoot className={className}>
      <PlateButton type="button" aria-pressed={NOT_PRESSED} aria-label={`${SHOW_FIGURE_LABEL} ${copy.name}`} data-toggle="">
        <PlateArtWipe style={wipeFrom}>
          <PlateArt />
        </PlateArtWipe>
        <PlateChart viewBox={PLATE_VIEW_BOX} aria-hidden="true">
          <PlateFigure style={atRest}>
            {figure.lines.map((line) => {
              const points = toPointList(line.map((starIndex) => stars[starIndex]))

              return <PlateLine key={points} points={points} pathLength={PLATE_PATH_LENGTH} />
            })}
            {stars.map((star) => (
              <PlateStar key={`star-${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.radius} />
            ))}
            {stars.map((star) => {
              const reach = star.nameSide ? NAME_DIRECTION_MAPPER[star.nameSide] * (star.radius + STAR_NAME_GAP / rest.scale) : 0

              return (
                star.name && (
                  <PlateStarName
                    key={star.name}
                    x={star.x + reach}
                    y={star.y + STAR_NAME_DROP / rest.scale}
                    data-side={star.nameSide}
                  >
                    {star.name}
                  </PlateStarName>
                )
              )
            })}
          </PlateFigure>
        </PlateChart>
      </PlateButton>
      <PlateCaption>
        <PlateName>{`${copy.name}${CAPTION_SEPARATOR}${copy.epithet}`}</PlateName>
        <PlateDetail>{`${SUN_HERE_LABEL} ${copy.sunDates}${CAPTION_SEPARATOR}${ART_CREDIT}`}</PlateDetail>
      </PlateCaption>
    </PlateRoot>
  )
}

export default ConstellationPlate
