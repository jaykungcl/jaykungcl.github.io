import { SKY_OBJECT_KINDS } from 'modules/landing/constants'
import useSkyLog from 'modules/landing/hooks/useSkyLog'

import ObjectGlyph from './components/ObjectGlyph'
import ObjectMarker from './components/ObjectMarker'
import { FULL_PERCENT } from './constants'
import useMoonPhase from './hooks/useMoonPhase'
import {
  MOON_LIT_SUFFIX,
  MOON_PHASE_NAMES,
  PROGRESS_SEPARATOR,
  PROGRESS_SUFFIX,
  SKY_OBJECT_COPY,
} from './locales'
import { SKY_OBJECT_MAPPER } from './mappers'
import type { SkyObjectProps } from './types'
import getMoonLitShape from './utils/getMoonLitShape'

/**
 * Something hidden in the sky for a visitor to stumble on: a faint drawing that
 * names itself, tells one fact and enters the sky log when hovered, focused or
 * tapped. Props: {@link SkyObjectProps}.
 *
 * @remarks
 * - Place it in a positioned box; it sits in the band along the foot of that box.
 * - The Moon is drawn at tonight's real phase and says how much of it is lit. Until
 *   the page has hydrated it is an empty disc.
 *
 * @example States
 * ```tsx
 * // not found yet — faint, no label
 * <SkyObject client:visible kind={SkyObjectKind.Saturn} />
 *
 * // found — brighter, and its label counts progress, such as "2 of 5 found"
 * <SkyObject client:visible kind={SkyObjectKind.Saturn} />
 * ```
 */
// NOTE: a self-contained widget: the sky log is the visitor's own, the same wherever it is placed
const SkyObject = ({ kind, className }: SkyObjectProps) => {
  const { found, logObject } = useSkyLog()
  const moonPhase = useMoonPhase(kind)
  const { x, wideX, labelSide, shapes, isPulsing } = SKY_OBJECT_MAPPER[kind]
  const { name, fact } = SKY_OBJECT_COPY[kind]
  const isFound = found.includes(kind)
  const progress = isFound
    ? `${found.length}${PROGRESS_SEPARATOR}${SKY_OBJECT_KINDS.length}${PROGRESS_SUFFIX}`
    : undefined
  const moonFact =
    moonPhase &&
    `${MOON_PHASE_NAMES[moonPhase.name]}, ${Math.round(moonPhase.illumination * FULL_PERCENT)}${MOON_LIT_SUFFIX}`

  const handleReveal = () => {
    logObject(kind)
  }

  return (
    <ObjectMarker
      className={className}
      name={name}
      fact={moonFact ?? fact}
      x={x}
      wideX={wideX}
      labelSide={labelSide}
      onReveal={handleReveal}
      progress={progress}
      isFound={isFound}
    >
      <ObjectGlyph shapes={moonPhase ? [...shapes, getMoonLitShape(moonPhase)] : shapes} isPulsing={isPulsing} />
    </ObjectMarker>
  )
}

export default SkyObject
